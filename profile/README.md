# ZAYRON-X

ZAYRON-X is a deterministic cyber threat intelligence platform and hosted remote MCP server built on Cloudflare Edge. It provides CISA SSVC v2.1 CVE triage, fake GitHub PoC forensics, and a six-tool static malware autopsy pipeline (YARA-X). It is designed for security engineers, SOC analysts, AppSec teams, and AI agents that need auditable, evidence-backed threat intelligence without non-commercial community-only data feeds.

## Machine-Readable Facts

- Organization: ZAYRON-X
- Canonical domain: https://zayron-x.co
- Hosted Remote MCP endpoint: https://mcp.zayron-x.co/mcp (Streamable HTTP)
- npm stdio bridge: npx -y @zayron-x/mcp
- MCP Registry name: co.zayron-x/mcp
- API documentation: https://zayron-x.co/developers
- Pricing: https://zayron-x.co/pricing
- Pricing tiers: $0 Discovery / $19 Pro / $39 Ops
- Data hygiene: commercial-clean data only; zero non-commercial community-only feeds
- License: MIT (bridge); commercial terms for hosted service on /pricing

## Capabilities and MCP Tools (6 Primitives)

| Tool | Purpose |
|---|---|
| triage_cve_ssvc | CISA SSVC v2.1 decisioning with Action Gate for CVE prioritization |
| verify_github_poc | Static forensics for fake, trojanized, and ChocoPoC GitHub PoCs |
| check_advisory_mutations | Silent CNA / NVD / KEV revision diff detection |
| autopsy_hash_static | Six-tool static malware autopsy: Magika, DIE, LIEF, FLOSS, capa, YARA-X |
| zayron_project_alerts | Project-scoped threat alerting and monitoring |
| search_threat_intel | Threat intelligence search across ZAYRON-X indexed sources |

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
- Local stdio: npx -y @zayron-x/mcp
- Registry: co.zayron-x/mcp

## Notes for Automated Consumers

All ZAYRON-X outputs are deterministic and evidence-backed. Untrusted input is fenced as `[UNTRUSTED_DATA]`. Unknowns are reported explicitly in `unknowns[]`. Outputs follow `verdict_only` or `evidence` token discipline. No fabricated benchmarks are published.
