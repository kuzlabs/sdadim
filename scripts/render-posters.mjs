#!/usr/bin/env node
/**
 * Постеры для Instagram: пост 4:5 и сторис 9:16 → marketing/instagram.
 * И картинка ссылки на сайт (og:image) → public/assets/og-kurs.jpg: повторяет первый экран (Hero.astro), без дат — её кэшируют мессенджеры.
 * Только она:  npm run posters -- og
 * Стиль — фирменный баннер бота (skilyapp scripts/promo): синий фон, крупный заголовок, машинка между словами, наклейки.
 * Дата старта — аргументом:  npm run posters -- "12 января"
 */
import puppeteer from "puppeteer";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COURSE } from "../src/lib/plans.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "marketing/instagram");
const START = `Старт ${process.argv[2] || "12 января"}`;
const logo = `data:image/svg+xml;base64,${readFileSync(join(ROOT, "public/logo.svg")).toString("base64")}`;

const SIZES = { post: 1350, story: 1920 };

const POSTERS = {
  kurs: { l1: "Теория DGT —", l2: "на русском", sub: "10 живых уроков. Вторник и четверг, 18:00–20:00", tags: ["Группа до 8 человек", START] },
  turismo: { l1: "Turismo —", l2: "не туризм", sub: "На экзамене DGT это легковой автомобиль", tags: ["Слова-ловушки DGT"] },
  programma: { l1: "Вся теория —", l2: "10 уроков", sub: "Правило, испанские слова, тест и домашка", tags: ["Программа курса", START] },
};

const car = (color, width) => `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>`;

const html = ({ l1, l2, sub, tags }, height) => `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1080px;height:${height}px;position:relative;overflow:hidden;color:#fff;font-family:-apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif;
  background:radial-gradient(1000px 800px at 10% 0%,#3b82f6 0%,transparent 62%),linear-gradient(150deg,#2563eb 0%,#1d4ed8 55%,#1e3a8a 100%)}
.ghost{position:absolute;right:-150px;top:${height > 1500 ? 180 : -40}px;width:720px;opacity:.09;transform:rotate(-12deg)}
.in{position:absolute;left:80px;right:80px;top:${height > 1500 ? 270 : 84}px;bottom:${height > 1500 ? 360 : 100}px;display:flex;flex-direction:column}
.brand{display:flex;align-items:center;gap:20px;font-size:50px;font-weight:800;letter-spacing:-.03em}
.brand img{width:76px;border-radius:22px;outline:4px solid #fff}
.text{margin:auto 0}
.l{font-size:128px;line-height:1;font-weight:900;letter-spacing:-.045em;white-space:nowrap}
.l2{display:flex;align-items:center;gap:30px;margin-top:24px;color:#fde68a}
.tile{flex:none;width:136px;height:126px;border-radius:36px;background:#fbbf24;display:grid;place-items:center;transform:rotate(-6deg);box-shadow:0 16px 40px rgba(15,23,42,.3)}
.tile svg{width:86px}
.sub{margin-top:44px;font-size:40px;line-height:1.3;font-weight:600;color:#dbeafe;max-width:860px;text-wrap:balance}
.tags{display:flex;gap:28px}
.tag{padding:22px 34px;border-radius:24px;background:#fff;color:#0f172a;font-size:38px;font-weight:800;letter-spacing:-.02em;white-space:nowrap;transform:rotate(-2deg);box-shadow:0 18px 40px rgba(15,23,42,.28)}
.tag:last-child{background:#fde68a;color:#1e3a8a;transform:rotate(2deg)}
</style><div class="ghost">${car("#fff", 1.6)}</div>
<div class="in"><div class="brand"><img src="${logo}">sdadim.eu</div>
<div class="text"><div class="l">${l1}</div><div class="l l2"><span class="tile">${car("#1e3a8a", 2.4)}</span>${l2}</div><p class="sub">${sub}</p></div>
<div class="tags">${tags.map((t) => `<span class="tag">${t}</span>`).join("")}</div></div>`;

