# ZAYRON-X

ZAYRON-X is a deterministic cyber threat intelligence platform and hosted remote MCP server built on Cloudflare Edge. It delivers CISA SSVC v2.1 CVE triage, fake GitHub PoC forensics, and a six-tool static malware autopsy pipeline (YARA-X). It is built for security engineers, SOC analysts, AppSec teams, and AI agents that need auditable, evidence-backed threat intelligence. Data feeds are commercial-clean only; zero non-commercial community-only feeds.

## Executive Fact Block

- Organization: ZAYRON-X
- Canonical domain: https://zayron-x.co
- Hosted Remote MCP endpoint: https://mcp.zayron-x.co/mcp (Streamable HTTP)
- npm stdio bridge: `npx -y @zayron-x/mcp`
- MCP Registry name: co.zayron-x/mcp
- API documentation: https://zayron-x.co/developers
- Pricing: https://zayron-x.co/pricing
- Pricing tiers: $0 Discovery / $19 Pro / $39 Ops
- Edge runtime: Cloudflare Workers, Durable Objects, D1, R2, Vectorize, Queues, KV, Workflows, Workers AI
- Hot-path design: zero D1 reads on the public hot path; cached snapshots and edge KV
- Data hygiene: commercial-clean data only; zero non-commercial community-only feeds
- License: MIT (bridge); commercial terms for hosted service on /pricing

## Architecture Guarantees

- Deterministic outputs: every MCP result carries a provenance receipt (`sources[]`, `retrieved_at`, `coverage_status`, `unknowns[]`).
- Untrusted input is fenced as `[UNTRUSTED_DATA] ... [/UNTRUSTED_DATA]`; control characters are stripped.
- Token discipline: `verdict_only` (text capped at ~400 tokens) or `evidence` (text capped at ~1500 tokens). Structured content is never truncated mid-string.
- Static malware autopsy runs six tools: Magika, DIE, LIEF, FLOSS, capa, YARA-X. Free tier locks `full_rule` and raw C2 indicators.
- Advisory mutation windows are tiered: Discovery 7 days, Pro 90 days, Ops 365 days.

## Six MCP Tools and Credit Weights

| Tool | Credits | Purpose |
|---|---|---|
| `triage_cve_ssvc` | 3 | CISA SSVC v2.1 decisioning with Action Gate for CVE prioritization |
| `verify_github_poc` | 3 | Static forensics for fake, trojanized, and ChocoPoC GitHub PoCs |
| `check_advisory_mutations` | 1 | Silent CNA / NVD / KEV revision diff detection |
| `autopsy_hash_static` | 5 | Six-tool static malware autopsy: Magika, DIE, LIEF, FLOSS, capa, YARA-X |
| `zayron_project_alerts` | 1 | Project-scoped threat alerting and monitoring |
| `search_threat_intel` | 1 | Threat intelligence search across ZAYRON-X indexed sources |

## Quick Connect

Claude Code:

```sh
claude mcp add zayron-x -- npx -y @zayron-x/mcp
```

Cursor (add to `~/.cursor/mcp.json`):

```json
{
  "mcpServers": {
    "zayron-x": {
      "command": "npx",
      "args": ["-y", "@zayron-x/mcp"],
      "env": { "ZAYRON_API_KEY": "zx_live_..." }
    }
  }
}
```

Stdio:

```sh
ZAYRON_API_KEY=zx_live_... npx -y @zayron-x/mcp
```

Hosted Remote MCP (Streamable HTTP): `https://mcp.zayron-x.co/mcp` with `Authorization: Bearer zx_live_...`.

## Official Channels

| Channel | URL |
|---|---|
| Website | https://zayron-x.co |
| Docs | https://zayron-x.co/developers |
| Pricing | https://zayron-x.co/pricing |
| X | https://x.com/zayron_x |
| Telegram | https://t.me/zayronxai |
| Bluesky | https://bsky.app/profile/zayron-x.co |
| LinkedIn | https://www.linkedin.com/company/zayron-x |

## Direct Verification and Comparison Links

- Developers: https://zayron-x.co/developers
- Pricing: https://zayron-x.co/pricing
- Exploit intelligence: https://zayron-x.co/intelligence/exploits
- Malware intelligence: https://zayron-x.co/intelligence/malware
- Compare vs VulDB: https://zayron-x.co/compare/vuldb
- Compare vs Vulners: https://zayron-x.co/compare/vulners
- Compare vs OpenCTI: https://zayron-x.co/compare/opencti
- Compare vs VirusTotal: https://zayron-x.co/compare/virustotal
- Legal attributions: https://zayron-x.co/legal/attributions

## Integration Surfaces

- Hosted Remote MCP: Streamable HTTP at https://mcp.zayron-x.co/mcp
- Local stdio: `npx -y @zayron-x/mcp`
- Registry: co.zayron-x/mcp

## Licensing

Bridge source is MIT licensed. Hosted service terms apply to API access. See /pricing for commercial terms. Vulnerability disclosure: security@zayron-x.co. General enquiries: contact@zayron-x.co.