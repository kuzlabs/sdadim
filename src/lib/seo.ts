/**
 * SEO — единый источник для <head> всех страниц (рендерится на сервере в Base.astro).
 * Тексты, даты и обложки статей — во frontmatter MDX (src/content/blog).
 */
import { cardTitle, getPosts, modified, type Post } from "@/lib/blog";
import { COURSE, getPlans } from "@/lib/plans";
import { PROGRAM } from "@/data/home/content";
import { LESSON_FAQ, LESSON_URL } from "@/data/lesson-demo";
import { FAQ_DATA } from "@/lib/home-faq";
import { BASE, cap, hasPage, plural, setUrl, setWords, wordQuestions, wordSet, wordUrl, type Word, type WordSet } from "@/lib/words";
import type { LandingPageData } from "@/data/landings";
import { BOOK_FACTS, BOOK_PRICE, KNIGA, UCHEBNIK_FAQ, type Topic } from "@/lib/uchebnik";

export const SITE_URL = "https://sdadim.eu";
export const SITE_NAME = "Сдадим";
/** Картинка ссылки по умолчанию; все og-*.jpg — 1200×630: `npm run posters -- og` */
export const DEFAULT_OG_IMAGE = `${SITE_URL}/assets/og-kurs.jpg`;

export const abs = (path: string) => (path.startsWith("http") ? path : `${SITE_URL}${path}`);

export interface PageSeo {
  title: string;
  description: string;
  canonical: string;
  ogTitle?: string;
  ogDescription?: string;
  ogImage?: string;
  ogType?: "website" | "article";
  noindex?: boolean;
  jsonLd?: object[];
  article?: { publishedTime: string; modifiedTime: string; section: string };
}

/* ─── Организация и курс ─────────────────────────────────── */

export const LD_ORGANIZATION = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#org`,
  name: SITE_NAME,
  alternateName: "Sdadim",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  email: "support@skilyapp.com",
  sameAs: ["https://t.me/skilyapp_bot"],
  contactPoint: { "@type": "ContactPoint", contactType: "customer support", availableLanguage: ["Russian"] },
};

const LD_WEBSITE = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${SITE_URL}/#website`,
  url: SITE_URL,
  name: SITE_NAME,
  inLanguage: "ru",
  publisher: { "@id": `${SITE_URL}/#org` },
};

function ldCourse() {
  const plans = getPlans();
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    "@id": `${SITE_URL}/#course`,
    name: `Интенсив к теоретическому экзамену DGT в Испании — ${COURSE.lessons} уроков на русском`,
    description:
      `Онлайн-курс на русском: ${COURSE.lessons} живых уроков, тренажёр с вопросами DGT, испанский для водителей и помощь с документами (Cita Previa, Tasa, Psicotécnico).`,
    url: `${SITE_URL}/`,
    inLanguage: "ru",
    provider: { "@id": `${SITE_URL}/#org` },
    audience: { "@type": "Audience", audienceType: "Русскоязычные жители Испании, которые получают права категории B" },
    syllabusSections: PROGRAM.map((l) => ({ "@type": "Syllabus", name: l.title, alternateName: l.es, description: l.desc, timeRequired: `PT${COURSE.hours}H` })),
    offers: plans.map((p) => ({
      "@type": "Offer",
      name: p.name,
      price: String(p.price),
      priceCurrency: "EUR",
      category: "Paid",
      availability: "https://schema.org/InStock",
      url: `${SITE_URL}/#pricing`,
    })),
    hasCourseInstance: {
      "@type": "CourseInstance",
      courseMode: "online",
      courseWorkload: `PT${COURSE.lessons * COURSE.hours}H`,
      inLanguage: "ru",
    },
  };
}

function ldFaq() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: Object.values(FAQ_DATA)
      .flat()
      .map((q) => ({ "@type": "Question", name: q.question, acceptedAnswer: { "@type": "Answer", text: q.answer } })),
  };
}

export const breadcrumbs = (items: { name: string; url: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: items.map((it, i) => ({ "@type": "ListItem", position: i + 1, name: it.name, item: it.url })),
});

/* ─── Страницы ───────────────────────────────────────────── */

export const HOME_SEO: PageSeo = {
  title: `Права в Испании: теория DGT за ${COURSE.lessons} уроков на русском | Сдадим`,
  description:
    `Интенсив к теоретическому экзамену DGT на русском языке: ${COURSE.lessons} живых уроков с домашкой и разбором вопросов DGT, группа до ${COURSE.group} человек, помощь с Cita и Tasa.`,
  canonical: `${SITE_URL}/`,
  ogTitle: "В Испании свои правила. Разберём их на русском.",
  ogType: "website",
  jsonLd: [LD_ORGANIZATION, LD_WEBSITE, ldCourse(), ldFaq()],
};

