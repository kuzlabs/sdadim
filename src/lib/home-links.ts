import { reachGoal } from "@/lib/metrika";

/** Ссылки в Telegram-бот. Без React: используются и в островах, и в обычных <script>. */
export const BOT_URL = "https://t.me/skilyapp_bot";

/** Событие на window: калькулятор пройден, detail — код ответов */
export const QUIZ_EVENT = "sdadim:quiz";

/** Прошёл калькулятор — ответы уходят в бот с любой кнопкой */
export const botLink = (param: string, code: string | null) => `${BOT_URL}?start=${code ? `${param}_${code}` : param}`;

/** «Задать вопрос» — чат с куратором без анкеты и оплаты. Код квиза сюда не дописывать: бот знает только `support` */
export const ASK_LINK = `${BOT_URL}?start=support`;

/** Калькулятор пройден: код ответов — во все ссылки в бот на странице (слушатель — index.astro) */
export function setQuizCode(code: string) {
  reachGoal("quiz_done");
  window.dispatchEvent(new CustomEvent(QUIZ_EVENT, { detail: code }));
}
