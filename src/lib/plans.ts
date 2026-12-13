/** Тарифы курса. Цены по умолчанию; актуальные подмешиваются из Supabase (getPlans). */

export interface Plan {
  id: string;
  badge?: string;
  name: string;
  subtitle: string;
  oldPrice: number;
  price: number;
  platformMonths: number;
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
    platformMonths: 3,
    highlight: false,
    accentColor: "zinc",
    cta: "Занять место",
    botParam: "buy_basic",
    features: [
      { text: "16 живых эфиров (2 мес × 2/нед × 2ч)", included: true },
      { text: "Платформа Skilyapp на 3 мес в подарок", included: true },
      { text: "Записи занятий (доступ 30 дней)", included: true },
      { text: "Общий Telegram-чат учеников", included: true },
      { text: "Пошаговые инструкции по сбору документов", included: false },
      { text: "Полное ведение и запись на экзамен (помощь)", included: false },
    ],
  },
  {
    id: "pro",
    badge: "Хит потока",
    name: "С сопровождением",
    subtitle: "Курс + помощь с документами",
    oldPrice: 324,
    price: 259,
    platformMonths: 6,
    highlight: true,
    accentColor: "blue",
    cta: "Занять место",
    botParam: "buy_pro",
    features: [
      { text: "16 живых эфиров (2 мес × 2/нед × 2ч)", included: true },
      { text: "Платформа Skilyapp на 6 мес", included: true },
      { text: "Записи занятий (сохраняются на 6 месяцев)", included: true },
      { text: "Закрытый чат с кураторами и преподавателем", included: true },
      { text: "Испанский для водителей (мини-курс)", included: true },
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
    platformMonths: 12,
    highlight: false,
    accentColor: "violet",
    cta: "Занять место VIP",
    botParam: "buy_vip",
    features: [
      { text: "16 живых эфиров (2 мес × 2/нед × 2ч)", included: true },
      { text: "Платформа Skilyapp на 12 мес (Unlimited)", included: true },
      { text: "Записи занятий (сохраняются на 12 месяцев)", included: true },
      { text: "VIP-чат: личная поддержка 24/7", included: true },
      { text: "Испанский для водителей (мини-курс)", included: true },
      { text: "Индивидуальный разбор твоих документов", included: true },
      { text: "Полное ведение и запись на экзамен (помощь)", included: true },
    ],
  },
];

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

/** Программа персональных форматов: 10 официальных тем DGT (skilyapp landing/src/data/temario/index.json).
 *  Число занятий — ориентир от Дмитрия (дек. 2026): программа презентаций ещё не закончена.
 *  Поменялось — правим только SESSIONS_APPROX, тексты карточек и блока программы подтянутся. */
export const SESSIONS_APPROX = 12;
export const SESSION_HOURS = 2;

export const COURSE_TEMAS: string[] = [
  "Определения и дороги",
  "Манёвры",
  "Знаки и сигналы",
  "Освещение",
  "Использование ТС",
  "Документация",
  "Аварии",
  "Действия при аварии",
  "Механика и обслуживание",
  "Техники вождения",
];

/** Персональные форматы — вкладка «Индивидуально» (как на лендинге skilyapp.com/course).
 *  Цены по умолчанию; актуальные — course_plans (mini_group, individual) и course_addons. */
export interface IndividualPlan {
  id: "mini_group" | "individual";
  badge: string;
  name: string;
  subtitle: string;
  price: number;
  features: string[];
  botParam: string;
  dark: boolean;
}

export const INDIVIDUAL_PLANS: IndividualPlan[] = [
  {
    id: "mini_group",
    badge: "Мини-группа",
    name: "2–3 человека",
    subtitle: "Как в группе, но с личным вниманием",
    price: 499,
    botParam: "buy_mini",
    dark: false,
    features: [`Около ${SESSIONS_APPROX} живых занятий по ${SESSION_HOURS} часа`, "Группа 2–3 человека", "Платформа Skilyapp на 3 мес", "Чат группы с куратором", "Записи занятий"],
  },
  {
    id: "individual",
    badge: "Индивидуально",
    name: "Только вы",
    subtitle: "Полное внимание преподавателя — ваш темп, ваши даты",
    price: 799,
    botParam: "buy_individual",
    dark: true,
    features: [`Около ${SESSIONS_APPROX} занятий по ${SESSION_HOURS} часа — в вашем темпе`, "Только вы и преподаватель", "Платформа Skilyapp на 6 мес", "Личный куратор 24/7", "Гибкое расписание — ваши даты", "Записи навсегда"],
  },
];

export interface Addon {
  addon_key: string;
  label: string;
  price_group: number;
  price_individual: number;
}

export const FALLBACK_ADDONS: Addon[] = [
  { addon_key: "spanish", label: "Испанский для водителей", price_group: 60, price_individual: 80 },
  { addon_key: "documents", label: "Помощь с документами", price_group: 50, price_individual: 50 },
  { addon_key: "extra_session", label: "Дополнительная сессия", price_group: 40, price_individual: 60 },
];
