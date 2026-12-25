#!/usr/bin/env node
/**
 * Постеры для Instagram: пост 4:5 и сторис 9:16 → marketing/instagram.
 * И картинки ссылок (og:image) → public/assets/og-*.jpg: курс — повторяет первый экран (Hero.astro), учебник — планшет с его лендинга, посадочные — по slug.
 * Дат на них нет: мессенджеры кэшируют их надолго. Только они:  npm run posters -- og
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
  kurs: { l1: "Теория DGT —", l2: "на русском", sub: `${COURSE.lessons} живых уроков. Вторник и четверг, 18:00–20:00`, tags: ["Группа до 8 человек", START] },
  turismo: { l1: "Turismo —", l2: "не туризм", sub: "На экзамене DGT это легковой автомобиль", tags: ["Слова-ловушки DGT"] },
  programma: { l1: "Вся теория —", l2: `${COURSE.lessons} уроков`, sub: "Правило, испанские слова, тест и домашка", tags: ["Программа курса", START] },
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

const book = `<svg viewBox="0 0 24 24" fill="none" stroke="#1e3a8a" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 7v14"/><path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z"/></svg>`;
// uchebnik.ts тянет «@/…», Node его не импортирует — цену и вопрос из телефона берём из текста файла
const uchebnik = readFileSync(join(ROOT, "src/lib/uchebnik.ts"), "utf8");
const bookPrice = uchebnik.match(/BOOK_PRICE = (\d+)/)[1];
const [, heroWord, heroId, heroRu] = uchebnik.match(/HERO_QUESTION = {\s*word: "([^"]+)",\s*id: "([^"]+)",\s*ru: "([^"]+)"/);
const question = JSON.parse(readFileSync(join(ROOT, "src/data/word-questions.json"), "utf8"))[heroWord].find((q) => q.id === heroId);
const razdel = `data:image/webp;base64,${readFileSync(join(ROOT, "public/assets/uchebnik/razdel-light-1040.webp")).toString("base64")}`;
const scene = `data:image/webp;base64,${readFileSync(join(ROOT, "public/assets/urok/right.webp")).toString("base64")}`;
const tags = (...items) => `<div class="tags">${items.map((t) => `<span class="tag">${t}</span>`).join("")}</div>`;
const phone = `<div class="phone"><p class="ql">Вопрос DGT</p><img src="${question.img.src}"><p class="qe">${question.es}</p><p class="qr">${heroRu}</p>${question.a.map((a) => `<p class="qa">${a.es}</p>`).join("")}</div>`;
const headline = (l1, l2) => `<div class="text"><div class="l">${l1}</div><div class="l y">${l2}</div></div>`;
const tile = (icon) => `<span class="tile">${icon}</span>`;
const lic = `<span class="lic">${licence}</span>`;
const lessons = `Курс теории DGT: ${COURSE.lessons} уроков`;
/** Города: у дороги — испанский знак въезда в населённый пункт (S-500) */
const city = (where, es) => `<div class="sign">${es}</div>${headline(`Права в ${where}`, `${lic} теория на русском`)}${tags(lessons, "Онлайн")}`;

/** Ключ — имя файла og-<ключ>.jpg; у посадочных это slug из src/data/landings.ts */
const OG = {
  "avtoshkola-v-barselone": city("Барселоне", "Barcelona"),
  "avtoshkola-v-madride": city("Мадриде", "Madrid"),
  "avtoshkola-v-valensii": city("Валенсии", "Valencia"),
  "avtoshkola-v-alikante": city("Аликанте", "Alicante"),
  "avtoshkola-v-malage": city("Малаге", "Málaga"),
  "kurs-teorii-dgt-na-russkom": headline("Онлайн-курс", `${tile(book)} теории DGT на русском`) + tags(`${COURSE.lessons} уроков с преподавателем`, `Группа до ${COURSE.group} человек`),
  "sdacha-dgt-por-libre": headline("Экзамен DGT", `${tile(car("#1e3a8a", 2.4))} без автошколы`) + tags("Запись самому, por libre", "Теория на русском"),
  "prava-v-ispanii-bez-obmena": headline("Обмена прав нет?", `Сдайте ${lic} в Испании`) + tags(lessons, "На русском"),
  "samostoyatelnyy-kurs-dgt": phone + headline("Теория DGT", `${tile(book)} в телефоне`) + tags("На русском", "В своём темпе"),
  "probnyj-urok-dgt": `<img class="tablet" style="top:150px" src="${scene}">` + headline("Кто проедет", "первым?") + tags("Пробный урок DGT", "3 вопроса"),
  kurs: `<div class="text"><div class="l">В Испании <span class="tile">${car("#1e3a8a", 2.4)}</span> свои правила.</div><div class="l y">Разберём их <span class="lic">${licence}</span> на русском.</div></div>
${tags(`Курс теории DGT: ${COURSE.lessons} уроков`, `С преподавателем, до ${COURSE.group} человек`)}`,
  uchebnik: `<img class="tablet" src="${razdel}">${phone}<div class="text"><div class="l">Вся теория DGT</div><div class="l y"><span class="tile">${book}</span> в учебнике</div></div>
${tags("На русском", `${bookPrice} € навсегда`)}`,
};