export async function blogSeo(): Promise<PageSeo> {
  const posts = await getPosts();
  return {
    title: "Блог о правах в Испании | Сдадим",
    description: "Полезные статьи о получении прав в Испании для русскоязычных: гайды, советы, разбор экзамена DGT, стоимость и документы.",
    canonical: `${SITE_URL}/blog`,
    ogType: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Blog",
        name: "Блог Сдадим",
        url: `${SITE_URL}/blog`,
        inLanguage: "ru",
        publisher: { "@id": `${SITE_URL}/#org` },
        blogPost: posts.map((p) => ({
          "@type": "BlogPosting",
          headline: cardTitle(p),
          url: `${SITE_URL}/blog/${p.id}`,
          datePublished: p.data.publishedAt.toISOString(),
        })),
      },
      breadcrumbs([
        { name: "Главная", url: `${SITE_URL}/` },
        { name: "Блог", url: `${SITE_URL}/blog` },
      ]),
    ],
  };
}

export function articleSeo(post: Post): PageSeo {
  const d = post.data;
  const url = `${SITE_URL}/blog/${post.id}`;
  const image = abs(d.cover);
  const headline = d.ogTitle ?? cardTitle(post);
  return {
    title: d.seoTitle,
    description: d.description,
    ogTitle: d.ogTitle,
    ogDescription: d.ogDescription,
    canonical: url,
    ogImage: image,
    ogType: "article",
    article: { publishedTime: d.publishedAt.toISOString(), modifiedTime: modified(post).toISOString(), section: d.category },
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "BlogPosting",
        headline,
        description: d.description,
        image: [image],
        datePublished: d.publishedAt.toISOString(),
        dateModified: modified(post).toISOString(),
        inLanguage: "ru",
        articleSection: d.category,
        wordCount: post.body ? post.body.split(/\s+/).length : undefined,
        timeRequired: `PT${d.readingTime}M`,
        mainEntityOfPage: url,
        author: { "@id": `${SITE_URL}/#org` },
        publisher: { "@id": `${SITE_URL}/#org` },
      },
      LD_ORGANIZATION,
      ...(d.faq.length
        ? [
            {
              "@context": "https://schema.org",
              "@type": "FAQPage",
              mainEntity: d.faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
            },
          ]
        : []),
      breadcrumbs([
        { name: "Главная", url: `${SITE_URL}/` },
        { name: "Блог", url: `${SITE_URL}/blog` },
        { name: cardTitle(post), url },
      ]),
    ],
  };
}

export const LEGAL_TABS = ["terms", "privacy", "cookies", "subscription", "refund"] as const;
export type LegalTab = (typeof LEGAL_TABS)[number];

const LEGAL_TEXT: Record<LegalTab, { title: string; description: string }> = {
  terms: { title: "Публичная оферта", description: "Публичная оферта и условия оказания образовательных услуг Sdadim.eu." },
  privacy: { title: "Политика конфиденциальности", description: "Политика конфиденциальности Sdadim.eu и правила обработки персональных данных." },
  cookies: { title: "Политика cookies", description: "Политика cookies Sdadim.eu и информация об аналитических технологиях сайта." },
  subscription: { title: "Условия доступа", description: "Условия доступа к материалам, платформе и сопровождению курса Sdadim.eu." },
  refund: { title: "Возврат средств", description: "Правила возврата средств и порядок подачи запроса на возврат в Sdadim.eu." },
};

export type LegalLang = "ru" | "en";
export const legalPath = (tab: LegalTab, lang: LegalLang = "ru") => (lang === "en" ? `/legal/en/${tab}` : `/legal/${tab}`);

const LEGAL_TEXT_EN: typeof LEGAL_TEXT = {
  terms: { title: "Terms and Conditions", description: "Terms for buying the Sdadim.eu digital textbook and online course: what is included, prices, payment and delivery." },
  privacy: { title: "Privacy Policy", description: "What personal data Sdadim.eu collects, why, who processes it and how to have it deleted." },
  cookies: { title: "Cookie Policy", description: "Which cookies and browser storage Sdadim.eu uses and how to turn them off." },
  subscription: { title: "Access Terms", description: "How long you keep access to the Sdadim.eu digital textbook, course recordings and Skilyapp Premium." },
  refund: { title: "Refund Policy", description: "Sdadim.eu refund policy: 14 days for the digital textbook, course refunds and how to request one." },
};

