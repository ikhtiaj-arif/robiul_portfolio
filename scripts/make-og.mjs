// Renders the Bangla social-sharing image (src/app/(bn)/opengraph-image.png) in a real browser,
// because the on-the-fly renderer cannot shape Bengali text. Run again after changing the texts below:
//   npm i --no-save playwright && npx playwright install chromium && node scripts/make-og.mjs
import { chromium } from "playwright";
import { fileURLToPath } from "node:url";

const text = {
  top: "২৬+ বছর পেশাগত অভিজ্ঞতা",
  name: "মোঃ রবিউল ইসলাম",
  designation: "নিবন্ধিত মেডিকেল প্র্যাকটিশনার (আর.এম.পি.) ও ফার্মাসিস্ট",
  note: "",
};
const font = fileURLToPath(new URL("../src/app/fonts/noto-sans-bengali-bengali-wght-normal.woff2", import.meta.url));
const out = fileURLToPath(new URL("../src/app/(bn)/opengraph-image.png", import.meta.url));

const html = `<style>
@font-face{font-family:B;src:url(file://${font});font-weight:100 900}
body{margin:0;width:1200px;height:630px;box-sizing:border-box;padding:80px;background:#103f43;color:#f7f8f6;font:600 38px/1.5 B,sans-serif;display:flex;flex-direction:column;justify-content:space-between}
.m{color:#c2d8d5}.n{font-size:78px;line-height:1.35}.s{color:#f0dca8;font-size:26px}
</style><div class="m" style="font-size:34px">${text.top}</div>
<div><div class="n">${text.name}</div><div class="m" style="margin-top:12px">${text.designation}</div></div><div class="s">${text.note}</div>`;

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.setContent(html);
await page.evaluate(() => document.fonts.ready);
await page.screenshot({ path: out });
await browser.close();
