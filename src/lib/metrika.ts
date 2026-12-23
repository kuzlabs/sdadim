/** Цели Яндекс.Метрики. Идентификаторы заведены в счётчике как «JavaScript-событие»; ym() копит вызовы до загрузки tag.js. */
const COUNTER = 108379913;

export type Goal = "bot_buy" | "bot_ask" | "bot_open" | "quiz_done";

export const reachGoal = (goal: Goal, params?: Record<string, string>) =>
  (window as Window & { ym?: (...args: unknown[]) => void }).ym?.(COUNTER, "reachGoal", goal, params);

/** Любой клик в бот на любой странице: запись на тариф, вопрос куратору или просто открыть */
export function trackBotClicks() {
  document.addEventListener("click", (e) => {
    const a = (e.target as Element).closest?.<HTMLAnchorElement>('a[href*="t.me/skilyapp_bot"]');
    if (!a) return;
    const start = new URL(a.href).searchParams.get("start") ?? "";
    reachGoal(start.startsWith("buy_") ? "bot_buy" : start === "support" ? "bot_ask" : "bot_open", { start, page: location.pathname });
  });
}