export function legalSeo(tab: LegalTab, lang: LegalLang = "ru"): PageSeo {
  if (lang === "en") {
    return { ...LEGAL_TEXT_EN[tab], title: `${LEGAL_TEXT_EN[tab].title} | Sdadim`, canonical: `${SITE_URL}${legalPath(tab, "en")}`, ogType: "website" };
  }
  return {
    title: `${LEGAL_TEXT[tab].title} | Сдадим`,
    description: LEGAL_TEXT[tab].description,
    canonical: `${SITE_URL}/legal/${tab}`,
    ogType: "website",
  };
}

export const NOT_FOUND_SEO: PageSeo = {
  title: "Страница не найдена | Сдадим",
  description: "Такой страницы нет. Вернитесь на главную или загляните в блог о правах в Испании.",
  canonical: `${SITE_URL}/404`,
  noindex: true,
};

/* ─── Тренажёр слов /ispanskij-dlya-dgt ──────────────────── */

const WORDS_CRUMB = { name: "Испанский для DGT", url: `${SITE_URL}${BASE}` };
const faqLd = (faq: { q: string; a: string }[]) => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
});
const termLd = (w: Word, set?: WordSet) => ({
  "@type": "DefinedTerm",
  name: w.es,
  description: `${w.ru}${w.d ? `. ${w.d}` : ""}`,
  inLanguage: "es",
  // url только у слов со своей страницей: иначе Google находит в разметке адреса с 404
  ...(hasPage(w) ? { url: abs(wordUrl(w)) } : {}),
  ...(set ? { inDefinedTermSet: abs(setUrl(set)) } : {}),
});
/** Описание в пределах ~160 символов: обрезаем по слову. */
const clip = (s: string, n = 158) => (s.length <= n ? s : s.slice(0, s.lastIndexOf(" ", n - 1)).replace(/[,.;:—–-]+$/, "") + "…");

export function wordsHubSeo(total: number, faq: { q: string; a: string }[], sets: WordSet[]): PageSeo {
  return {
    title: "Испанский для экзамена DGT — тренажёр слов и игры | Сдадим",
    description: `${total} испанских слов из вопросов экзамена DGT с переводом на русский, картинками и примерами. 8 игр, интервальные повторения и тренировка дня — бесплатно.`,
    canonical: `${SITE_URL}${BASE}`,
    ogTitle: "Испанский для экзамена DGT: тренажёр слов",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: "Тренажёр испанских слов для экзамена DGT",
        url: `${SITE_URL}${BASE}`,
        inLanguage: "ru",
        teaches: "Испанская лексика теоретического экзамена DGT",
        learningResourceType: "Interactive exercise",
        isAccessibleForFree: true,
        provider: { "@id": `${SITE_URL}/#org` },
        hasPart: sets.map((s) => ({ "@type": "DefinedTermSet", name: s.title, url: abs(setUrl(s)) })),
      },
      faqLd(faq),
      breadcrumbs([{ name: "Главная", url: `${SITE_URL}/` }, WORDS_CRUMB]),
    ],
  };
}

export function wordSetSeo(set: WordSet): PageSeo {
  const words = setWords(set);
  return {
    title: `${set.title} — ${plural(words.length, "слово", "слова", "слов")} с переводом | Сдадим`,
    description: clip(`${set.intro} Перевод, картинки, примеры из вопросов DGT и игры для запоминания.`),
    canonical: abs(setUrl(set)),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "DefinedTermSet",
        name: set.title,
        description: set.intro,
        url: abs(setUrl(set)),
        inLanguage: "es",
        hasDefinedTerm: words.slice(0, 120).map((w) => termLd(w)),
      },
      breadcrumbs([{ name: "Главная", url: `${SITE_URL}/` }, WORDS_CRUMB, { name: set.short, url: abs(setUrl(set)) }]),
    ],
  };
}

export function wordSeo(w: Word): PageSeo {
  const set = wordSet(w);
  return {
    title: `${cap(w.es)} — перевод и значение на экзамене DGT | Сдадим`,
    description: clip(`${cap(w.es)} — ${w.ru}. ${w.d ?? ""} ${wordQuestions(w).length ? "Настоящие вопросы DGT с этим словом: ответ, перевод и объяснение" : w.ex ? "Пример из настоящего вопроса DGT с переводом" : "Картинка, произношение"} и тренажёр, чтобы запомнить.`.replace(/\s+/g, " ")),
    canonical: abs(wordUrl(w)),
    ogTitle: `${w.es} — ${w.ru}`,
    jsonLd: [
      { "@context": "https://schema.org", ...termLd(w, set) },
      breadcrumbs([{ name: "Главная", url: `${SITE_URL}/` }, WORDS_CRUMB, { name: set.short, url: abs(setUrl(set)) }, { name: w.es, url: abs(wordUrl(w)) }]),
    ],
  };
}

