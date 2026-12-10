/**
 * MCP revision 2025-11-25 clients, served next to 2026-07-28.
 *
 * The SDK 2.0 client pinned to its legacy handshake stands in for an older
 * MCP client: it sends `initialize`, then `notifications/initialized`, then
 * one POST per request with `MCP-Protocol-Version: 2025-11-25` and no
 * per-request `_meta` envelope.
 *
 * Over HTTP these requests take the same admission path as 2026-07-28
 * requests: credential extraction, the credential cache, rate limits and
 * concurrency caps all apply to every request, including `initialize`.
 */
import { type Server, createServer } from 'node:http';
import { resolve } from 'node:path';
import { describe, expect, it, vi } from 'vitest';

import {
  apiIdOf,
  fakeResponse,
  makeClient,
  modernPost,
  startApiKeyServer,
} from './support/http-server-fixture.js';
import { mockFetch, sseMessage } from './support/mcp-harness.js';

// Records what the SDK hands the server factory, after our pipeline ran.
const sdkContexts = vi.hoisted(
  () => [] as { era: string; headers: Headers | undefined }[],
);
vi.mock('@modelcontextprotocol/server', async (importOriginal) => {
  const actual =
    await importOriginal<typeof import('@modelcontextprotocol/server')>();
  return {
    ...actual,
    createMcpHandler: (
      factory: Parameters<typeof actual.createMcpHandler>[0],
      options: Parameters<typeof actual.createMcpHandler>[1],
    ) =>
      actual.createMcpHandler((ctx) => {
        sdkContexts.push({ era: ctx.era, headers: ctx.requestInfo?.headers });
        return factory(ctx);
      }, options),
  };
});

const { Client } = await import('@modelcontextprotocol/client');
const { StdioClientTransport, getDefaultEnvironment } =
  await import('@modelcontextprotocol/client/stdio');
const { SERVER_INSTRUCTIONS } = await import('../../src/server-factory.js');

const LEGACY = '2025-11-25';
const KNOWN_URI = 'horizon://knowledge/architecture';
const PRINCIPAL_PATH = '/api/v1/security/principals/self';

type McpClient = InstanceType<typeof Client>;

function legacyClient(name: string): McpClient {
  return new Client(
    { name, version: '1.0.0' },
    { versionNegotiation: { mode: 'legacy' } },
  );
}

/** The checks every transport must pass for a 2025-11-25 client. */
async function exerciseLegacyClient(
  client: McpClient,
  identity: string,
): Promise<void> {
  expect(client.getNegotiatedProtocolVersion()).toBe(LEGACY);
  expect(client.getInstructions()).toBe(SERVER_INSTRUCTIONS);

  const tools = await client.listTools();
  expect(tools.tools.map((t) => t.name)).toContain('whoami');

  const resources = await client.listResources();
  expect(resources.resources.length).toBeGreaterThan(0);

  const read = await client.readResource({ uri: KNOWN_URI });
  const first = read.contents[0] as { uri: string; text?: string };
  expect(first.uri).toBe(KNOWN_URI);
  expect(first.text?.length ?? 0).toBeGreaterThan(0);

  const who = (await client.callTool({ name: 'whoami', arguments: {} })) as {
    isError?: boolean;
    structuredContent?: { identity?: { identifier?: string } };
  };
  expect(who.isError).toBeFalsy();
  expect(who.structuredContent?.identity?.identifier).toBe(identity);
}

function legacyPost(
  base: string,
  message: Record<string, unknown>,
  credentials: Record<string, string> = {},
): Promise<Response> {
  return fetch(base, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json, text/event-stream',
      ...(message['method'] === 'initialize'
        ? {}
        : { 'MCP-Protocol-Version': LEGACY }),
      ...credentials,
    },
    body: JSON.stringify(message),
  });
}

const INITIALIZE = {
  jsonrpc: '2.0',
  id: 1,
  method: 'initialize',
  params: {
    protocolVersion: LEGACY,
    capabilities: {},
    clientInfo: { name: 'legacy-raw', version: '1.0.0' },
  },
};

const TOOLS_LIST = { jsonrpc: '2.0', id: 2, method: 'tools/list' };

const ALICE = { 'X-API-ID': 'alice', 'X-API-KEY': 'k' };
const BOB = { 'X-API-ID': 'bob', 'X-API-KEY': 'k' };

const WHOAMI = {
  jsonrpc: '2.0',
  id: 4,
  method: 'tools/call',
  params: { name: 'whoami', arguments: {} },
};

