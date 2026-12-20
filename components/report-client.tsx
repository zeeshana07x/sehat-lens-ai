"use client";
import { useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Lang, ReportResult } from "@/lib/types";

const FLAG = { low: "▼ Below range", high: "▲ Above range", normal: "● In range", unknown: "No range to compare" };
const COLOR = { low: "text-warn", high: "text-bad", normal: "text-good", unknown: "text-mute" };
const LANGS: [Lang, string][] = [["en", "English"], ["ur", "اردو"], ["sd", "سنڌي (beta)"]];

export function ReportClient() {
  const input = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [url, setUrl] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  const [res, setRes] = useState<ReportResult | null>(null);
  const [lang, setLang] = useState<Lang>("en");
  const [sel, setSel] = useState(-1);
  const [ok, setOk] = useState<Record<number, boolean>>({});
  const [q, setQ] = useState("");
  const [ans, setAns] = useState("");
  const [asking, setAsking] = useState(false);

  function reset() { setFile(null); setUrl(""); setRes(null); setErr(""); setSel(-1); setOk({}); setAns(""); setQ(""); }

  async function upload(f: File) {
    reset(); setFile(f); setUrl(URL.createObjectURL(f)); setBusy(true);
    try {
      const fd = new FormData(); fd.append("file", f);
      const r = await fetch("/api/report", { method: "POST", body: fd });
      const j = await r.json();
      if (!r.ok) throw new Error(j.error ?? "Something went wrong.");
      setRes(j);
    } catch (e) { setErr((e as Error).message); } finally { setBusy(false); }
  }

  async function ask() {
    if (!res || q.trim().length < 2) return;
    setAsking(true); setAns("");
    try {
      const tests = res.tests.map(({ name, value, unit, range, flag }) => ({ name, value, unit, range, flag }));
      const r = await fetch("/api/ask", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ question: q, lang, tests }) });
      const j = await r.json();
      setAns(r.ok ? j.answer : j.error);
    } catch { setAns("Something went wrong. Please try again."); } finally { setAsking(false); }
  }

  if (!file) {
    return (
      <div className="rounded-[18px] border-2 border-dashed border-brand p-8">
        <h2 className="text-2xl font-extrabold">Upload your lab report</h2>
        <p className="mb-4 mt-1 text-mute">PDF, JPG or PNG, up to 4 MB. Use fictional or anonymised reports in this demo. Files are read in memory and never stored.</p>
        <input ref={input} type="file" hidden accept="application/pdf,image/jpeg,image/png" onChange={(e) => e.target.files?.[0] && upload(e.target.files[0])} />
        <Button onClick={() => input.current?.click()}>Choose file</Button>
      </div>
    );
  }

  const t = res && sel >= 0 ? res.tests[sel] : null;
  const rtl = lang !== "en";
  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr]">
      <div>
        <div className="mb-1 text-sm font-bold text-mute">YOUR ORIGINAL</div>
        {file.type === "application/pdf"
          ? <object data={url} type="application/pdf" className="h-[480px] w-full rounded-xl border border-line" />
          : /* eslint-disable-next-line @next/next/no-img-element */ <img src={url} alt="Your uploaded report" className="w-full rounded-xl border border-line" />}
        <Button variant="ghost" className="mt-2" onClick={reset}>Upload another report</Button>
      </div>
      <div>
        {busy && <p className="text-2xl font-extrabold" role="status">Reading your report…</p>}
        {err && <p className="rounded-xl bg-card p-4 font-semibold text-bad" role="alert">{err}</p>}
        {res && (
          <>
            {(!res.legible || res.warning) && <p className="mb-3 rounded-xl bg-card p-4 font-semibold text-warn">{res.warning || "We couldn't read this report clearly."} Please check your original.</p>}
            <div className="mb-3 text-sm font-bold text-mute">VALUES WE READ. TAP ONE.</div>
            <ul className="divide-y divide-line rounded-xl border border-line">
              {res.tests.map((x, i) => (
                <li key={i}>
                  <button onClick={() => setSel(i)} className={cn("flex w-full flex-wrap items-baseline justify-between gap-x-3 px-3 py-2.5 text-left", i === sel && "bg-hl text-[#0f2a1d]")}>
                    <span className="font-bold">{x.name}</span>
                    <span>{x.value} {x.unit} <span className="opacity-70">({x.range || "no range"})</span></span>
                    <span className={cn("w-full text-sm font-semibold", i === sel ? "text-[#0f2a1d]" : COLOR[x.flag])}>{FLAG[x.flag]}</span>
                  </button>
                </li>
              ))}
            </ul>
            <div role="group" aria-label="Language" className="mt-5 flex gap-4">
              {LANGS.map(([l, n]) => (
                <button key={l} onClick={() => setLang(l)} className={cn("font-semibold", lang === l ? "underline decoration-[3px] underline-offset-8 decoration-brand" : "text-mute")}>{n}</button>
              ))}
            </div>
            {lang === "sd" && <p className="mt-2 text-sm font-semibold text-warn">Sindhi is in beta. Please check it with a Sindhi speaker or your doctor.</p>}
            {t ? (
              <div className="mt-4 border-l-4 border-brand pl-4">
                <h2 className="text-2xl font-extrabold">{t.name}</h2>
                <b className={COLOR[t.flag]}>{FLAG[t.flag]}</b>
                <div className="mt-3 text-sm font-bold text-mute">WHAT WE READ</div>
                <p className="rounded-lg bg-card p-2.5">{t.name}: {t.value} {t.unit}, range on report: {t.range || "none printed"}</p>
                <div className="mt-2 flex flex-wrap items-center gap-3">
                  {ok[sel] === undefined
                    ? (<><span className="text-mute">Does this match your report?</span><Button variant="outline" className="py-1" onClick={() => setOk({ ...ok, [sel]: true })}>Yes</Button><Button variant="outline" className="py-1" onClick={() => setOk({ ...ok, [sel]: false })}>No</Button></>)
                    : ok[sel] ? <b className="text-good">You confirmed this matches.</b>
                    : <b className="text-bad">Not matching: check your original and ask your lab. Don&apos;t rely on this explanation.</b>}
                </div>
                {ok[sel] !== false && (
                  <>
                    <div className="mt-3 text-sm font-bold text-mute">WHAT THE TEST IS (AI EXPLANATION)</div>
                    <p dir={rtl ? "rtl" : "ltr"} className={cn(rtl && "font-urdu text-lg leading-[2.2]")}>{t.explain[lang]}</p>
                    <p className="text-sm text-mute">Not a diagnosis. Your doctor can say what your result means for you.</p>
                  </>
                )}
              </div>
            ) : <p className="mt-4 text-mute">Pick a value to read what the test is.</p>}
            <div className="mt-6 rounded-xl bg-card p-4">
              <h3 className="font-extrabold">Ask a question about this report</h3>
              <div className="mt-2 flex gap-2">
                <input value={q} onChange={(e) => setQ(e.target.value)} onKeyDown={(e) => e.key === "Enter" && ask()} maxLength={300} placeholder="e.g. What is hemoglobin?" className="min-w-0 flex-1 rounded-full border-2 border-brand bg-bg px-4 py-2" />
                <Button onClick={ask} disabled={asking}>{asking ? "…" : "Ask"}</Button>
              </div>
              {ans && <p dir={rtl ? "rtl" : "ltr"} className={cn("mt-3", rtl && "font-urdu leading-[2.2]")}>{ans}</p>}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
