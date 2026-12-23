#!/usr/bin/env node
/**
 * Постеры набора: Telegram (1280×720 → public/promo, нужен адрес для бота) и Instagram (пост 4:5, сторис 9:16 → marketing/instagram).
 * Язык — испанские дорожные знаки. Дата старта — аргументом:  npm run posters -- "12 января"
 */
import puppeteer from "puppeteer";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const START = process.argv[2] || "12 января";
const b64 = (p) => readFileSync(join(ROOT, p)).toString("base64");
const font = (s) => `url(data:font/woff2;base64,${b64(`node_modules/@fontsource-variable/inter/files/inter-${s}-wght-normal.woff2`)}) format("woff2")`;
const logo = `<img src="data:image/svg+xml;base64,${b64("public/logo.svg")}">`;

const SIZES = {
  tg: { w: 1280, h: 720, dir: "public/promo" },
  post: { w: 1080, h: 1350, dir: "marketing/instagram" },
  story: { w: 1080, h: 1920, dir: "marketing/instagram" },
};

// Уроки — короткие подписи к PROGRAM из src/data/home/content.ts
const LESSONS = ["Кто и где", "Дороги и скорости", "Полосы и приоритет", "Светофоры и разметка", "Манёвры и обгон", "Освещение", "Права и документы", "Водитель и аварии", "Погода и машина", "Помощь и экзамен"];

const POSTERS = {
  // Знак «10» — ограничение скорости: число уроков
  intensiv: { bg: "#f4c20d", fg: "#111", body: `<div class="sign">10</div><div class="txt"><h1>уроков.<br>Весь экзамен DGT.</h1><p>Живой интенсив на русском.<br>Старт ${START}</p></div>` },
  // Слово-ловушка
  turismo: { bg: "#1746a2", fg: "#fff", body: `<div class="txt wide"><p class="es">turismo</p><h1>Это не туризм.<br>Это легковая машина.</h1><p>Учим слова, на которых ошибаются на экзамене DGT</p></div>` },
  // Синий указатель автомагистрали: программа
  programma: { bg: "#1746a2", fg: "#fff", body: `<div class="txt wide"><h1>10 уроков до экзамена</h1><ol>${LESSONS.map((l, i) => `<li><b>${i + 1}</b>${l}</li>`).join("")}</ol></div>` },
};

const html = ({ bg, fg, body }, size, name) => `<!doctype html><meta charset="utf-8"><style>
@font-face{font-family:I;src:${font("cyrillic")};font-weight:100 900;unicode-range:U+0400-04FF}
@font-face{font-family:I;src:${font("latin")};font-weight:100 900}
*{margin:0;box-sizing:border-box}
body{width:${SIZES[size].w}px;height:${SIZES[size].h}px;background:${bg};color:${fg};font-family:I;overflow:hidden;--u:${size === "tg" ? 1 : 1.25}px}
.frame{position:absolute;inset:calc(24*var(--u));border:calc(6*var(--u)) solid ${fg};border-radius:calc(36*var(--u));display:flex;gap:calc(48*var(--u));padding:calc(48*var(--u));align-items:center;padding-bottom:calc(110*var(--u))}
.post .frame,.story .frame{flex-direction:column;align-items:flex-start;justify-content:center}
.story .frame{inset:250px 30px}
.sign{flex:none;width:calc(400*var(--u));height:calc(400*var(--u));border-radius:50%;background:#fff;border:calc(52*var(--u)) solid #d3202a;color:#111;display:grid;place-items:center;font-size:calc(210*var(--u));font-weight:800;letter-spacing:-.06em;padding-right:.05em}
h1{font-size:calc(76*var(--u));line-height:1.04;font-weight:800;letter-spacing:-.035em}
p{font-size:calc(34*var(--u));line-height:1.35;font-weight:600;margin-top:calc(24*var(--u))}
.es{font-size:calc(150*var(--u));line-height:1;font-weight:800;letter-spacing:-.045em;margin:0 0 calc(28*var(--u));color:#ffd84d}
.tg.turismo h1{font-size:68px}
ol{list-style:none;padding:0;margin-top:calc(34*var(--u));display:grid;grid-template-columns:1fr 1fr;gap:calc(14*var(--u)) calc(40*var(--u))}
.post ol,.story ol{grid-template-columns:1fr;gap:16px}
li{display:flex;align-items:center;gap:calc(16*var(--u));font-size:calc(32*var(--u));font-weight:650;white-space:nowrap}
li b{flex:none;width:calc(54*var(--u));height:calc(46*var(--u));border-radius:calc(9*var(--u));background:#fff;color:#1746a2;display:grid;place-items:center;font-size:calc(28*var(--u))}
.foot{position:absolute;left:calc(48*var(--u));bottom:calc(34*var(--u));display:flex;align-items:center;gap:calc(14*var(--u));font-size:calc(32*var(--u));font-weight:750}
.foot img{width:calc(50*var(--u));border-radius:calc(12*var(--u));outline:calc(2*var(--u)) solid #fff}
.date{position:absolute;right:calc(48*var(--u));bottom:calc(40*var(--u));font-size:calc(28*var(--u));font-weight:650}
</style><body class="${size} ${name}"><div class="frame">${body}<div class="foot">${logo}sdadim.eu</div>${name === "intensiv" ? "" : `<div class="date">Старт ${START}</div>`}</div></body>`;

const browser = await puppeteer.launch({ headless: "new", channel: "chrome" });
const page = await browser.newPage();
for (const [size, { w, h, dir }] of Object.entries(SIZES)) {
  mkdirSync(join(ROOT, dir), { recursive: true });
  await page.setViewport({ width: w, height: h });
  for (const [name, poster] of Object.entries(POSTERS)) {
    await page.setContent(html(poster, size, name), { waitUntil: "load" });
    await page.evaluate(() => document.fonts.ready);
    const over = await page.evaluate(() => { const f = document.querySelector(".frame"); return f.scrollWidth > f.clientWidth || f.scrollHeight > f.clientHeight; });
    const file = join(dir, size === "tg" ? `${name}.png` : `${name}-${size}.png`);
    await page.screenshot({ path: join(ROOT, file) });
    console.log(over ? "⚠️ не помещается" : "✓", file);
  }
}
await browser.close();
