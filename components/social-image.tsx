import fs from "node:fs";
import path from "node:path";
import { ImageResponse } from "next/og";
import { monogramPath, monogramTransform } from "@/components/monogram";
import { portraitPath } from "@/lib/seo";
import { siteProfile } from "@/lib/site";

const size = { width: 1200, height: 630 };
const file = (...parts: string[]) =>
  fs.readFileSync(path.join(process.cwd(), ...parts));

export default function OpenGraphImage() {
  const portrait = `data:image/jpeg;base64,${file("public", portraitPath).toString("base64")}`;
  const display = file(
    "assets",
    "fonts",
    "CormorantGaramond-SemiBold-subset.ttf",
  );
  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        color: "#213c32",
        background: "#f7f5ef",
      }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          width: 730,
          padding: "60px 40px 56px 68px",
        }}
      >
        <svg width="76" height="76" viewBox="0 0 64 64">
          <rect width="64" height="64" rx="4" fill="#213c32" />
          <path fill="#f7f5ef" transform={monogramTransform} d={monogramPath} />
        </svg>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: "Cormorant",
            fontSize: 84,
            lineHeight: 0.98,
            letterSpacing: -2,
          }}
        >
          <span>Felipe de Carvalho</span>
          <span>Figueiredo, {siteProfile.credential}</span>
        </div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontSize: 29,
            lineHeight: 1.4,
          }}
        >
          <span>Anesthesiology and critical care research</span>
          <span style={{ color: "#365d49" }}>Clinical AI · felipef.com</span>
        </div>
      </div>
      <img
        src={portrait}
        alt=""
        width={470}
        height={630}
        style={{ objectFit: "cover", objectPosition: "50% 40%" }}
      />
    </div>,
    {
      ...size,
      fonts: [{ name: "Cormorant", data: display, weight: 600 }],
    },
  );
}
