import { ImageResponse } from "next/og";

export const size = { width: 512, height: 512 };
export const contentType = "image/png";

// Browser tab / app icon: white lens with a plus on Pharmacy green
export default function Icon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#008a43", borderRadius: 112 }}>
        <svg width="340" height="340" viewBox="0 0 28 28">
          <circle cx="12" cy="12" r="8" fill="none" stroke="#fff" strokeWidth="3" />
          <path d="M18 18l7 7" stroke="#fff" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M12 8v8M8 12h8" stroke="#fff" strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      </div>
    ),
    { ...size },
  );
}