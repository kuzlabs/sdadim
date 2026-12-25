/** Тарифы курса. Цены по умолчанию; актуальные подмешиваются из Supabase (getPlans). */

/** Уроков в курсе. Меняете число — допишите темы в PROGRAM (сборка проверит) и перерисуйте картинки: `npm run posters -- og` */
const LESSONS = 10;

/** Объём группового курса — единственное место; недели считаются из уроков (2 в неделю); дни и время — у каждого потока свои (lib/streams.ts); программа по урокам — PROGRAM в data/home/content.ts */
export const COURSE = { lessons: LESSONS, hours: 2, weeks: Math.ceil(LESSONS / 2), group: 8 };

const LIVE = `${COURSE.lessons} живых уроков по ${COURSE.hours} часа`;
const HOMEWORK = "Тест и домашнее задание после каждого урока";
export const BOOK_NAME = "Учебник теории DGT";
const BOOK = `${BOOK_NAME} (39 €) — в подарок и навсегда`;
const CHAT = "Закрытый чат в Telegram с преподавателем";
/** VIP и оба персональных формата */
const RECORD = "Зачёт стажа до переезда — 12 баллов вместо 8 сразу: запись в консульство, справка, документы для Tráfico";

/**
 * Срок Skilyapp Premium и записей уроков по тарифам, месяцев с первого урока. Единственное место на сайте:
 * отсюда тарифы, FAQ, лендинги и условия. Выдаёт доступ SkilyApp — сроки там должны совпадать.
 */
export const ACCESS_MONTHS = { theory: 3, pro: 6, vip: 12, mini_group: 12, individual: 12 };

export const accessTerm = (id: keyof typeof ACCESS_MONTHS) => {
  const n = ACCESS_MONTHS[id];
  return n === 12 ? "1 год" : `${n} ${n < 5 ? "месяца" : "месяцев"}`;
};
const access = (id: keyof typeof ACCESS_MONTHS) => `Полный доступ к Skilyapp Premium и записям уроков — ${accessTerm(id)}`;

export interface Plan {
  id: string;
  badge?: string;
  name: string;
  subtitle: string;
  oldPrice: number;
  price: number;
  features: { text: string; included: boolean }[];
  cta: string;
  botParam?: string;
  highlight: boolean;
  accentColor: string;
}

const BASE_PLANS: Plan[] = [
  {
    id: "theory",
    name: "Теория",
    subtitle: "Живой курс + платформа в подарок",
    oldPrice: 199,
    price: 199,
    highlight: false,
    accentColor: "zinc",
    cta: "Занять место",
    botParam: "buy_basic",
    features: [
      { text: `${LIVE}, 2 раза в неделю`, included: true },
      { text: HOMEWORK, included: true },
      { text: BOOK, included: true },
      { text: access("theory"), included: true },
      { text: CHAT, included: true },
      { text: "Пошаговые инструкции по сбору документов", included: false },
      { text: "Полное ведение и запись на экзамен (помощь)", included: false },
    ],
  },
  {
    id: "pro",
    badge: "Советуем",
    name: "С сопровождением",
    subtitle: "Курс + помощь с документами",
    oldPrice: 324,
    price: 259,
    highlight: true,
    accentColor: "blue",
    cta: "Занять место",
    botParam: "buy_pro",
    features: [
      { text: `${LIVE}, 2 раза в неделю`, included: true },
      { text: HOMEWORK, included: true },
      { text: BOOK, included: true },
      { text: access("pro"), included: true },
      { text: `${CHAT} и кураторами`, included: true },
      { text: "Испанский для водителей (курс в приложении)", included: true },
      { text: "Пошаговые инструкции по сбору документов", included: true },
      { text: "Полное ведение и запись на экзамен (помощь)", included: false },
    ],
  },
  {
    id: "vip",
    badge: "Под ключ",
    name: "VIP",
    subtitle: "Полное ведение до получения прав",
    oldPrice: 437,
    price: 349,
    highlight: false,
    accentColor: "violet",
    cta: "Занять место VIP",
    botParam: "buy_vip",
    features: [
      { text: `${LIVE}, 2 раза в неделю`, included: true },
      { text: HOMEWORK, included: true },
      { text: BOOK, included: true },
      { text: access("vip"), included: true },
      { text: CHAT, included: true },
      { text: "VIP-чат: личная поддержка", included: true },
      { text: "Испанский для водителей (курс в приложении)", included: true },
      { text: "Индивидуальный разбор ваших документов", included: true },
      { text: "Полное ведение и запись на экзамен (помощь)", included: true },
      { text: RECORD, included: true },
    ],
  },
];

