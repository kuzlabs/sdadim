/** Тарифы курса. Цены по умолчанию; актуальные подмешиваются из Supabase (getPlans).
 *  Число и длительность занятий, срок доступа — src/lib/course.ts. */
import { accessText, lessonHoursText, lessonsText } from "@/lib/course";

const LIVE = `${lessonsText("эфир")} ${lessonHoursText()}`;

export interface Plan {
  id: string;
  badge?: string;
  name: string;
  subtitle: string;
  oldPrice: number;
  price: number;
  /** Доступ к Skilyapp и записям: месяцев после курса или «до сдачи» */
  access: number | "exam";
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
    access: 2,
    highlight: false,
    accentColor: "zinc",
    cta: "Занять место",
    botParam: "buy_basic",
    features: [
      { text: LIVE, included: true },
      { text: `Платформа Skilyapp и записи занятий: ${accessText(2)}`, included: true },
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
    access: 4,
    highlight: true,
    accentColor: "blue",
    cta: "Занять место",
    botParam: "buy_pro",
    features: [
      { text: LIVE, included: true },
      { text: `Платформа Skilyapp и записи занятий: ${accessText(4)}`, included: true },
      { text: "Закрытый чат с кураторами и преподавателем", included: true },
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
    access: "exam",
    highlight: false,
    accentColor: "violet",
    cta: "Занять место VIP",
    botParam: "buy_vip",
    features: [
      { text: LIVE, included: true },
      { text: `Платформа Skilyapp и записи занятий: ${accessText("exam")}`, included: true },
      { text: "VIP-чат: личная поддержка 24/7", included: true },
      { text: "Испанский для водителей (курс в приложении)", included: true },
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
    subtitle: "Учитесь вдвоём — с близким человеком, в удобное вам обоим время",
    price: 549,
    botParam: "buy_mini",
    dark: false,
    addons: ["documents", "extra_session"],
    features: [
      `${lessonsText("занятие")} ${lessonHoursText()}`,
      "Только вы двое и преподаватель",
      "Расписание под вас двоих",
      `Платформа Skilyapp и записи: ${accessText(4)}`,
      "Испанский для водителей (курс в приложении)",
      "Пошаговые инструкции по сбору документов",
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
      `${lessonsText("занятие")} ${lessonHoursText()} — в вашем темпе`,
      "Только вы и преподаватель, гибкое расписание",
      `Платформа Skilyapp и записи: ${accessText("exam")}`,
      "Испанский для водителей (курс в приложении)",
      "Индивидуальный разбор ваших документов",
      "Полное ведение и запись на экзамен",
      "Личный куратор 24/7",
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
