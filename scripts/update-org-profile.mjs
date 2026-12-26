#!/usr/bin/env node
/**
 * Updates profile/README.md between LIVE_RADAR_START and LIVE_RADAR_END
 * using ONLY Phase-0 verified Zero-D1 endpoints on zayron-x.co.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const README_PATH = path.resolve(__dirname, "..", "profile", "README.md");

const EXPLOITS_URL = "https://zayron-x.co/api/v1/exploits";
const IOC_STATS_URL = "https://zayron-x.co/api/v1/iocs/stats";
const MALWARE_SITEMAP_URL = "https://zayron-x.co/sitemaps/malware.xml";

function esc(str) {
  return String(str ?? "UNKNOWN").replace(/\|/g, "\\|").replace(/[\r\n]+/g, " ").trim();
}

async function fetchZeroD1Json(url) {
  const res = await fetch(url, { headers: { "User-Agent": "ZAYRON-X-OrgPulse/1.0" } });
  if (!res.ok) throw new Error(`${url} returned HTTP ${res.status}`);
  const d1 = res.headers.get("x-zayron-d1-reads");
  if (d1 !== "0") throw new Error(`Refusing non-zero D1 endpoint ${url}: X-Zayron-D1-Reads=${d1}`);
  return res.json();
}

async function main() {
  const [exploits, iocStats, malwareXml] = await Promise.all([
    fetchZeroD1Json(EXPLOITS_URL),
    fetchZeroD1Json(IOC_STATS_URL),
    fetch(MALWARE_SITEMAP_URL, { headers: { "User-Agent": "ZAYRON-X-OrgPulse/1.0" } }).then((r) => {
      if (!r.ok) throw new Error(`${MALWARE_SITEMAP_URL} returned HTTP ${r.status}`);
      return r.text();
    }),
  ]);

  const topKev = (exploits.items || []).slice(0, 5);
  const malEntries = [...malwareXml.matchAll(/<loc>(https:\/\/zayron-x\.co\/intelligence\/malware\/advisories\/(MAL-[^<]+))<\/loc>\s*<lastmod>([^<]+)<\/lastmod>/g)]
    .slice(0, 5)
    .map((m) => ({ url: m[1], id: m[2], lastmod: m[3].slice(0, 10) }));

  const stats = iocStats.data || {};
  const summary = exploits.summary || {};
  const generatedAt = new Date().toISOString().slice(0, 16) + "Z";

  const lines = [
    `> Updated \`${generatedAt}\` from verified Zero-D1 edge snapshots (\`X-Zayron-D1-Reads: 0\`). Active KEV tracked: **${summary.active_kev ?? "UNKNOWN"}** · Public PoC CVEs: **${summary.public_poc ?? "UNKNOWN"}** · OpenSSF dossiers: **${stats.openssf_dossiers ?? "UNKNOWN"}** · Static malware reports: **${stats.malware_reports_total ?? "UNKNOWN"}**.`,
    "",
    "### Top Active CISA KEV / `PATCH_NOW` Highlights",
    "",
    "| CVE | Vendor / Product | CVSS | EPSS | KEV Due | Public PoCs | Dossier |",
    "|---|---|---:|---:|---|---:|---|",
    ...topKev.map((item) => {
      const epss = typeof item.epss_score === "number" ? `${(item.epss_score * 100).toFixed(2)}%` : "UNKNOWN";
      const due = item.kev?.due_date || "UNKNOWN";
      const pocCount = item.poc?.count ?? 0;
      return `| \`${esc(item.cve_id)}\` | ${esc(item.vendor)} ${esc(item.product)} | ${esc(item.cvss_score)} | ${epss} | ${esc(due)} | ${pocCount} | [Inspect](https://zayron-x.co/intelligence/vulnerabilities/${encodeURIComponent(item.cve_id)}) |`;
    }),
    "",
    "### Recent OpenSSF Malicious Package & Static Autopsy Advisories",
    "",
    ...(malEntries.length
      ? malEntries.map((m) => `- [\`${m.id}\`](${m.url}) — updated \`${m.lastmod}\` (inspect via \`autopsy_hash_static\` or \`search_threat_intel\`)`)
      : ["- Inspect latest static dossiers at https://zayron-x.co/intelligence/malware"]),
  ];

  const current = fs.readFileSync(README_PATH, "utf8");
  const start = "<!-- LIVE_RADAR_START -->";
  const end = "<!-- LIVE_RADAR_END -->";
  const sIdx = current.indexOf(start);
  const eIdx = current.indexOf(end);
  if (sIdx < 0 || eIdx < 0) throw new Error("Missing LIVE_RADAR markers in profile/README.md");

  const updated = `${current.slice(0, sIdx + start.length)}\n${lines.join("\n")}\n${current.slice(eIdx)}`;
  fs.writeFileSync(README_PATH, updated, "utf8");
  console.log(`Updated ${README_PATH} (${topKev.length} KEV rows, ${malEntries.length} OpenSSF rows).`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
