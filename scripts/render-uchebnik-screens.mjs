#!/usr/bin/env node
/**
 * Экран планшета на /uchebnik-dgt: бесплатный раздел 1.1 учебника в Skilyapp, снятый одной длинной страницей в двух темах.
 * Учебник изменился — npm run uchebnik:screens. Кадр кончается на задании «Что это по закону?».
 */
import puppeteer from "puppeteer";
import sharp from "sharp";
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const URL = "https://skilyapp.com/kniga/1/vidy-transportnyh-sredstv";
const OUT = join(dirname(fileURLToPath(import.meta.url)), "../public/assets/uchebnik");
const W = 820, H = 3760, SCALE = 1.5;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ headless: "new", channel: "chrome" });
const page = await browser.newPage();
for (const theme of ["light", "dark"]) {
  await page.setViewport({ width: W, height: 1060, deviceScaleFactor: SCALE });
  await page.goto(URL, { waitUntil: "domcontentloaded" });
  await page.evaluate((t) => localStorage.setItem("theme", t), theme);
  await page.reload({ waitUntil: "domcontentloaded" });
  await page.waitForFunction(() => document.body.innerText.includes("Что это по закону?"), { timeout: 30_000 });
  // Прокрутка будит ленивые картинки
  for (let y = 0; y < H; y += 500) { await page.evaluate((v) => scrollTo(0, v), y); await sleep(250); }
  await page.evaluate(() => scrollTo(0, 0));
  await page.setViewport({ width: W, height: H, deviceScaleFactor: SCALE });
  await sleep(1500);
  const png = await page.screenshot();
  for (const w of [560, 1040]) {
    const { size } = await sharp(png).resize(w).webp({ quality: 80 }).toFile(join(OUT, `razdel-${theme}-${w}.webp`));
    console.log(`✓ razdel-${theme}-${w}.webp`, Math.round(size / 1024), "КБ");
  }
}
await browser.close();
