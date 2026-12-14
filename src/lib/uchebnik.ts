/**
 * Лендинг учебника теории DGT (/uchebnik). Сам учебник, покупка и доступ живут в Skilyapp (/kniga):
 * второй кассы на sdadim нет, кнопки ведут в магазин Skilyapp.
 *
 * Оглавление — живое: RPC get_book_toc (тот же, что у читалки Skilyapp; открыт anon) при сборке.
 * Без сети — снимок src/data/uchebnik-toc.json. Новая тема в базе → появится на лендинге со следующей сборкой.
 */
import snapshot from "@/data/uchebnik-toc.json";
import { SKILY_PREMIUM_PLANS, skilyUrl } from "@/lib/skily";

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
  /** Готовые разделы; пусто — тема ещё в работе */
  sections: TocSection[];
  minutes: number;
}

/** Цена отдельной покупки — как в магазине Skilyapp (BOOK_PRICE_EUR в src/features/book/BookShopCard.tsx). */
export const BOOK_PRICE = 39;
/** Самый короткий Premium, в который входит учебник (has_book_access: премиум от 3 месяцев). */
export const BOOK_PREMIUM = SKILY_PREMIUM_PLANS.find((p) => p.id === "3m")!;

const KNIGA = "https://skilyapp.com/kniga";
/** Магазин Skilyapp поверх оглавления учебника: вкладка «Премиум» с карточкой «Учебник». */
export const buyUrl = (place: string) => skilyUrl("/kniga?modal=boost-shop&initialTab=premium", `uchebnik-${place}`);
export const sectionUrl = (s: TocSection, place: string) => skilyUrl(`/kniga/${s.tema}/${s.slug}`, `uchebnik-${place}`);
export const tocUrl = (place: string) => skilyUrl("/kniga", `uchebnik-${place}`);
export { KNIGA };

/** Все 10 тем экзамена DGT. Названия готовых тем приходят из базы, остальные — отсюда. */
const ALL_TOPICS: { n: number; title: string; es: string }[] = [
  { n: 1, title: "Определения и дороги", es: "Definiciones y uso de las vías" },
  { n: 2, title: "Манёвры, остановка и стоянка", es: "Maniobras, parada y estacionamiento" },
  { n: 3, title: "Сигналы, знаки и разметка", es: "Señales, señalización y marcas viales" },
  { n: 4, title: "Освещение и световые сигналы", es: "Alumbrado y señalización óptica" },
  { n: 5, title: "Использование транспортного средства", es: "El uso del vehículo" },
  { n: 6, title: "Документы и права", es: "Documentación" },
  { n: 7, title: "Аварии и факторы риска", es: "Los accidentes" },
  { n: 8, title: "Действия при аварии", es: "Comportamiento en caso de accidente" },
  { n: 9, title: "Механика и обслуживание", es: "Mecánica y mantenimiento del vehículo" },
  { n: 10, title: "Техники вождения", es: "Tipos y técnicas de conducción" },
];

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
      return Array.isArray(sections) && sections.length >= fallback.sections.length ? { sections, live: true } : fallback;
    } catch {
      return fallback;
    }
  })());
}

export async function getTopics(): Promise<Topic[]> {
  const { sections } = await loadToc();
  return ALL_TOPICS.map((t) => {
    const own = sections.filter((s) => s.tema === t.n);
    return {
      n: t.n,
      title: own[0]?.chapter_title ?? t.title,
      es: own[0]?.chapter_es ?? t.es,
      sections: own,
      minutes: own.reduce((sum, s) => sum + s.minutes, 0),
    };
  });
}

/** Бесплатный вопрос DGT для образца раздела (из src/data/word-questions.json — только is_premium = false). */
export const SAMPLE_QUESTION_ID = "7f12fbfa-89a9-4bcd-b5a6-a238c2e2c4e2";

export const UCHEBNIK_FAQ: { q: string; a: string }[] = [
  {
    q: "Что значит «ранний доступ»?",
    a: "Учебник выходит по темам. Готовые темы уже можно читать, новые появляются в вашем доступе сами, по мере выхода. Платите один раз: все следующие темы и PDF для печати — без доплаты.",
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
    q: "Правила в учебнике актуальные?",
    a: "Каждое утверждение сверяется с законом (BOE) и с банком вопросов DGT. Изменения правил вносим в учебник — у вас обновится сам, перекачивать ничего не нужно.",
  },
  {
    q: "Как купить и чем оплатить?",
    a: "Покупка — в Skilyapp, там же будет ваш учебник: нужен аккаунт (вход через Telegram, Google или почту). Сейчас доступна оплата криптовалютой, оплату картой подключаем.",
  },
  {
    q: "Я учусь в группе «Сдадим». Мне нужно покупать?",
    a: "Нет. Ученикам групповых курсов учебник открываем бесплатно.",
  },
];
