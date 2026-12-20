"use client";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { CheckResult, Verdict } from "@/lib/types";

const LABEL: Record<Verdict, string> = { supported: "Supported by available evidence", contradicted: "Contradicted by available evidence", context_dependent: "Context-dependent", insufficient: "Insufficient evidence" };
const COLOR: Record<Verdict, string> = { supported: "text-good", contradicted: "text-bad", context_dependent: "text-warn", insufficient: "text-mute" };
const EXAMPLES = ["Drinking hot lemon water cures COVID-19", "Antibiotics work against the flu", "Low vitamin D causes tiredness", "Garlic water melts kidney stones"];

export function CheckClient() {
  const [claim, setClaim] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<CheckResult | null>(null);
  const [copied, setCopied] = useState(false);

  async function check(c = claim) {
    if (c.trim().length < 5) { setErr("Paste a claim first, or pick an example."); return; }
    setBusy(true); setErr(""); setRes(null);
    try {
      const r = await fetch("/api/check", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ claim: c }) });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Something went wrong.");
      setRes(j);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }

  return (
    <div>
      <label htmlFor="claim" className="text-sm font-bold text-mute">PASTE A HEALTH CLAIM</label>
      <textarea id="claim" value={claim} onChange={(e) => setClaim(e.target.value)} maxLength={500} placeholder="Drinking hot lemon water cures COVID-19"
        className="mt-1 min-h-28 w-full rounded-2xl border-2 border-brand bg-bg p-4 text-xl" />
      <div className="my-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        <span className="text-mute">Try:</span>
        {EXAMPLES.map((e) => (<button key={e} className="font-semibold text-brand underline" onClick={() => { setClaim(e); check(e); }}>{e}</button>))}
      </div>
      <Button onClick={() => check()} disabled={busy}>{busy ? "Checking sources…" : "Check this claim"}</Button>
      {err && <p className="mt-4 font-semibold text-bad" role="alert">{err}</p>}
      {res && (
        <div className="mt-8">
          <div className="text-sm font-bold text-mute">VERDICT</div>
          <div className={cn("text-3xl font-extrabold leading-tight sm:text-4xl", COLOR[res.verdict])}>{LABEL[res.verdict]}</div>
          <p className="mt-2 max-w-xl">{res.explanation}</p>
          <div className="mt-4 text-sm font-bold text-mute">SOURCES WE CHECKED</div>
          {res.sources.length ? res.sources.map((s) => (
            <div key={s.id} className="border-t border-line py-2.5">
              <b>{s.org}</b>, {s.title}<br />
              <a href={s.url} target="_blank" rel="noopener noreferrer" className="break-all font-semibold text-brand underline">{s.url.replace("https://", "")}</a>
              <p className="mt-1 text-sm text-mute">{s.excerpt}</p>
              {s.checked && <p className="text-xs text-mute">Source last checked {s.checked}</p>}
            </div>
          )) : <div className="border-t border-line py-2.5 text-mute">No relevant passage found in the reviewed sources.</div>}
          <Button variant="outline" className="mt-3" onClick={() => { navigator.clipboard.writeText(`${LABEL[res.verdict]}: ${res.explanation}`); setCopied(true); }}>{copied ? "Copied" : "Copy summary"}</Button>
        </div>
      )}
    </div>
  );
}
