import { ImageResponse } from "next/og";

export const alt = "SehatLens AI: understand medical reports, verify health claims";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const ROWS = [
  ["Hemoglobin", "10.8 g/dL", "▼ Below range", "#a95d00"],
  ["Glucose", "112 mg/dL", "▲ Above range", "#c8173f"],
  ["Platelets", "410 x10³/µL", "● In range", "#0d7646"],
];

// Shown when the site is shared on WhatsApp, X, LinkedIn, etc.
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: "#f2f9f4", color: "#0f2a1d" }}>
        <div style={{ display: "flex", alignItems: "center", background: "#008a43", color: "#fff", padding: "26px 64px", fontSize: 44, fontWeight: 800 }}>
          <svg width="52" height="52" viewBox="0 0 28 28" style={{ marginRight: 16 }}>
            <circle cx="12" cy="12" r="8" fill="none" stroke="#fff" strokeWidth="3" />
            <path d="M18 18l7 7" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
            <path d="M12 8v8M8 12h8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
          </svg>
          Sehat
          <div style={{ display: "flex", background: "#fff", color: "#008a43", borderRadius: 10, padding: "0 12px", marginLeft: 6 }}>Lens</div>
          <div style={{ marginLeft: "auto", fontSize: 26, fontWeight: 600, opacity: 0.85 }}>Report Samjh · SehatCheck</div>
        </div>
        <div style={{ display: "flex", flex: 1, padding: "48px 64px", alignItems: "center" }}>
          <div style={{ display: "flex", flexDirection: "column", width: 640 }}>
            <div style={{ fontSize: 70, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Read your lab report like someone explained it.</div>
            <div style={{ fontSize: 30, marginTop: 24, color: "#4d6b5a" }}>In English, Urdu and Sindhi. Check health claims against trusted sources.</div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", marginLeft: "auto", width: 420, background: "#fff", border: "3px solid #008a43", borderRadius: 24, padding: "18px 26px" }}>
            {ROWS.map(([name, value, flag, color], i) => (
              <div key={name} style={{ display: "flex", flexDirection: "column", padding: "14px 0", borderTop: i ? "1px solid #c4f1d5" : "none" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: 28, fontWeight: 700 }}>
                  <span>{name}</span>
                  <span style={{ background: "#c4f1d5", padding: "0 10px", borderRadius: 6 }}>{value}</span>
                </div>
                <div style={{ fontSize: 24, fontWeight: 700, color, marginTop: 4 }}>{flag}</div>
              </div>
            ))}
          </div>
        </div>
        <div style={{ display: "flex", padding: "0 64px 28px", fontSize: 22, color: "#4d6b5a" }}>Educational information only. Does not diagnose or replace a healthcare professional.</div>
      </div>
    ),
    { ...size },
  );
}