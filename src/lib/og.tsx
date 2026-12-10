import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";
import { getProfile } from "@/data/localize";
import { fill, num, ui } from "@/data/ui";
import type { Locale } from "@/data/types";

export const ogSize = { width: 1200, height: 630 };

export async function renderOg(locale: Locale) {
  const p = getProfile(locale);
  const t = ui[locale];
  // Satori cannot join Bengali letters correctly, so the Bangla image is a static PNG
  // (see scripts/make-og.mjs). This renderer is for Latin-script text only.
  const latin = await readFile(join(process.cwd(), "src/app/og-fonts/noto-sans-latin-600-normal.woff"));

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 80, background: "#103f43", color: "#f7f8f6", fontFamily: "Noto Sans" }}>
        <div style={{ display: "flex", fontSize: 34, color: "#c2d8d5" }}>
          {fill(t.yearsPlus, { n: num(p.experienceYears, locale) })} {t.ofExperience}
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontSize: 78, lineHeight: 1.3 }}>{p.name}</div>
          <div style={{ display: "flex", fontSize: 38, marginTop: 20, color: "#c2d8d5" }}>{p.designation}</div>
        </div>
        <div style={{ display: "flex", fontSize: 26, color: "#f0dca8" }}>{p.isSampleData ? t.ogSample : ""}</div>
      </div>
    ),
    { ...ogSize, fonts: [{ name: "Noto Sans", data: latin, weight: 600, style: "normal" }] },
  );
}
