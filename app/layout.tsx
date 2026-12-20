import type { Metadata, Viewport } from "next";
import Link from "next/link";
import { Hanken_Grotesk, Noto_Nastaliq_Urdu } from "next/font/google";
import { Nav } from "@/components/nav";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";
const sans = Hanken_Grotesk({ subsets: ["latin"], variable: "--f-sans" });
const urdu = Noto_Nastaliq_Urdu({ subsets: ["arabic"], variable: "--f-urdu" });
export const metadata: Metadata = {
  // Replace with your real Vercel URL so share previews (WhatsApp, X, LinkedIn) point to the right place
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://your-app.vercel.app"),
  title: "SehatLens AI",
  description: "Understand medical reports. Check health claims. Trust evidence.",
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, viewportFit: "cover" };
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: `try{document.documentElement.dataset.theme=localStorage.getItem("theme")==="dark"?"dark":"light"}catch(e){}` }} />
      </head>
      <body className={`${sans.variable} ${urdu.variable} flex min-h-dvh flex-col bg-bg font-sans text-ink antialiased`}>
        <header className="sticky top-0 z-10 bg-hdr pt-[env(safe-area-inset-top)] text-hdt">
          <div className="mx-auto flex max-w-4xl flex-wrap items-baseline gap-x-6 gap-y-1 px-4 py-3">
            <Link href="/" className="mr-auto text-2xl font-extrabold tracking-tight">
              Sehat<span className="ml-0.5 rounded-md bg-hdt px-1.5 text-hdr">Lens</span>
            </Link>
            <Nav />
            <ThemeToggle />
          </div>
        </header>
        <main className="mx-auto w-full max-w-4xl flex-1 px-4 pb-16 pt-8">{children}</main>
        <footer className="mx-auto w-full max-w-4xl border-t-2 border-line px-4 py-4 text-sm text-mute">
          Educational information only. SehatLens AI does not diagnose conditions or replace a healthcare professional.
        </footer>
      </body>
    </html>
  );
}