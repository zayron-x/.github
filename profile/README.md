# ZAYRON-X

Deterministic cyber threat intelligence (CTI) and AI-agent supply-chain verification on Cloudflare Edge. Built for SOC analysts, AppSec/DevSecOps teams, MSSPs, and autonomous coding agents that require auditable provenance instead of LLM guesswork.

- **Website:** https://zayron-x.co · **MCP Hub:** https://zayron-x.co/mcp · **Docs:** https://zayron-x.co/developers · **Pricing:** https://zayron-x.co/pricing
- **Hosted Remote MCP (Streamable HTTP):** `https://mcp.zayron-x.co/mcp`
- **Official MCP Registry:** `co.zayron-x/mcp` · **npm stdio bridge:** `npx -y @zayron-x/mcp`
- **Directories & Live Broadcasts:** [Glama Connector](https://glama.ai/mcp/connectors/co.zayron-x/mcp) · [Glama Server](https://glama.ai/mcp/servers/@zayron-x/mcp) · [Telegram](https://t.me/zayronxai) · [Bluesky](https://bsky.app/profile/zayron-x.co) · [X](https://x.com/zayron_x)

---

## Live Threat Pulse (Auto-Updated Daily from Zero-D1 Edge Feeds)

<!-- LIVE_RADAR_START -->
> Updated `2026-12-31T14:23Z` from verified Zero-D1 edge snapshots (`X-Zayron-D1-Reads: 0`). Active KEV tracked: **189** · Public PoC CVEs: **214** · OpenSSF dossiers: **505** · Static malware reports: **539**.

### Top Active CISA KEV / `PATCH_NOW` Highlights

| CVE | Vendor / Product | CVSS | EPSS | KEV Due | Public PoCs | Dossier |
|---|---|---:|---:|---|---:|---|
| `CVE-2026-109618` | PHP Group PHP | 9.2 | 100.00% | 2026-10-29 | 224 | [Inspect](https://zayron-x.co/intelligence/vulnerabilities/CVE-2026-109618) |
| `CVE-2026-109619` | PHP Group PHP | 9.2 | 100.00% | 2026-10-29 | 31 | [Inspect](https://zayron-x.co/intelligence/vulnerabilities/CVE-2026-109619) |
| `CVE-2026-111497` | Google Brotli | 9.2 | 100.00% | 2026-11-10 | 84 | [Inspect](https://zayron-x.co/intelligence/vulnerabilities/CVE-2026-111497) |
| `CVE-2022-0342` | zyxel usg40 firmware | 9.8 | 99.84% | 2026-12-19 | 0 | [Inspect](https://zayron-x.co/intelligence/vulnerabilities/CVE-2022-0342) |
| `CVE-2026-142748` | Microsoft .NET Framework | 9.8 | 99.84% | 2026-12-12 | 2 | [Inspect](https://zayron-x.co/intelligence/vulnerabilities/CVE-2026-142748) |

### Recent OpenSSF Malicious Package & Static Autopsy Advisories

- [`MAL-2026-22467`](https://zayron-x.co/intelligence/malware/advisories/MAL-2026-22467) — updated `2026-12-29` (inspect via `autopsy_hash_static` or `search_threat_intel`)
- [`MAL-2026-22313`](https://zayron-x.co/intelligence/malware/advisories/MAL-2026-22313) — updated `2026-12-24` (inspect via `autopsy_hash_static` or `search_threat_intel`)
- [`MAL-2026-22314`](https://zayron-x.co/intelligence/malware/advisories/MAL-2026-22314) — updated `2026-12-24` (inspect via `autopsy_hash_static` or `search_threat_intel`)
- [`MAL-2026-22312`](https://zayron-x.co/intelligence/malware/advisories/MAL-2026-22312) — updated `2026-12-24` (inspect via `autopsy_hash_static` or `search_threat_intel`)
- [`MAL-2026-22299`](https://zayron-x.co/intelligence/malware/advisories/MAL-2026-22299) — updated `2026-12-23` (inspect via `autopsy_hash_static` or `search_threat_intel`)
<!-- LIVE_RADAR_END -->

---

## One-Click MCP Connect (Release v3.9)

### Claude Code (Native Streamable HTTP)
```sh
claude mcp add --transport http zayron-x https://mcp.zayron-x.co/mcp \
  --header "Authorization: Bearer zx_live_..."
```

### Cursor (`~/.cursor/mcp.json`)
```json
{
  "mcpServers": {
    "zayron-x": {
      "url": "https://mcp.zayron-x.co/mcp",
      "headers": { "Authorization": "Bearer zx_live_..." }
    }
  }
}
```

### Cline / Codex / Claude Desktop (stdio bridge)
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

---

## Exact Six Deterministic MCP Tools

| Tool | Weight | Function |
|---|---:|---|
| `triage_cve_ssvc` | 3 credits | CISA SSVC v2.1 action gate, KEV/EPSS exposure, and Rust kernel proof |
| `verify_github_poc` | 3 credits | `ZAYRON-X 0052 Fake-PoC` verification (`VERIFIED_EXPLOIT_CODE` / `UNVERIFIED_POC` / `SUSPECTED_FAKE_POC`) |
| `check_advisory_mutations` | 1 credit | Silent CNA/NVD/KEV advisory diff ledger (`7d` / `90d` / `365d` by tier) |
| `autopsy_hash_static` | 5 credits | 6-tool static malware autopsy (Magika, DIE, LIEF, FLOSS, capa, YARA-X) |
| `zayron_project_alerts` | 1 credit | Account-scoped monitored project alerts (`1` / `3` / `15` projects) |
| `search_threat_intel` | 1 credit | Bounded deterministic search over cached threat-intel snapshots |

All untrusted external strings are fenced inside `[UNTRUSTED_DATA] ... [/UNTRUSTED_DATA]`. Credit exhaustion returns `HTTP 429 MONTHLY_CREDIT_CAP_EXCEEDED`.

## Self-Serve Tiers (Release v3.9)

| Tier | Price | Projects | Platforms | Credits/mo | Rate Limit | History | Capabilities |
|---|---:|---:|---:|---:|---:|---:|---|
| **Discovery** | `$0` | 1 | 5 | 100 | 30 req/min | 7d | 1 revocable API key; core verdicts |
| **Pro** | `$19/mo` | 3 | 25 | 3,000 | 300 req/min | 90d | Real-time Email + Telegram + Slack + Discord; full Fake-PoC + YARA-X/C2 forensics |
| **Ops** | `$39/mo` | 15 | 150 | 15,000 | 1,200 req/min | 365d | Signed HMAC Webhooks; exclusive Firewall EDL + IOC Feeds + Bulk 25; Commercial License |

## Commercial-Clean Sources Only

CISA KEV · CVE List v5 · GHSA · OpenSSF Malicious Packages · MSRC · CERT-EU · Red Hat · ZAYRON-X 0052 Fake-PoC. Full attributions: https://zayron-x.co/legal/attributions.
