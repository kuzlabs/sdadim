#!/usr/bin/env node
/**
 * Карусель для закрепа в Instagram «Как проходит интенсив»: 8 слайдов 1080×1350 → marketing/instagram/intensiv/.
 * Стиль — фирменный баннер (render-posters.mjs). Внизу одна дорога на все слайды: машинка едет от старта к экзамену.
 * Формат и цена — из src/lib/plans.ts; шаги урока и программа — сокращение src/data/home/content.ts, менять вместе.
 * Другая дата старта (вторник):  node scripts/render-carousel.mjs 2027-02-09
 */
import puppeteer from "puppeteer";
import { mkdirSync, readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { COURSE, getPlans } from "../src/lib/plans.ts";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "marketing/instagram/intensiv");
const START = new Date(`${process.argv[2] || "2027-01-12"}T12:00:00Z`);
const logo = `data:image/svg+xml;base64,${readFileSync(join(ROOT, "public/logo.svg")).toString("base64")}`;

const fmt = (d, o) => new Intl.DateTimeFormat("ru-RU", { timeZone: "UTC", ...o }).format(d);
const startText = fmt(START, { day: "numeric", month: "long" });
/** Уроки: вторник, четверг, вторник… */
const lessons = Array.from({ length: COURSE.lessons }, (_, i) => new Date(+START + (Math.floor(i / 2) * 7 + (i % 2) * 2) * 864e5));
const minPrice = Math.min(...getPlans().map((p) => p.price));

const car = (color, width) => `<svg viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"><path d="m21 8-2 2-1.5-3.7A2 2 0 0 0 15.646 5H8.4a2 2 0 0 0-1.903 1.257L5 10 3 8"/><path d="M7 14h.01"/><path d="M17 14h.01"/><rect width="18" height="8" x="3" y="10" rx="2"/><path d="M5 18v2"/><path d="M19 18v2"/></svg>`;
const tile = `<span class="tile">${car("#1e3a8a", 2.4)}</span>`;

const FLOW = [
  [8, "Повтор", "разбираем ошибки домашки"],
  [42, "Новая тема", "правило, слова, вопросы DGT"],
  [10, "Перерыв", ""],
  [30, "Продолжение", "оставшиеся блоки темы"],
  [25, "Тест на 30 вопросов", "на время, как на экзамене"],
  [5, "Итог", "шпаргалка и задание"],
];
const PROGRAM = [
  "Кто и где на дороге", "Дороги и скорости", "Полосы, дистанции, приоритет", "Регулировщик, светофоры, разметка", "Манёвры, обгон, стоянка",
  "Освещение", "Перевозка, права, документы", "Аварии и водитель", "Погода и машина", "Первая помощь и тактика экзамена",
];
const list = (items) => `<ul class="list">${items.map(([t, d]) => `<li><b>${t}</b><span>${d}</span></li>`).join("")}</ul>`;