/** A 2026-07-28 `tools/list` request. */
function modernToolsList(
  base: string,
  credentials: Record<string, string>,
): Promise<Response> {
  return modernPost(base, TOOLS_LIST, {
    Accept: 'application/json, text/event-stream',
    ...credentials,
  });
}

const principalProbes = () =>
  mockFetch.mock.calls.filter((c) => String(c[0]).includes(PRINCIPAL_PATH))
    .length;

describe('HTTP serves 2025-11-25 clients', () => {
  it('connects, lists, reads a knowledge resource and calls a tool', async () => {
    const ctx = await startApiKeyServer();
    const { client, transport } = makeClient(ctx.base, 'alice', 'k', 'legacy');
    try {
      await client.connect(transport);
      await exerciseLegacyClient(client, 'alice');
    } finally {
      await transport.close().catch(() => undefined);
      await ctx.handle.close();
    }
  }, 30000);

  it('rejects an uncredentialed initialize with 401 before any Horizon call', async () => {
    const ctx = await startApiKeyServer();
    try {
      const before = principalProbes();
      const res = await legacyPost(ctx.base, INITIALIZE);
      expect(res.status).toBe(401);
      expect(res.headers.get('www-authenticate')).toBe(
        'Horizon methods="api-key"',
      );
      const body = (await res.json()) as {
        id: number;
        error: { code: number };
      };
      expect(body.id).toBe(1);
      expect(body.error.code).toBe(-31003);
      expect(principalProbes()).toBe(before);
    } finally {
      await ctx.handle.close();
    }
  }, 20000);

  it('requires the credential on every request, not only on initialize', async () => {
    const ctx = await startApiKeyServer();
    try {
      expect((await legacyPost(ctx.base, INITIALIZE, ALICE)).status).toBe(200);
      const res = await legacyPost(ctx.base, TOOLS_LIST);
      expect(res.status).toBe(401);
      expect(res.headers.get('www-authenticate')).toBe(
        'Horizon methods="api-key"',
      );
    } finally {
      await ctx.handle.close();
    }
  }, 20000);

  it('rejects an initialize whose credential Horizon refuses with 401', async () => {
    const ctx = await startApiKeyServer();
    const original = mockFetch.getMockImplementation()!;
    mockFetch.mockImplementation((url: unknown, init: unknown) => {
      if (
        String(url).includes(PRINCIPAL_PATH) &&
        apiIdOf(init) === 'rejected-by-horizon'
      ) {
        return Promise.resolve(fakeResponse(401, { message: 'unauthorized' }));
      }
      return original(url, init);
    });
    try {
      const res = await legacyPost(ctx.base, INITIALIZE, {
        'X-API-ID': 'rejected-by-horizon',
        'X-API-KEY': 'whatever',
      });
      expect(res.status).toBe(401);
      expect(res.headers.get('www-authenticate')).toBe(
        'Horizon methods="api-key"',
      );
    } finally {
      mockFetch.mockImplementation(original);
      await ctx.handle.close();
    }
  }, 20000);

  it('answers 405 with Allow to a 2025 GET stream request', async () => {
    const ctx = await startApiKeyServer();
    try {
      const res = await fetch(ctx.base, {
        method: 'GET',
        headers: {
          Accept: 'text/event-stream',
          'MCP-Protocol-Version': LEGACY,
          ...ALICE,
        },
      });
      expect(res.status).toBe(405);
      expect(res.headers.get('allow')).toBe('POST');
    } finally {
      await ctx.handle.close();
    }
  }, 20000);

  it('refuses a JSON-RPC batch before admission', async () => {
    const ctx = await startApiKeyServer();
    try {
      const before = principalProbes();
      const res = await fetch(ctx.base, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json, text/event-stream',
          'MCP-Protocol-Version': LEGACY,
          'X-API-ID': 'nobody',
          'X-API-KEY': 'nope',
        },
        body: JSON.stringify([TOOLS_LIST, { ...TOOLS_LIST, id: 3 }]),
      });
      expect(res.status).toBe(400);
      const body = (await res.json()) as { error: { code: number } };
      expect(body.error.code).toBe(-32600);
      expect(principalProbes()).toBe(before);
    } finally {
      await ctx.handle.close();
    }
  }, 20000);

  it('validates a credential once, then serves 2025 requests from the cache', async () => {
    const ctx = await startApiKeyServer();
    const { client, transport } = makeClient(ctx.base, 'alice', 'k', 'legacy');
    try {
      const before = principalProbes();
      await client.connect(transport);
      await client.listTools();
      await client.listTools();
      await client.listTools();
      expect(principalProbes() - before).toBe(1);
    } finally {
      await transport.close().catch(() => undefined);
      await ctx.handle.close();
    }
  }, 30000);

  it('refuses a body that the JSON parser skipped before admission', async () => {
    // The SDK takes this Content-Type as JSON but the Express parser does
    // not, so the SDK would read the raw body itself, past the size limit
    // and the batch refusal.
    const ctx = await startApiKeyServer();
    try {
      const before = principalProbes();
      const res = await fetch(ctx.base, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json; foo',
          Accept: 'application/json, text/event-stream',
          'MCP-Protocol-Version': LEGACY,
          'X-API-ID': 'nobody',
          'X-API-KEY': 'nope',
        },
        body: JSON.stringify([TOOLS_LIST, { ...TOOLS_LIST, id: 3 }]),
      });
      expect(res.status).toBe(415);
      expect(principalProbes()).toBe(before);
    } finally {
      await ctx.handle.close();
    }
  }, 20000);

  /**
   * Starts a server, warms Alice's credential, then starts a 2025 `whoami`
   * call that waits on Horizon until `unblock` runs.
   */
  async function startWithBlockedAliceCall(overrides: Record<string, string>) {
    const ctx = await startApiKeyServer({
      HORIZON_RATE_LIMIT_RPS: '0',
      ...overrides,
    });
    const original = mockFetch.getMockImplementation()!;
    let unblock!: () => void;
    const blocked = new Promise<void>((done) => (unblock = done));
    let blockAlice = false;
    const isAliceCall = (c: unknown[]) =>
      String(c[0]).includes(PRINCIPAL_PATH) && apiIdOf(c[1]) === 'alice';
    mockFetch.mockImplementation(async (url: unknown, init: unknown) => {
      if (blockAlice && isAliceCall([url, init])) await blocked;
      return original(url, init);
    });
    const aliceCalls = () => mockFetch.mock.calls.filter(isAliceCall).length;
    const stop = async () => {
      unblock();
      mockFetch.mockImplementation(original);
      await ctx.handle.close();
    };
    try {
      expect((await legacyPost(ctx.base, INITIALIZE, ALICE)).status).toBe(200);
      blockAlice = true;
      const before = aliceCalls();
      const call = legacyPost(ctx.base, WHOAMI, ALICE);
      await vi.waitFor(() => expect(aliceCalls()).toBe(before + 1));
      return { base: ctx.base, call, unblock, stop };
    } catch (err) {
      await stop();
      throw err;
    }
  }

  it('holds the per-credential cap for a 2025 tool call until it ends', async () => {
    const run = await startWithBlockedAliceCall({
      HORIZON_MAX_INFLIGHT_TOOLCALLS: '1',
    });
    try {
      // 2025-era serving dispatches on the body and never checks
      // Mcp-Method, so a listen header must not open the listen budget.
      const second = await legacyPost(run.base, TOOLS_LIST, {
        ...ALICE,
        'Mcp-Method': 'subscriptions/listen',
      });
      expect(second.status).toBe(429);
      expect((await legacyPost(run.base, TOOLS_LIST, BOB)).status).toBe(200);

      run.unblock();
      const reply = sseMessage(await (await run.call).text());
      expect(reply.result.structuredContent.identity.identifier).toBe('alice');
      await vi.waitFor(async () =>
        expect((await legacyPost(run.base, TOOLS_LIST, ALICE)).status).toBe(
          200,
        ),
      );
    } finally {
      await run.stop();
    }
  }, 20000);

  it('shares the global cap between both eras', async () => {
    const run = await startWithBlockedAliceCall({
      HORIZON_MAX_CONCURRENT_REQUESTS: '1',
    });
    try {
      expect((await legacyPost(run.base, TOOLS_LIST, BOB)).status).toBe(503);
      expect((await modernToolsList(run.base, BOB)).status).toBe(503);

      run.unblock();
      await (await run.call).text();
      await vi.waitFor(async () =>
        expect((await modernToolsList(run.base, BOB)).status).toBe(200),
      );
    } finally {
      await run.stop();
    }
  }, 20000);

  it('answers with plain 2025 results, without 2026-07-28 fields', async () => {
    const ctx = await startApiKeyServer();
    try {
      const READ = {
        jsonrpc: '2.0',
        id: 5,
        method: 'resources/read',
        params: { uri: KNOWN_URI },
      };
      for (const message of [TOOLS_LIST, WHOAMI, READ]) {
        const res = await legacyPost(ctx.base, message, ALICE);
        const { result } = sseMessage(await res.text());
        expect(result).toBeDefined();
        expect(result).not.toHaveProperty('resultType');
        expect(result).not.toHaveProperty('ttlMs');
        expect(result).not.toHaveProperty('cacheScope');
      }
    } finally {
      await ctx.handle.close();
    }
  }, 20000);

  it('scrubs credential headers before the SDK sees a request of either era', async () => {
    const ctx = await startApiKeyServer();
    const { client, transport } = makeClient(ctx.base, 'alice', 'k');
    try {
      sdkContexts.length = 0;
      expect((await legacyPost(ctx.base, TOOLS_LIST, ALICE)).status).toBe(200);
      await client.connect(transport);
      await client.listTools();
      expect(new Set(sdkContexts.map((c) => c.era))).toEqual(
        new Set(['legacy', 'modern']),
      );
      for (const seen of sdkContexts) {
        expect(seen.headers?.get('x-api-id')).toBeNull();
        expect(seen.headers?.get('x-api-key')).toBeNull();
      }
    } finally {
      await transport.close().catch(() => undefined);
      await ctx.handle.close();
    }
  }, 30000);

  it('applies one per-credential rate limit to both eras', async () => {
    const nowSpy = vi.spyOn(Date, 'now').mockReturnValue(1_700_000_000_000);
    const ctx = await startApiKeyServer({
      HORIZON_RATE_LIMIT_RPS: '2',
      HORIZON_IP_RATE_LIMIT: '0',
    }).catch((err: unknown) => {
      nowSpy.mockRestore();
      throw err;
    });
    try {
      const statuses: number[] = [];
      for (const message of [INITIALIZE, TOOLS_LIST, TOOLS_LIST]) {
        statuses.push((await legacyPost(ctx.base, message, ALICE)).status);
      }
      expect(statuses).toEqual([200, 200, 429]);

      // One budget per credential, shared by both eras.
      const modern = await modernToolsList(ctx.base, ALICE);
      expect(modern.status).toBe(429);
      expect((await legacyPost(ctx.base, TOOLS_LIST, BOB)).status).toBe(200);
    } finally {
      nowSpy.mockRestore();
      await ctx.handle.close();
    }
  }, 20000);
});

