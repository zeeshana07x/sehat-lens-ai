"use client";
import { useEffect, useState } from "react";

// Light by default. The choice is saved in localStorage (see the inline script in layout.tsx).
export function ThemeToggle() {
  const [dark, setDark] = useState(false);
  useEffect(() => setDark(document.documentElement.dataset.theme === "dark"), []);
  function toggle() {
    const next = !dark;
    setDark(next);
    document.documentElement.dataset.theme = next ? "dark" : "light";
    try { localStorage.setItem("theme", next ? "dark" : "light"); } catch {}
  }
  return (
    <button onClick={toggle} aria-label={dark ? "Switch to light mode" : "Switch to dark mode"}
      className="rounded-full border-2 border-hdt/50 px-3 py-0.5 text-sm font-semibold">
      {dark ? "Light mode" : "Dark mode"}
    </button>
  );
}