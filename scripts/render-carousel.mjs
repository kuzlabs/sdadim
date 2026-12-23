#!/usr/bin/env node
/**
 * Карусель для закрепа в Instagram «Полный интенсивный курс теории DGT»: слайды 1080×1350 → marketing/instagram/intensiv/.
 * Стиль — фирменный баннер (render-posters.mjs). Внизу одна дорога на все слайды: машинка едет от первого к последнему.
 * Числа и цена — из src/lib/plans.ts; ход урока и программа — сокращение src/data/home/content.ts, менять вместе.
 * Другая дата старта:  node scripts/render-carousel.mjs "9 февраля"
 */
import puppeteer from "puppeteer";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COURSE, getPlans } from "../src/lib/plans.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "marketing/instagram/intensiv");
const START = process.argv[2] || "12 января";
const logo = `data:image/svg+xml;base64,${readFileSync(join(ROOT, "public/logo.svg")).toString("base64")}`;

const minPrice = Math.min(...getPlans().map((p) => p.price));

const car = (color, width) => `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>`;
const tile = `<span class="tile">${car("#1e3a8a", 2.4)}</span>`;

const FLOW = [
  [10, "Повтор", "ваши вопросы и ошибки домашки"],
  [75, "Новая тема", "правило, испанские слова, картинки и сразу вопросы DGT"],
  [30, "Тест вместе", "30 вопросов на время, как на экзамене"],
  [5, "Домашнее задание", "что сделать к следующему занятию"],
];
const PROGRAM = [
  "Кто и где на дороге", "Дороги и скорости", "Полосы, дистанции, приоритет", "Регулировщик, светофоры, разметка", "Манёвры, обгон, стоянка",
  "Освещение", "Перевозка, права, документы", "Аварии и водитель", "Погода и машина", "Первая помощь и тактика экзамена",
];
const person = `<svg viewBox="0 0 24 24"><circle cx="12" cy="7.5" r="4.5"/><path d="M3 22a9 8 0 0 1 18 0z"/></svg>`;
const list = (items) => `<ul class="list">${items.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ul>`;

const SLIDES = [
  { dark: true, body: `<div class="big">Полный курс<br>теории DGT</div><div class="big y">${tile}на русском</div><p class="sub">Интенсивный курс: живые занятия, домашние задания и небольшая группа</p><div class="tags"><span class="tag">Старт ${START}</span><span class="tag">Группа до ${COURSE.group} человек</span></div>` },
  { body: `<h1>Что вас ждёт</h1><div class="facts"><div class="hot"><b>${COURSE.lessons}</b>живых занятий<br>по 2 часа</div><div><b>2 раза</b>в неделю, вечером, онлайн</div><div><b>${COURSE.weeks} недель</b>и вся теория пройдена</div><div><b>Домашка</b>после каждого занятия</div><div><b>до ${COURSE.group}</b>человек в группе</div></div>` },
  { dark: true, body: `<h1>Объясняем на русском, готовим к экзамену на испанском</h1><div class="q"><p class="es">¿Se puede trasladar a enfermos en un <mark>turismo</mark>?</p><p class="ru">Turismo — это не туризм, а легковой автомобиль.</p></div><p class="sub">Разбираем и правило, и слова, на которых путаются.</p>` },
  { body: `<h1>Как идёт занятие</h1><div class="flow">${FLOW.map(([m, t, d]) => `<div class="${m === 30 ? "hot" : ""}" style="flex:${Math.max(m, 30)}"><b>${m}<small> мин</small></b><p><strong>${t}</strong><span>${d}</span></p></div>`).join("")}</div>` },
  { dark: true, body: `<h1>Домашка после каждого занятия</h1>${list([["45–60 минут в Skilyapp", "вопросы DGT по пройденной теме"], ["Объяснение к каждому вопросу", "сразу видно, почему ответ такой"], ["Ошибки разбираем вместе", "с них начинается следующее занятие"]])}` },
  { body: `<h1>Небольшая группа</h1><div class="people">${person.repeat(COURSE.group)}</div><div class="upto">до ${COURSE.group} человек</div><p class="sub">Можно спросить прямо на занятии и получить ответ. Между занятиями — чат группы.</p>` },
  { dark: true, body: `<h1>Вся теория: ${COURSE.lessons} занятий</h1><ol class="prog">${PROGRAM.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol>` },
  { body: `<h1>Всё это входит в курс</h1><ul class="checks">${[`${COURSE.lessons} живых занятий по 2 часа`, "Домашние задания и тесты", "Записи всех занятий", "Учебник теории DGT в подарок", "Вопросы DGT в Skilyapp", "Чат группы"].map((t) => `<li>${t}</li>`).join("")}</ul><div class="price"><b>от ${minPrice} €</b><span>за весь курс</span></div>` },
  { dark: true, body: `<div class="big">Старт<br>${START}</div><p class="sub">Расскажем про курс, ответим на вопросы и честно скажем, подойдёт ли он вам.</p><div class="cta">Напишите в директ «ИНТЕНСИВ»</div>` },
];

