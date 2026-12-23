/**
 * Лендинг учебника теории DGT (/uchebnik-dgt). Сам учебник, покупка и доступ живут в Skilyapp (/kniga):
 * второй кассы на sdadim нет, кнопки ведут в магазин Skilyapp.
 *
 * Оглавление — живое: RPC get_book_toc (тот же, что у читалки Skilyapp; открыт anon) при сборке.
 * Без сети — снимок src/data/uchebnik-toc.json. Новый раздел в базе → появится на лендинге со следующей сборкой.
 */
import snapshot from "@/data/uchebnik-toc.json";
import { BOOK_CHECKOUT } from "@/lib/book-checkout";
import { skilyUrl } from "@/lib/skily";

export interface TocSection {
  tema: number;
  code: string;
  slug: string;
  title: string;
  es: string;
  chapter_title: string;
  chapter_es: string;
  minutes: number;
  is_free: boolean;
}

export interface Topic {
  n: number;
  title: string;
  es: string;
  sections: TocSection[];
  minutes: number;
}

/** Цена отдельной покупки — как в магазине Skilyapp (BOOK_PRICE_EUR в src/features/book/BookShopCard.tsx). */
export const BOOK_PRICE = 39;

const KNIGA = "https://skilyapp.com/kniga";
/** Сразу оплата учебника: гостю — вход и та же оплата, владельцу — сам учебник. */
export const buyUrl = (place: string) => skilyUrl("/kniga?buy=book", `uchebnik-${place}`);
export const sectionUrl = (s: TocSection, place: string) => skilyUrl(`/kniga/${s.tema}/${s.slug}`, `uchebnik-${place}`);
export const tocUrl = (place: string) => skilyUrl("/kniga", `uchebnik-${place}`);
export { KNIGA };

let cache: Promise<{ sections: TocSection[]; live: boolean }> | null = null;

/** Один запрос на сборку; никогда не падает — откатывается на снимок */
function loadToc() {
  return (cache ??= (async () => {
    const fallback = { sections: snapshot.sections as TocSection[], live: false };
    const url = import.meta.env.VITE_SUPABASE_URL as string | undefined;
    const key = import.meta.env.VITE_SUPABASE_ANON_KEY as string | undefined;
    if (!url || !key) return fallback;
    try {
      const res = await fetch(`${url}/rest/v1/rpc/get_book_toc`, {
        method: "POST",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ p_edition: "ru" }),
      });
      const sections = (await res.json())?.sections;
      return Array.isArray(sections) && sections.length >= 50 ? { sections, live: true } : fallback;
    } catch {
      return fallback;
    }
  })());
}

/** Темы по порядку — из оглавления учебника, названия глав тоже оттуда */
export async function getTopics(): Promise<Topic[]> {
  const { sections } = await loadToc();
  const nums = [...new Set(sections.map((s) => s.tema))].sort((a, b) => a - b);
  return nums.map((n) => {
    const own = sections.filter((s) => s.tema === n);
    return { n, title: own[0].chapter_title, es: own[0].chapter_es, sections: own, minutes: own.reduce((sum, s) => sum + s.minutes, 0) };
  });
}

/** Бесплатный вопрос DGT для образца раздела (из src/data/word-questions.json — только is_premium = false). */
export const SAMPLE_QUESTION_ID = "7f12fbfa-89a9-4bcd-b5a6-a238c2e2c4e2";

/**
 * Что внутри — для оффера, цены и SEO. Посчитано по исходникам учебника (skilyapp, book/ru) 23.12.2026:
 * 2450 разных вопросов банка DGT, 126 заданий (верно/неверно, выбор по картинке, порядок), новые правила (RD 518/2026) — в 24 разделах.
 */
export const BOOK_FACTS = { pages: "1000", questions: "2400+", exercises: "120+", rulesDate: "1 октября 2026" };

/** Бесплатный вопрос DGT в телефоне на первом экране; перевод и разбор — короче, чем в банке: экран маленький. */
export const HERO_QUESTION = {
  word: "interseccion",
  id: "de859345-0966-4cf1-94ed-45fc9e44696c",
  ru: "Перекрёсток без знаков. Кто проедет первым?",
  why: "Знаков нет — уступаем тому, кто справа. Справа от грузовика никого.",
};

export const UCHEBNIK_FAQ: { q: string; a: string }[] = [
  {
    q: "На какой срок покупается учебник?",
    a: "Навсегда. Платите один раз — все 10 тем ваши, а правки по изменениям правил приходят сами, без доплаты.",
  },
  {
    q: "Учебник на русском, а экзамен на испанском. Как это сочетается?",
    a: "Объяснения — на русском, а всё, что встретится на экзамене, — по-испански: определения, ключевые фразы и сами вопросы DGT. Испанский абзац идёт первым, перевод открывается кнопкой. Так вы привыкаете читать формулировки, а не зубрить ответы.",
  },
  {
    q: "Можно посмотреть до покупки?",
    a: "Да. Первый раздел каждой темы открыт полностью и бесплатно, а у остальных видно начало. Ссылки — в оглавлении выше.",
  },
  {
    q: "Чем учебник отличается от тестов и курса в Skilyapp?",
    a: "Тесты проверяют, курс ведёт короткими уроками. Учебник — это полный связный текст темы: правило, исключения, ловушки формулировок и все вопросы банка DGT по разделу с разбором. Его удобно читать подряд и возвращаться перед экзаменом.",
  },
  {
    q: "Можно вернуть деньги?",
    a: "Да, в течение 14 дней после покупки и по любой причине, даже если вы уже начали читать. Напишите на support@skilyapp.com.",
  },
  {
    q: "Правила в учебнике актуальные?",
    a: "Каждое утверждение сверяется с законом (BOE) и с банком вопросов DGT. Изменения правил вносим в учебник — у вас обновится сам, перекачивать ничего не нужно.",
  },
  {
    q: "Как купить и чем оплатить?",
    a: BOOK_CHECKOUT.enabled
      ? "Картой — прямо на этой странице, аккаунт заранее не нужен. Учебник откроется в Skilyapp, когда вы войдёте с почтой, указанной при оплате. Криптовалютой можно оплатить в магазине Skilyapp."
      : "Покупка — в Skilyapp, там же будет ваш учебник: нужен аккаунт (вход через Telegram, Google или почту). Оплатить можно картой или криптовалютой.",
  },
  {
    q: "Я учусь на онлайн-курсе «Сдадим». Мне нужно покупать?",
    a: "Нет. Учебник входит в любой наш онлайн-курс: и в группе, и индивидуально.",
  },
];