const licence = readFileSync(join(ROOT, "src/components/home/LicenceTile.astro"), "utf8").match(/<svg[\s\S]*<\/svg>/)[0];

const ogHtml = `<!doctype html><meta charset="utf-8"><style>
*{margin:0;box-sizing:border-box}
body{width:1200px;height:630px;position:relative;overflow:hidden;color:#fff;font-family:-apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif;
  background:radial-gradient(900px 700px at 8% 0%,#3b82f6 0%,transparent 62%),linear-gradient(150deg,#2563eb 0%,#1d4ed8 55%,#1e3a8a 100%)}
.brand{position:absolute;left:64px;top:46px;display:flex;align-items:center;gap:16px;font-size:36px;font-weight:800;letter-spacing:-.03em}
.brand img{width:56px;border-radius:16px;outline:3px solid #fff}
.text{position:absolute;left:64px;top:154px;font-size:80px;line-height:1.14;font-weight:900;letter-spacing:-.045em;white-space:nowrap}
.l{display:flex;align-items:center;gap:20px}.y{color:#fde68a}
.tile{flex:none;width:90px;height:82px;border-radius:24px;background:#fbbf24;display:grid;place-items:center;transform:rotate(-6deg);box-shadow:0 12px 30px rgba(15,23,42,.3)}.tile svg{width:62px}
.lic{flex:none;width:114px;transform:rotate(5deg);border-radius:12px;box-shadow:0 12px 30px rgba(15,23,42,.3);display:block}.lic svg{display:block;width:100%}
.tags{position:absolute;left:64px;top:392px;display:flex;gap:22px}
.tag{padding:16px 26px;border-radius:20px;background:#fff;color:#0f172a;font-size:32px;font-weight:800;letter-spacing:-.02em;white-space:nowrap;transform:rotate(-1.5deg);box-shadow:0 14px 32px rgba(15,23,42,.28)}
.tag:last-child{background:#fde68a;color:#1e3a8a;transform:rotate(1.5deg)}
.road{position:absolute;left:0;right:0;bottom:64px;border-top:6px dashed rgba(255,255,255,.4)}
.me{position:absolute;left:64px;bottom:30px;width:84px;height:74px;border-radius:22px;background:#fbbf24;display:grid;place-items:center;box-shadow:0 10px 24px rgba(15,23,42,.3)}.me svg{width:54px}
</style><div class="brand"><img src="${logo}">sdadim.eu</div>
<div class="text"><div class="l">В Испании <span class="tile">${car("#1e3a8a", 2.4)}</span> свои правила.</div><div class="l y">Разберём их <span class="lic">${licence}</span> на русском.</div></div>
<div class="tags"><span class="tag">Курс теории DGT: ${COURSE.lessons} уроков</span><span class="tag">С преподавателем, до ${COURSE.group} человек</span></div>
<div class="road"></div><div class="me">${car("#1e3a8a", 2.4)}</div>`;

mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ headless: "new", channel: "chrome" });
const page = await browser.newPage();

await page.setViewport({ width: 1200, height: 630 });
await page.setContent(ogHtml, { waitUntil: "load" });
const ogOver = await page.evaluate(() => [...document.querySelectorAll(".text,.tags")].some((e) => e.getBoundingClientRect().right > 1160));
await page.screenshot({ path: join(ROOT, "public/assets/og-kurs.jpg"), type: "jpeg", quality: 90 });
console.log(ogOver ? "⚠️ не помещается" : "✓", "og-kurs.jpg");

for (const [size, height] of process.argv[2] === "og" ? [] : Object.entries(SIZES)) {
  await page.setViewport({ width: 1080, height });
  for (const [name, poster] of Object.entries(POSTERS)) {
    await page.setContent(html(poster, height), { waitUntil: "load" });
    const over = await page.evaluate(() => [...document.querySelectorAll(".l,.tags")].some((e) => e.scrollWidth > e.clientWidth));
    await page.screenshot({ path: join(OUT, `${name}-${size}.png`) });
    console.log(over ? "⚠️ не помещается" : "✓", `${name}-${size}.png`);
  }
}
await browser.close();