const html = ({ dark, body }, i) => {
  const last = i === SLIDES.length - 1;
  const x = 80 + (i / (SLIDES.length - 1)) * 790;
  return `<!doctype html><meta charset="utf-8"><style>
*{margin:0;padding:0;box-sizing:border-box}
body{--ink:#0f172a;--mute:#475569;--card:#fff;--line:#cbd5e1;width:1080px;height:1350px;position:relative;overflow:hidden;color:var(--ink);background:#eff6ff;
  font-family:-apple-system,"SF Pro Display","Helvetica Neue",Arial,sans-serif}
body.dark{--ink:#fff;--mute:#dbeafe;--card:rgba(255,255,255,.13);--line:rgba(255,255,255,.45);
  background:radial-gradient(1000px 800px at 10% 0%,#3b82f6 0%,transparent 62%),linear-gradient(150deg,#2563eb 0%,#1d4ed8 55%,#1e3a8a 100%)}
.brand{position:absolute;left:80px;top:72px;display:flex;align-items:center;gap:18px;font-size:40px;font-weight:800;letter-spacing:-.03em}
.brand img{width:62px;border-radius:18px;outline:4px solid #fff}
.main{position:absolute;left:80px;right:80px;top:180px;bottom:210px;display:flex;flex-direction:column;justify-content:center;gap:44px}
h1{font-size:82px;line-height:1.04;font-weight:900;letter-spacing:-.04em;text-wrap:balance}
.big{font-size:140px;line-height:1.02;font-weight:900;letter-spacing:-.045em;white-space:nowrap}
.y{color:#fde68a;display:flex;align-items:center;gap:30px;margin-top:-20px}
.tile{flex:none;width:136px;height:126px;border-radius:36px;background:#fbbf24;display:grid;place-items:center;transform:rotate(-6deg);box-shadow:0 16px 40px rgba(15,23,42,.3)}
.tile svg{width:86px}
.sub{font-size:42px;line-height:1.32;font-weight:600;color:var(--mute);text-wrap:pretty}
.tags{display:flex;gap:26px}.tag{padding:20px 30px;border-radius:24px;background:#fff;color:#0f172a;font-size:36px;font-weight:800;letter-spacing:-.02em;white-space:nowrap;transform:rotate(-2deg);box-shadow:0 18px 40px rgba(15,23,42,.28)}
.tag:last-child{background:#fde68a;color:#1e3a8a;transform:rotate(2deg)}
.q{background:#fff;color:#0f172a;border-radius:44px;padding:56px;box-shadow:0 24px 60px rgba(30,58,138,.14)}
.es{font-size:62px;line-height:1.2;font-weight:800;letter-spacing:-.025em}mark{background:#fde68a;color:#1e3a8a;border-radius:14px;padding:0 14px}
.ru{margin-top:32px;font-size:42px;line-height:1.3;font-weight:600;color:#1d4ed8}
.facts{display:grid;grid-template-columns:1fr 1fr;gap:22px}.facts div{background:#fff;border-radius:36px;padding:38px 36px;font-size:37px;line-height:1.22;font-weight:600;color:#475569;box-shadow:0 10px 30px rgba(30,58,138,.09)}
.facts b{display:block;margin-bottom:14px;font-size:68px;line-height:1;font-weight:900;letter-spacing:-.04em;color:#2563eb;white-space:nowrap}
.facts .hot{grid-column:1/-1;background:#2563eb;color:#fff;display:flex;align-items:center;gap:36px;font-size:52px;font-weight:800;letter-spacing:-.025em;padding:30px 44px}.facts .hot b{margin:0;font-size:190px;line-height:.9;color:#fde68a}
.people{display:grid;grid-template-columns:repeat(4,1fr);gap:26px}.people svg{width:100%;background:#fff;border-radius:44px;padding:34px 34px 0;fill:#2563eb;box-shadow:0 10px 30px rgba(30,58,138,.09)}.people svg:nth-child(3n+1){background:#fde68a;fill:#1e3a8a}
.upto{font-size:120px;line-height:1;font-weight:900;letter-spacing:-.045em;color:#2563eb;white-space:nowrap}
.checks{list-style:none;display:flex;flex-direction:column;gap:30px}.checks li{display:flex;align-items:center;gap:28px;font-size:45px;font-weight:700;letter-spacing:-.02em}
.checks li::before{content:"✓";flex:none;width:62px;height:62px;border-radius:20px;background:#2563eb;color:#fff;display:grid;place-items:center;font-size:38px;font-weight:900}
.flow{display:flex;flex-direction:column;gap:14px;height:800px}
.flow div{display:grid;grid-template-columns:210px 1fr;align-items:center;background:#fff;border-radius:26px;padding:0 36px;min-height:0;box-shadow:0 8px 24px rgba(30,58,138,.08)}
.flow b{font-size:58px;font-weight:900;letter-spacing:-.03em;color:#2563eb}.flow small{font-size:30px;font-weight:700;letter-spacing:0}
.flow strong{font-size:40px;font-weight:800;letter-spacing:-.02em}.flow span{display:block;font-size:32px;font-weight:500;color:#475569}
.flow .hot{background:#fde68a}.flow .hot b,.flow .hot span{color:#1e3a8a}
.prog{list-style:none;display:flex;flex-direction:column;gap:20px}.prog li{display:flex;align-items:center;gap:30px;font-size:44px;font-weight:700;letter-spacing:-.02em}
.prog b{flex:none;width:62px;height:62px;border-radius:20px;background:#fde68a;color:#1e3a8a;display:grid;place-items:center;font-size:34px;font-weight:900;letter-spacing:0}
.list{list-style:none;display:flex;flex-direction:column;gap:22px}.list li{background:var(--card);border-radius:32px;padding:32px 40px}
.list b{display:block;font-size:46px;font-weight:800;letter-spacing:-.025em}.list span{display:block;margin-top:6px;font-size:36px;font-weight:500;color:var(--mute)}
.price{display:flex;align-items:center;gap:36px}.price b{font-size:92px;font-weight:900;letter-spacing:-.04em;color:#2563eb;white-space:nowrap}.price span{font-size:38px;line-height:1.25;font-weight:600;color:var(--mute)}
.cta{align-self:flex-start;background:#fde68a;color:#1e3a8a;border-radius:32px;padding:34px 44px;font-size:52px;font-weight:900;letter-spacing:-.03em;white-space:nowrap;transform:rotate(-1.5deg);box-shadow:0 18px 40px rgba(15,23,42,.28)}
.road{position:absolute;left:0;right:0;bottom:92px;border-top:8px dashed var(--line)}
.me{position:absolute;bottom:70px;left:${x}px;width:130px;height:112px;border-radius:34px;background:#fbbf24;display:grid;place-items:center;box-shadow:0 12px 30px rgba(15,23,42,.25)}.me svg{width:80px}
</style><body class="${dark ? "dark" : ""}"><div class="brand"><img src="${logo}">sdadim.eu</div><div class="main">${body}</div>
<div class="road" style="${i === 0 ? "left:80px" : ""}${last ? "right:80px" : ""}"></div><div class="me">${car("#1e3a8a", 2.4)}</div>`;
};

mkdirSync(OUT, { recursive: true });
const browser = await puppeteer.launch({ headless: "new", channel: "chrome" });
const page = await browser.newPage();
await page.setViewport({ width: 1080, height: 1350 });
for (const [i, slide] of SLIDES.entries()) {
  await page.setContent(html(slide, i), { waitUntil: "load" });
  const over = await page.evaluate(() => {
    const box = document.querySelector(".main").getBoundingClientRect();
    return [...document.querySelectorAll(".main *")].some((e) => { const r = e.getBoundingClientRect(); return r.right > 1010 || r.top < box.top - 4 || r.bottom > box.bottom + 4; });
  });
  const name = `${String(i + 1).padStart(2, "0")}.png`;
  await page.screenshot({ path: join(OUT, name) });
  console.log(over ? "⚠️ не помещается" : "✓", name);
}
await browser.close();
