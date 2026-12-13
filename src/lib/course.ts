/**
 * Формат живого курса — одно место на весь сайт: тарифы, главная, SEO, оферта.
 * Поменялось число занятий — правим LIVE_LESSONS, остальное пересчитается при сборке.
 * Цены тарифов — src/lib/plans.ts (+ course_plans в Supabase), темы — src/data/course-temas.ts.
 */

/** Живых занятий в курсе (дек. 2026: план презентаций ещё не закончен, ориентир 15–16) */
export const LIVE_LESSONS = 16;
/** Длительность одного занятия, часов */
export const LESSON_HOURS = 2;
/** Занятий в неделю у группы */
export const LESSONS_PER_WEEK = 2;
/** Сколько длится групповой курс, месяцев */
export const COURSE_MONTHS = Math.round(LIVE_LESSONS / LESSONS_PER_WEEK / 4);

export const plural = (n: number, one: string, few: string, many: string) => {
  const m10 = n % 10,
    m100 = n % 100;
  return m10 === 1 && m100 !== 11 ? one : m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14) ? few : many;
};

/** «16 живых уроков», «16 занятий» */
export const lessonsText = (word: "урок" | "занятие" | "эфир" = "урок", live = true) => {
  const forms = { урок: ["урок", "урока", "уроков"], занятие: ["занятие", "занятия", "занятий"], эфир: ["эфир", "эфира", "эфиров"] }[word];
  const adj = live ? (word === "занятие" ? plural(LIVE_LESSONS, "живое ", "живых ", "живых ") : plural(LIVE_LESSONS, "живой ", "живых ", "живых ")) : "";
  return `${LIVE_LESSONS} ${adj}${plural(LIVE_LESSONS, forms[0], forms[1], forms[2])}`;
};

/** «2 месяца» */
export const courseMonthsText = () => `${COURSE_MONTHS} ${plural(COURSE_MONTHS, "месяц", "месяца", "месяцев")}`;

/** «по 2 часа» */
export const lessonHoursText = () => `по ${LESSON_HOURS} ${plural(LESSON_HOURS, "час", "часа", "часов")}`;

/** Доступ к платформе Skilyapp и записям: «весь курс + 2 мес» (одно правило для всех тарифов) */
export const accessText = (afterMonths: number | "exam") =>
  afterMonths === "exam" ? "до сдачи экзамена (до 12 мес)" : `весь курс + ${afterMonths} мес после него`;