const SLIDES = [
  { dark: true, body: `<div class="big">Теория DGT:<br>как проходит</div><div class="big y">${tile}интенсив</div><p class="sub">${COURSE.lessons} живых уроков на русском за ${COURSE.weeks} недель. Листайте: расписание, урок по минутам и программа.</p><div class="tags"><span class="tag">Старт ${startText}</span><span class="tag">Группа до ${COURSE.group} человек</span></div>` },
  { body: `<h1>Экзамен на испанском, объясняем на русском</h1><div class="q"><p class="es">¿Se puede trasladar a enfermos en un <mark>turismo</mark>?</p><p class="ru">Turismo — это не туризм, а легковой автомобиль.</p></div><p class="sub">На каждом уроке: правило, испанские слова из него и вопросы DGT, где на них ловят.</p>` },
  { dark: true, body: `<h1>Два вечера в неделю</h1><div class="cal"><i></i><em>Вторник</em><em>Четверг</em>${Array.from({ length: lessons.length / 2 }, (_, w) => `<i>${w + 1}</i>${[0, 1].map((k) => { const n = w * 2 + k; return `<div class="${n === 0 ? "first" : ""}"><b>${fmt(lessons[n], { day: "numeric" })}</b> ${fmt(lessons[n], { day: "numeric", month: "long" }).split(" ")[1]}</div>`; }).join("")}`).join("")}</div><p class="sub">${COURSE.time} по Мадриду, онлайн в Zoom</p>` },
  { body: `<h1>Один урок — два часа</h1><div class="flow">${FLOW.map(([m, t, d]) => `<div class="${d ? "" : "rest"}${m === 25 ? " hot" : ""}" style="flex:${Math.max(m, 24)}"><b>${m}<small> мин</small></b><p><strong>${t}</strong>${d ? `<span>${d}</span>` : ""}</p></div>`).join("")}</div>` },
  { dark: true, body: `<h1>10 уроков — 10 тем</h1><ol class="prog">${PROGRAM.map((t, i) => `<li><b>${i + 1}</b>${t}</li>`).join("")}</ol>` },
  { body: `<h1>Между уроками вы не одни</h1>${list([["Запись урока", "пропустили — посмотрите в удобное время"], ["Домашка в Skilyapp", "45–60 минут, вопросы DGT с объяснениями"], ["Учебник теории DGT", "в подарок ученикам группы"], ["Чат группы", "спросить можно в любой момент"]])}` },
  { dark: true, body: `<h1>Когда пора на экзамен</h1>${list([["Все уроки и домашки сделаны", "пропущенное — по записи"], ["Тест после урока — до 3 ошибок", "столько же допускает DGT"], ["5 пробных подряд — до 2 ошибок", "запас на волнение"], ["Преподаватель сказал «готов»", "если рано, так и скажем"]])}` },
  { dark: true, body: `<div class="big">Старт<br>${startText}</div><div class="price"><b>от ${minPrice} €</b><span>весь курс: ${COURSE.lessons} уроков, тесты, учебник</span></div><p class="sub">Хотите заниматься вдвоём или индивидуально — подберём своё расписание.</p><div class="cta">Напишите в директ «ИНТЕНСИВ»</div>` },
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
.q{background:#fff;border-radius:44px;padding:56px;box-shadow:0 24px 60px rgba(30,58,138,.14)}
.es{font-size:62px;line-height:1.2;font-weight:800;letter-spacing:-.025em}mark{background:#fde68a;color:#1e3a8a;border-radius:14px;padding:0 14px}
.ru{margin-top:32px;font-size:42px;line-height:1.3;font-weight:600;color:#1d4ed8}
.cal{display:grid;grid-template-columns:64px 1fr 1fr;gap:18px;align-items:center}
.cal em{font-style:normal;font-size:36px;font-weight:700;color:#fde68a;padding-left:32px}.cal i{font-style:normal;font-size:36px;font-weight:700;color:var(--mute)}
.cal div{background:var(--card);border-radius:28px;padding:20px 32px;font-size:40px;font-weight:600}.cal div b{font-size:54px;font-weight:900;letter-spacing:-.03em}
.cal .first{background:#fde68a;color:#1e3a8a}
.flow{display:flex;flex-direction:column;gap:14px;height:800px}
.flow div{display:grid;grid-template-columns:210px 1fr;align-items:center;background:#fff;border-radius:26px;padding:0 36px;min-height:0;box-shadow:0 8px 24px rgba(30,58,138,.08)}
.flow b{font-size:58px;font-weight:900;letter-spacing:-.03em;color:#2563eb}.flow small{font-size:30px;font-weight:700;letter-spacing:0}
.flow strong{font-size:40px;font-weight:800;letter-spacing:-.02em}.flow span{display:block;font-size:32px;font-weight:500;color:#475569}
.flow .rest{background:transparent;box-shadow:none;outline:3px dashed #93c5fd;outline-offset:-3px}.flow .hot{background:#fde68a}.flow .hot b,.flow .hot span{color:#1e3a8a}
.prog{list-style:none;display:flex;flex-direction:column;gap:20px}.prog li{display:flex;align-items:center;gap:30px;font-size:44px;font-weight:700;letter-spacing:-.02em}
.prog b{flex:none;width:62px;height:62px;border-radius:20px;background:#fde68a;color:#1e3a8a;display:grid;place-items:center;font-size:34px;font-weight:900;letter-spacing:0}
.list{list-style:none;display:flex;flex-direction:column;gap:22px}.list li{background:var(--card);border-radius:32px;padding:32px 40px}
.list b{display:block;font-size:46px;font-weight:800;letter-spacing:-.025em}.list span{display:block;margin-top:6px;font-size:36px;font-weight:500;color:var(--mute)}
.price{display:flex;align-items:center;gap:36px}.price b{font-size:92px;font-weight:900;letter-spacing:-.04em;color:#fde68a;white-space:nowrap}.price span{font-size:38px;line-height:1.25;font-weight:600;color:var(--mute)}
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