/** Карточка тарифа: пункты, которых нет в тарифах дешевле. Полный список — в таблице COMPARE */
export const planExtras = (idx: number): string[] => {
  const cheaper = new Set(BASE_PLANS.slice(0, idx).flatMap((p) => p.features.filter((f) => f.included).map((f) => f.text)));
  return BASE_PLANS[idx].features.filter((f) => f.included && !cheaper.has(f.text)).map((f) => f.text);
};

/** Сравнение групповых тарифов построчно: true — есть, false — нет, строка — сколько или как. Порядок колонок — BASE_PLANS */
export const COMPARE: { label: string; cells: [Cell, Cell, Cell] }[] = [
  { label: LIVE, cells: [true, true, true] },
  { label: "Тест и домашка после урока", cells: [true, true, true] },
  { label: BOOK_NAME, cells: [true, true, true] },
  { label: "Чат с преподавателем", cells: [true, true, true] },
  { label: "Skilyapp Premium и записи уроков", cells: [accessTerm("theory"), accessTerm("pro"), accessTerm("vip")] },
  { label: "Испанский для водителей", cells: [false, true, true] },
  { label: "Документы", cells: [false, "Инструкции", "Разбираем ваши"] },
  { label: "Запись на экзамен DGT", cells: [false, "Инструкция", "Вместе с вами"] },
  { label: "Личная поддержка в VIP-чате", cells: [false, false, true] },
  { label: "Зачёт стажа: 12 баллов вместо 8", cells: [false, false, true] },
];
type Cell = boolean | string;

// Map DB plan id → index in BASE_PLANS
const DB_ID_MAP: Record<string, number> = { theory: 0, basic: 0, pro: 1, vip: 2 };

export interface DbPlanPrices {
  [planId: string]: { price_eur: number; original_price_eur: number | null; payment_link?: string | null };
}

// Merge DB prices into BASE_PLANS (DB wins if available)
export function getPlans(dbPrices?: DbPlanPrices): (Plan & { paymentLink?: string })[] {
  return BASE_PLANS.map((plan, idx) => {
    const dbKey = Object.keys(DB_ID_MAP).find((k) => DB_ID_MAP[k] === idx && dbPrices?.[k]);
    const dbPlan = dbKey && dbPrices?.[dbKey];
    if (dbPlan) {
      return {
        ...plan,
        price: dbPlan.price_eur,
        oldPrice: dbPlan.original_price_eur ?? plan.oldPrice,
        paymentLink: dbPlan.payment_link ?? undefined,
      };
    }
    return plan;
  });
}

/** Персональные форматы — вкладка «Индивидуально». Id и botParam не менять: на них завязаны бот и course_plans.
 *  Цены по умолчанию; актуальные — course_plans (mini_group = «Вдвоём», individual) и course_addons. */
export interface IndividualPlan {
  id: "mini_group" | "individual";
  badge: string;
  name: string;
  subtitle: string;
  price: number;
  features: string[];
  /** Какие опции из course_addons показывать в карточке */
  addons: string[];
  botParam: string;
  dark: boolean;
}

export const INDIVIDUAL_PLANS: IndividualPlan[] = [
  {
    id: "mini_group",
    badge: "Вдвоём",
    name: "С партнёром или другом",
    subtitle: "Только вы двое и преподаватель",
    price: 549,
    botParam: "buy_mini",
    dark: false,
    addons: ["documents", "extra_session"],
    features: [
      LIVE,
      "Расписание под вас двоих",
      HOMEWORK,
      BOOK,
      CHAT,
      access("mini_group"),
      "Испанский для водителей (курс в приложении)",
      "Пошаговые инструкции по сбору документов",
      RECORD,
    ],
  },
  {
    id: "individual",
    badge: "Индивидуально",
    name: "Только вы",
    subtitle: "Полное внимание преподавателя — ваш темп, ваши даты",
    price: 990,
    botParam: "buy_individual",
    dark: true,
    addons: ["extra_session"],
    features: [
      LIVE,
      "Гибкое расписание в вашем темпе",
      HOMEWORK,
      BOOK,
      CHAT,
      access("individual"),
      "Испанский для водителей (курс в приложении)",
      "Индивидуальный разбор ваших документов",
      "Полное ведение и запись на экзамен",
      RECORD,
      "Личный куратор",
    ],
  },
];

export interface Addon {
  addon_key: string;
  label: string;
  price_group: number;
  price_individual: number;
}

/** price_group — с человека в формате «Вдвоём», price_individual — индивидуально */
export const FALLBACK_ADDONS: Addon[] = [
  { addon_key: "documents", label: "Помощь с документами", price_group: 50, price_individual: 50 },
  { addon_key: "extra_session", label: "Дополнительное занятие, 2 ч", price_group: 45, price_individual: 90 },
];
