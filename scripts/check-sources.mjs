// Usage: npm run check-sources            (checks the JSON only)
//        npm run check-sources -- --online (also checks every URL opens)
import { readFileSync } from "node:fs";
const list = JSON.parse(readFileSync(new URL("../data/sources.json", import.meta.url), "utf8"));
const online = process.argv.includes("--online");
const ids = new Set();
let bad = 0;
const fail = (id, msg) => { bad++; console.log(`FAIL  ${id}: ${msg}`); };
for (const s of list) {
  for (const k of ["id", "org", "title", "url", "excerpt", "checked"]) if (!s[k]) fail(s.id ?? "?", `missing "${k}"`);
  if (!/^[a-z0-9-]+$/.test(s.id ?? "")) fail(s.id, "id must be lowercase-kebab-case");
  if (ids.has(s.id)) fail(s.id, "duplicate id"); ids.add(s.id);
  if (!/^https:\/\//.test(s.url ?? "")) fail(s.id, "url must start with https://");
  const words = (s.excerpt ?? "").split(/\s+/).length;
  if (words < 30 || words > 200) fail(s.id, `excerpt is ${words} words (aim for 50-150)`);
  if (/REPLACE/i.test(s.excerpt ?? "")) fail(s.id, "placeholder text still present");
  if (online) {
    try {
      const r = await fetch(s.url, { redirect: "follow", signal: AbortSignal.timeout(15000), headers: { "User-Agent": "Mozilla/5.0 SehatLens-source-check" } });
      console.log(`${r.ok ? "OK   " : "WARN "} ${s.id}: HTTP ${r.status}`);
      if (!r.ok) bad++;
    } catch (e) { fail(s.id, `could not open URL (${e.message})`); }
  }
}
console.log(bad ? `\n${bad} problem(s) found.` : `\nAll ${list.length} sources look good.`);
process.exit(bad ? 1 : 0);
