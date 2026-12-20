import Link from "next/link";
import { Button } from "@/components/ui/button";
const TOOLS = [
  { href: "/report", name: "Report Samjh", text: "Upload a report. We show what we read next to your original, then explain each result in English, اردو or سنڌي." },
  { href: "/check", name: "SehatCheck", text: "Paste a health message. Get a verdict, the reasoning and the sources. If we can't tell, we say so." },
];
export default function Home() {
  return (
    <>
      <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight sm:text-6xl">Read your lab report like someone explained it.</h1>
      <p className="mt-4 max-w-xl text-lg text-mute">Plain explanations of lab results, and a way to check health claims against trusted sources.</p>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button asChild><Link href="/report">Explain my report</Link></Button>
        <Button asChild variant="outline"><Link href="/check">Check a claim</Link></Button>
      </div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2">
        {TOOLS.map((t) => (
          <Link key={t.href} href={t.href} className="rounded-[18px] border-2 border-brand bg-card p-5">
            <h2 className="text-2xl font-extrabold">{t.name}</h2>
            <p className="mt-1 text-mute">{t.text}</p>
          </Link>
        ))}
      </div>
    </>
  );
}
