"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
const LINKS = [["/", "Home"], ["/report", "Report Samjh"], ["/check", "SehatCheck"], ["/safety", "Safety"]];
export function Nav() {
  const path = usePathname();
  return (
    <nav className="flex flex-wrap gap-x-4 gap-y-1 text-sm font-semibold">
      {LINKS.map(([h, t]) => (
        <Link key={h} href={h} className={cn("border-b-[3px] pb-1", path === h ? "border-hdt" : "border-transparent opacity-75")}>{t}</Link>
      ))}
    </nav>
  );
}
