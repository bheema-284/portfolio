// Source design for the link-preview image (app/opengraph-image.jpg + app/twitter-image.jpg).
// The site serves a static JPEG (~60 KB) because WhatsApp drops large previews.
// To regenerate after changing the text in `seo` (app/components/data.js):
//   1. copy this file to app/opengraph-image.js
//   2. npm run build && npm start, then download http://localhost:3000/opengraph-image
//   3. convert it to JPEG as app/opengraph-image.jpg (and twitter-image.jpg), delete app/opengraph-image.js
import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { seo, site } from "./components/data"; // path when placed in app/

export const alt = `${site.name} – ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const dataUrl = async (file, mime) =>
  `data:${mime};base64,${(await readFile(join(process.cwd(), "public", file))).toString("base64")}`;

export default async function Image() {
  const [photo, mark] = await Promise.all([
    dataUrl("images/profile-og.jpg", "image/jpeg"),
    dataUrl("images/logo-mark.png", "image/png"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          background: "#08090a",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, rgba(163,230,53,0.22), transparent 45%), radial-gradient(circle at 90% 90%, rgba(34,211,238,0.18), transparent 45%)",
          color: "#f4f4f5",
          fontFamily: "sans-serif",
          padding: 64,
        }}
      >
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", flex: 1, paddingRight: 48 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <img src={mark} width={64} height={64} style={{ borderRadius: 16 }} />
            <span style={{ fontSize: 26, color: "#a1a1aa" }}>{site.url.replace("https://", "")}</span>
          </div>

          <div style={{ display: "flex", flexDirection: "column" }}>
            <div style={{ fontSize: 64, fontWeight: 700, lineHeight: 1.05, letterSpacing: -1.5 }}>{site.name}</div>
            <div style={{ display: "flex", fontSize: 34, marginTop: 14, color: "#a3e635" }}>{seo.ogHeadline}</div>
            <div style={{ fontSize: 26, marginTop: 22, color: "#d4d4d8", lineHeight: 1.4 }}>{seo.ogTagline}</div>
          </div>

          <div style={{ display: "flex", gap: 12 }}>
            {seo.ogChips.map((c) => (
              <div
                key={c}
                style={{ display: "flex", fontSize: 22, padding: "8px 18px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.15)", color: "#e4e4e7" }}
              >
                {c}
              </div>
            ))}
          </div>
        </div>

        <div style={{ display: "flex", alignItems: "center" }}>
          <img
            src={photo}
            width={400}
            height={460}
            style={{ objectFit: "cover", borderRadius: 32, border: "3px solid rgba(163,230,53,0.55)" }}
          />
        </div>
      </div>
    ),
    size
  );
}
