## [3.3.0](https://github.com/evertrust/horizon-mcp/compare/v3.2.0...v3.3.0) (2026-12-10)

### Features

* serve mcp revision 2025-11-25 clients alongside 2026-07-28 ([#38](https://github.com/evertrust/horizon-mcp/issues/38)) ([43daf26](https://github.com/evertrust/horizon-mcp/commit/43daf269c1a59e036fe07948839ee5437009cd50))

## [3.2.0](https://github.com/evertrust/horizon-mcp/compare/v3.1.3...v3.2.0) (2026-12-08)

### Features

* support horizon 2.12 connectors ([#36](https://github.com/evertrust/horizon-mcp/issues/36)) ([85f660f](https://github.com/evertrust/horizon-mcp/commit/85f660f8a4cfd72672019ef8c8ba6d78646c6b0c))

## [3.1.3](https://github.com/evertrust/horizon-mcp/compare/v3.1.2...v3.1.3) (2026-10-12)

### Bug Fixes

* bump undici and vitest and restrict the ci token to read access ([#34](https://github.com/evertrust/horizon-mcp/issues/34)) ([a195e64](https://github.com/evertrust/horizon-mcp/commit/a195e642e5657ae677c3379727112a44f89c1d6d))

## [3.1.2](https://github.com/evertrust/horizon-mcp/compare/v3.1.1...v3.1.2) (2026-10-12)

### Bug Fixes

* restore observable behavior in knowledge and correct wrong facts ([#32](https://github.com/evertrust/horizon-mcp/issues/32)) ([0cdbc92](https://github.com/evertrust/horizon-mcp/commit/0cdbc9281fe56512c4e4270c596df803ff1eb4fe))

## [3.1.1](https://github.com/evertrust/horizon-mcp/compare/v3.1.0...v3.1.1) (2026-10-09)

### Bug Fixes

* align tools and knowledge with the public horizon api ([#31](https://github.com/evertrust/horizon-mcp/issues/31)) ([a33c6a4](https://github.com/evertrust/horizon-mcp/commit/a33c6a46bedc267bcfea425751e8f85a0b040c65))

## [3.1.0](https://github.com/evertrust/horizon-mcp/compare/v3.0.1...v3.1.0) (2026-10-08)

### Features

* add acme error remediation hints ([1a01b4f](https://github.com/evertrust/horizon-mcp/commit/1a01b4fa37646ccf608afcce0fe81d500c0134c1))
* add acme, eab and eab policy tools with haql and heabql dialects ([8be1ecb](https://github.com/evertrust/horizon-mcp/commit/8be1ecbb733254689b724780dd6d5879e835518e))
* add fortinet and pan-os connectors and triggers for horizon 2.11 ([42ce7b4](https://github.com/evertrust/horizon-mcp/commit/42ce7b40bcfcd1673acf7eeaafeffa9e9d81dfa7))
* add horizon 2.11 acme and webra challenge profile fields ([bd8a8e6](https://github.com/evertrust/horizon-mcp/commit/bd8a8e63b30f1bd728bb01283f4c94a17b3a732a))
* add submit_webra_challenge and document the webra challenge flow ([084c3df](https://github.com/evertrust/horizon-mcp/commit/084c3df4e6cc4e5dc413d084888c63e40bde4477))
* add the sectigo dcv provider for horizon 2.11 ([78b33fe](https://github.com/evertrust/horizon-mcp/commit/78b33fea13e3e930d26b03b1d201bb8311dee0ce))
* support horizon 2.11 ([#29](https://github.com/evertrust/horizon-mcp/issues/29)) ([a3f9c5b](https://github.com/evertrust/horizon-mcp/commit/a3f9c5b4156d3fdd82e7ba5edc9f2f0327283a71))

### Bug Fixes

* align hql syntax, trigger types and knowledge with the public api ([20fbf59](https://github.com/evertrust/horizon-mcp/commit/20fbf59053a6ee3ca75f881c47422f79d1b5456f))
* block eab policy deletion for any referencing eab in the description ([2190d2b](https://github.com/evertrust/horizon-mcp/commit/2190d2b98b66ea91cb433f1d9c004dbe7506f1bf))
* drop wrong 2.11 chart labels and put revocationReason in the revoke template ([3f572ec](https://github.com/evertrust/horizon-mcp/commit/3f572ecca03063dbffa5ab43f4cd2d6d8de60807))
* mark renew_acme_eab as destructive and state its effects ([83f8b86](https://github.com/evertrust/horizon-mcp/commit/83f8b867b8b81662ef17e8c085cf676467b4d675))
* omit cleared eab and eab policy strings instead of sending null ([f3c85b6](https://github.com/evertrust/horizon-mcp/commit/f3c85b6067ca6ac02c61db96f01d49a9688370be))
* redact a webra challenge prefix cut short by error truncation ([c67bebe](https://github.com/evertrust/horizon-mcp/commit/c67bebe75d5fc0f6c518dc86e9e84528d8ab5151))
* redact the webra challenge in error bodies and tool errors ([f6b249b](https://github.com/evertrust/horizon-mcp/commit/f6b249b1361e06ca9930339bc5adc316ed6111f5))

## [3.0.1](https://github.com/evertrust/horizon-mcp/compare/v3.0.0...v3.0.1) (2026-09-23)

### Bug Fixes

* remove internal implementation references from docs, descriptions and tests ([5dc499c](https://github.com/evertrust/horizon-mcp/commit/5dc499c2326c68e11a66ede8b3681aa148dd607f))

## [3.0.0](https://github.com/evertrust/horizon-mcp/compare/v2.0.0...v3.0.0) (2026-08-27)

### ⚠ BREAKING CHANGES

* Horizon MCP 3.0.0 (MCP 2026-07-28, Horizon 2.10 coverage, service-account auth) (#20)

### Features

* Horizon MCP 3.0.0 (MCP 2026-07-28, Horizon 2.10 coverage, service-account auth) ([#20](https://github.com/evertrust/horizon-mcp/issues/20)) ([5d97fbd](https://github.com/evertrust/horizon-mcp/commit/5d97fbd286eb152fc5d1a29a438b0fac2bc141d1))

## [2.0.0](https://github.com/evertrust/horizon-mcp/compare/v1.2.0...v2.0.0) (2026-07-03)

### ⚠ BREAKING CHANGES

* streamable HTTP transport (hostable) + remove OIDC browser auth (#15)

### Features

* streamable HTTP transport (hostable) + remove OIDC browser auth ([#15](https://github.com/evertrust/horizon-mcp/issues/15)) ([fbfe22d](https://github.com/evertrust/horizon-mcp/commit/fbfe22de5d171570dd3840bd54e9cc4bf4edbf77))

### Bug Fixes

* ship only the JS bundle in the npm tarball ([#16](https://github.com/evertrust/horizon-mcp/issues/16)) ([4d456bd](https://github.com/evertrust/horizon-mcp/commit/4d456bd01a980612969e9ce2606c5f9d3a05de1a))

## [1.2.0](https://github.com/evertrust/horizon-mcp/compare/v1.1.3...v1.2.0) (2026-06-18)

### Features

* add Horizon 2.10 configuration CRUD tools (v2.0.0) ([#13](https://github.com/evertrust/horizon-mcp/issues/13)) ([8f5303a](https://github.com/evertrust/horizon-mcp/commit/8f5303a4d4f33aedc0341c16cc169a59aba6c669))

## [1.1.3](https://github.com/evertrust/horizon-mcp/compare/v1.1.2...v1.1.3) (2026-05-21)

### Bug Fixes

* batch of various fixes and small improvements ([9c5795f](https://github.com/evertrust/horizon-mcp/commit/9c5795f235cf8eee4e1eade257334f726c402958))

## [1.1.2](https://github.com/evertrust/horizon-mcp/compare/v1.1.1...v1.1.2) (2026-05-19)

### Bug Fixes

* run npm pkg fix command ([#10](https://github.com/evertrust/horizon-mcp/issues/10)) ([0bc7d01](https://github.com/evertrust/horizon-mcp/commit/0bc7d0121afa9b5efcd321368d676788368fe3bb))

## [1.1.1](https://github.com/evertrust/horizon-mcp/compare/v1.1.0...v1.1.1) (2026-05-19)

### Bug Fixes

* ci configuration for public access ([#8](https://github.com/evertrust/horizon-mcp/issues/8)) ([89b99b8](https://github.com/evertrust/horizon-mcp/commit/89b99b81d485f2b3227fe84541a4a66c33107b99))
* public package access ([#7](https://github.com/evertrust/horizon-mcp/issues/7)) ([94d2495](https://github.com/evertrust/horizon-mcp/commit/94d249514cc7726b281b863c56e7969be54bb6f8))
* trailing slash in package.json ([#9](https://github.com/evertrust/horizon-mcp/issues/9)) ([a8dff02](https://github.com/evertrust/horizon-mcp/commit/a8dff02bad7a0952ce8de7a2dbba06fb3dfa4633))

## [1.1.0](https://github.com/evertrust/horizon-mcp/compare/v1.0.1...v1.1.0) (2026-04-29)

### Features

* add docs search tools and small-model guidance ([#4](https://github.com/evertrust/horizon-mcp/issues/4)) ([77c86e4](https://github.com/evertrust/horizon-mcp/commit/77c86e42f342c5626963ab471c52f7d75e852b74))
* add new tools for doc search & improve MCP usability for small models ([#5](https://github.com/evertrust/horizon-mcp/issues/5)) ([b60c551](https://github.com/evertrust/horizon-mcp/commit/b60c551f4977eb9243a33bdaa97d6b842f086db3))

## [1.0.1](https://github.com/evertrust/horizon-mcp/compare/v1.0.0...v1.0.1) (2026-04-08)

### Bug Fixes

* release public version ([#2](https://github.com/evertrust/horizon-mcp/issues/2)) ([5239907](https://github.com/evertrust/horizon-mcp/commit/5239907fe4640a74f4d9906baf386fa53c60c369))

## 1.0.0 (2026-04-03)

### Features

* add decode_crl, decode_ocsp, decode_tsa + fix RFC5280 endpoints + E2E + LLM scenarios ([4d4c6cb](https://github.com/evertrust/horizon-mcp/commit/4d4c6cbdb5b7d57b2879ba330c97f745788b4608))
* add discovery-workflows hint on create_discovery_campaign docstring ([f4a3d8c](https://github.com/evertrust/horizon-mcp/commit/f4a3d8c2d224c83264400ecf968a0dc8c1dce079))
* add discovery-workflows knowledge hints to all discovery tool docstrings ([564db1b](https://github.com/evertrust/horizon-mcp/commit/564db1bfcb4290ad5ec470e66b34a7d43c87065b))
* add discovery-workflows knowledge resource with comprehensive CLI guidance ([d6963a0](https://github.com/evertrust/horizon-mcp/commit/d6963a0292ce7b2484b76deeaecf58fd44ad8dff))
* add fetch_exposed_certificate tool for remote TLS cert retrieval ([937b7cb](https://github.com/evertrust/horizon-mcp/commit/937b7cba95cb5f58edae5e8d79b00980496bb0f0))
* first release ([2cb30e4](https://github.com/evertrust/horizon-mcp/commit/2cb30e4b76c2f9a5e9adc1cf75e53b9055110c80))
* hint MCP to use fetch_exposed_certificate for deployment checks ([ff9f235](https://github.com/evertrust/horizon-mcp/commit/ff9f235e9ef26fcfb190a48013b312a3ab2987d0))
* initial commit with Phase 1/Phase 2 tool registration split ([105fdc4](https://github.com/evertrust/horizon-mcp/commit/105fdc403cb2b67c186b95287b7a9efef3fde45a))
* lifecycle tool guidance — ask user for fields, EST/SCEP support, revocation reasons ([c4afbb7](https://github.com/evertrust/horizon-mcp/commit/c4afbb707beb90249ef3993b1a35a78861f51015))
* Phase 1 TypeScript scaffold - core infrastructure + representative tools ([f7f7fbf](https://github.com/evertrust/horizon-mcp/commit/f7f7fbfd10f9564ee498551f177cadcc76415021))
* Phase 2 bulk tool migration - all 81 tools ported ([ce3ccf4](https://github.com/evertrust/horizon-mcp/commit/ce3ccf4e8032c22b93144e53fd5dc91ec94cf007))
* Phase 3 polish - golden tests, E2E scaffolding, docstring fixes, build pipeline ([6d6dd00](https://github.com/evertrust/horizon-mcp/commit/6d6dd0059861c08398d0561af24595fee85a12ce))
* PKCS[#12](https://github.com/evertrust/horizon-mcp/issues/12) retrieval hints — guide MCP to look in request, not certificate ([3e1c88c](https://github.com/evertrust/horizon-mcp/commit/3e1c88c1442050f33cbeb386f44224f106bd4c06))
* server instruction rule 7 — never use openssl, always use decode tools ([622ef75](https://github.com/evertrust/horizon-mcp/commit/622ef7519016b7ad968f24e07a774d1b204c29a8))

### Bug Fixes

* computation rule tool uses correct API mode + exhaustive expression syntax docs ([1c4390c](https://github.com/evertrust/horizon-mcp/commit/1c4390c61224bfdde3f707b8b3eaf24711d53883))
* correct knowledge resource count in README why-knowledge section ([0e7787e](https://github.com/evertrust/horizon-mcp/commit/0e7787e7928c004672d6af92dfccad53b8d0193a))
* correct MCP config command (python -m horizon_mcp.server) + OIDC playwright install ([ec04e79](https://github.com/evertrust/horizon-mcp/commit/ec04e795efc7d3d49c429d686c2badca13f052a9))
* dashboard create uses POST, computation rule detects template vs rule syntax ([9cf9c6a](https://github.com/evertrust/horizon-mcp/commit/9cf9c6ad5982cc9b76aff3129ae2ac47b56da299))
* feed_discovery_certificate payload + document certificate lifecycle stages ([f7fa7cd](https://github.com/evertrust/horizon-mcp/commit/f7fa7cdac0825eebd348185d0561fa610895283f))
* increase LLM eval timeout to 300s for complex scenarios ([3482b81](https://github.com/evertrust/horizon-mcp/commit/3482b81b83296a9d9b7872cff80329f0a107f953))
* match Python error-handling behavior for approve/deny/cancel request tools ([9e64cad](https://github.com/evertrust/horizon-mcp/commit/9e64cad3b94c09f770e71c7241d87e9f3087e253))
* README audit — correct auth mode count, verify command, path references, dev commands ([4c96ff7](https://github.com/evertrust/horizon-mcp/commit/4c96ff7c4b6a11950e75e3fb2a414a112cbc53d5))
* replace Panorama example with generic webhook (syntax preserved) ([329d6f1](https://github.com/evertrust/horizon-mcp/commit/329d6f13396925919c4e86b3e73a6e93c13a0e8d))
* soften rule 7 — hint available decode tools instead of forbidding openssl ([00efd00](https://github.com/evertrust/horizon-mcp/commit/00efd006568674f59ad8b59ea252f5a96d07792a))
* tool bugs (dashboard POST, profile PUT path, discovery port types) + E2E test fixes ([1632b91](https://github.com/evertrust/horizon-mcp/commit/1632b917c82544d8500fbe6a3436cdad0ee5beb4))
* use two-arg z.record() to work around Zod 4.3.6 bug ([232924d](https://github.com/evertrust/horizon-mcp/commit/232924d8b10eca7d31539ce8fc5a31f2a36a77d7))