// -- stdio ------------------------------------------------------------------

/** A minimal Horizon stand-in for the spawned stdio server. */
async function startFakeHorizon(): Promise<{ url: string; server: Server }> {
  const server = createServer((req, res) => {
    res.setHeader('Content-Type', 'application/json');
    if (req.url?.startsWith(PRINCIPAL_PATH)) {
      res.end(
        JSON.stringify({
          identity: {
            identifier: 'alice',
            identityProviderType: 'API_KEY',
            name: 'alice',
          },
          permissions: [],
          _horizonVersion: '2.10.0',
        }),
      );
      return;
    }
    res.end('{}');
  });
  await new Promise<void>((done) => server.listen(0, '127.0.0.1', done));
  const address = server.address();
  const port = typeof address === 'object' && address ? address.port : 0;
  return { url: `http://127.0.0.1:${port}`, server };
}

describe('stdio serves 2025-11-25 clients', () => {
  it(
    'connects, lists, reads a knowledge resource and calls a tool',
    { timeout: 30000, retry: 2 },
    async () => {
      const horizon = await startFakeHorizon();
      // Bun loads the Markdown knowledge assets that the tsx dev runner
      // cannot, as in the 2026-07-28 stdio tests.
      const transport = new StdioClientTransport({
        command: 'bun',
        args: [resolve(process.cwd(), 'src/index.ts')],
        cwd: process.cwd(),
        stderr: 'pipe',
        env: {
          ...getDefaultEnvironment(),
          HORIZON_TRANSPORT: 'stdio',
          HORIZON_URL: horizon.url,
          HORIZON_API_ID: 'alice',
          HORIZON_API_KEY: 'key',
          HORIZON_LOG_LEVEL: 'ERROR',
        },
      });
      const client = legacyClient('legacy-stdio');
      try {
        await client.connect(transport);
        await exerciseLegacyClient(client, 'alice');
      } finally {
        await client.close().catch(() => undefined);
        await transport.close().catch(() => undefined);
        await new Promise<void>((done) => horizon.server.close(() => done()));
      }
    },
  );
});