const ogHtml = (body) => `<!doctype html><meta charset="utf-8"><style>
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
.tablet{position:absolute;left:756px;top:60px;width:380px;border:14px solid #0f172a;border-radius:40px;transform:rotate(-3deg);box-shadow:0 30px 70px rgba(15,23,42,.45)}
.phone{position:absolute;left:930px;top:150px;width:232px;height:460px;background:#fff;color:#0f172a;border:9px solid #0f172a;border-radius:36px;overflow:hidden;box-shadow:0 26px 60px rgba(15,23,42,.5)}
.phone img{display:block;width:100%}.phone p{margin:0 14px}
.phone .ql{margin:16px 14px 10px;font-size:13px;font-weight:700;color:#2563eb}.phone .qe{margin-top:12px;font-size:15.5px;line-height:1.22;font-weight:800;letter-spacing:-.015em}
.phone .qr{margin-top:6px;font-size:12.5px;line-height:1.3;color:#64748b}.phone .qa{margin-top:8px;padding:9px 12px;border-radius:10px;background:#f1f5f9;font-size:14px;font-weight:600}.phone .qr+.qa{margin-top:12px}
.sign{position:absolute;right:64px;bottom:150px;padding:16px 34px 18px;border:9px solid #dc2626;border-radius:16px;background:#fff;color:#0f172a;font-size:52px;font-weight:800;letter-spacing:-.02em;box-shadow:0 18px 40px rgba(15,23,42,.35)}
.sign:after{content:"";position:absolute;left:calc(50% - 7px);top:calc(100% + 9px);width:14px;height:86px;background:#cbd5e1}
.road{position:absolute;left:0;right:0;bottom:64px;border-top:6px dashed rgba(255,255,255,.4)}
.me{position:absolute;left:64px;bottom:30px;width:84px;height:74px;border-radius:22px;background:#fbbf24;display:grid;place-items:center;box-shadow:0 10px 24px rgba(15,23,42,.3)}.me svg{width:54px}
</style><div class="brand"><img src="${logo}">sdadim.eu</div>
<div class="road"></div>${body}<div class="me">${car("#1e3a8a", 2.4)}</div>`;

mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ headless: "new", channel: "chrome" });
const page = await browser.newPage();

await page.setViewport({ width: 1200, height: 630 });
for (const [name, body] of Object.entries(OG)) {
  await page.setContent(ogHtml(body), { waitUntil: "load" });
  if (await page.evaluate(() => [...document.images].some((i) => !i.naturalWidth))) throw new Error(`og-${name}: картинка не загрузилась`);
  const over = await page.evaluate(() => {
    const box = (sel) => [...document.querySelectorAll(sel)].map((e) => e.getBoundingClientRect());
    const things = box(".tablet,.phone,.sign");
    return box(".text,.tag").some((t) => t.right > 1160 || things.some((o) => t.right > o.left && t.bottom > o.top && t.top < o.bottom));
  });
  await page.screenshot({ path: join(ROOT, `public/assets/og-${name}.jpg`), type: "jpeg", quality: 90 });
  console.log(over ? "⚠️ не помещается" : "✓", `og-${name}.jpg`);
}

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