/* ─── Коммерческие посадочные (города и сценарии) ─────────── */

export function landingSeo(page: LandingPageData): PageSeo {
  const url = `${SITE_URL}/${page.slug}`;
  return {
    title: page.seoTitle,
    description: clip(page.seoDescription),
    canonical: url,
    ogTitle: page.ogTitle,
    ogImage: abs(`/assets/og-${page.slug}.jpg`),
    ogType: "website",
    jsonLd: [
      ldCourse(),
      faqLd(page.faq),
      breadcrumbs([
        { name: "Главная", url: `${SITE_URL}/` },
        { name: page.shortName, url },
      ]),
    ],
  };
}

/* ─── Пробный урок ───────────────────────────────────────── */

export function lessonSeo(): PageSeo {
  const url = `${SITE_URL}${LESSON_URL}`;
  return {
    title: "Помеха справа в Испании: пробный урок DGT на русском | Сдадим",
    description: "Кто проезжает первым на перекрёстке в Испании: помеха справа, 5 исключений, кольцо и обгон велосипедистов. Интерактивный урок с вопросами DGT, бесплатно.",
    canonical: url,
    ogTitle: "Кто проезжает первым? Пробный урок DGT на русском",
    ogImage: abs("/assets/og-probnyj-urok-dgt.jpg"),
    ogType: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: "Кто проезжает первым: пробный урок DGT",
        learningResourceType: "Интерактивный урок",
        teaches: "Приоритет на перекрёстках и обгон велосипедистов в Испании",
        url,
        inLanguage: "ru",
        isAccessibleForFree: true,
        timeRequired: "PT3M",
        isPartOf: { "@id": `${SITE_URL}/#course` },
        provider: { "@id": `${SITE_URL}/#org` },
      },
      faqLd(LESSON_FAQ),
      breadcrumbs([
        { name: "Главная", url: `${SITE_URL}/` },
        { name: "Пробный урок", url },
      ]),
    ],
  };
}

/* ─── Учебник теории DGT (продаётся в Skilyapp) ──────────── */

export function uchebnikSeo(topics: Topic[]): PageSeo {
  const url = `${SITE_URL}/uchebnik-dgt`;
  const sections = topics.reduce((n, t) => n + t.sections.length, 0);
  return {
    title: "Интерактивный учебник теории DGT на русском — правила 2026 | Сдадим",
    description: clip(`Вся теория DGT в одном интерактивном учебнике: ${topics.length} тем, ${BOOK_FACTS.questions} вопросов экзамена с разбором, правила с ${BOOK_FACTS.rulesDate}. Первый раздел каждой темы бесплатно.`),
    canonical: url,
    ogTitle: "Интерактивный учебник теории DGT на русском",
    ogImage: abs("/assets/og-uchebnik.jpg"),
    ogType: "website",
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Book",
        name: "Учебник теории DGT",
        alternateName: "Teoría del examen DGT en ruso",
        inLanguage: "ru",
        bookFormat: "https://schema.org/EBook",
        url,
        publisher: { "@id": `${SITE_URL}/#org` },
        hasPart: topics.map((t) => ({ "@type": "Chapter", name: t.title, position: t.n })),
        offers: { "@type": "Offer", price: String(BOOK_PRICE), priceCurrency: "EUR", availability: "https://schema.org/InStock", url: KNIGA },
      },
      faqLd(UCHEBNIK_FAQ),
      breadcrumbs([
        { name: "Главная", url: `${SITE_URL}/` },
        { name: "Учебник", url },
      ]),
    ],
  };
}

export const SITEMAP_HTML_SEO: PageSeo = {
  title: "Карта сайта — все разделы, города, статьи и словарь DGT | Сдадим",
  description: "Полная структура сайта Sdadim.eu: онлайн-курс теории DGT, страницы по городам Испании, сценарии подготовки, статьи блога и тренажёр испанских слов.",
  canonical: `${SITE_URL}/karta-sayta`,
  ogType: "website",
  jsonLd: [
    breadcrumbs([
      { name: "Главная", url: `${SITE_URL}/` },
      { name: "Карта сайта", url: `${SITE_URL}/karta-sayta` },
    ]),
  ],
};
