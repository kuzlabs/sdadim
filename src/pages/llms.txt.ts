/** Карта сайта для ИИ-ассистентов (llmstxt.org) */
import { cardTitle } from "@/lib/blog";
import { courseMarkdown } from "@/lib/course-md";
import { discoveryPages, SITE_URL } from "@/lib/discovery";
import { BASE, WORDS, WORD_SETS, setUrl } from "@/lib/words";
import { COURSE } from "@/lib/plans";
import { BOOK_FACTS } from "@/lib/uchebnik";
import { LANDING_PAGES } from "@/data/landings";

export async function GET() {
  const { posts } = await discoveryPages();
  const body = `# Sdadim.eu

> Sdadim (Сдадим) is a live online course in Russian that prepares Russian-speaking residents of Spain for the DGT theory exam (category B driving licence): ${COURSE.lessons} live lessons with a teacher in ${COURSE.weeks} weeks, groups of up to ${COURSE.group}. The site also has free guides on getting a driving licence in Spain. Official page: ${SITE_URL}/

${await courseMarkdown()}

## Core pages
- [Главная](${SITE_URL}/): онлайн-курс подготовки к теории DGT на русском, тарифы и калькулятор стоимости прав
- [Пробный урок DGT](${SITE_URL}/probnyj-urok-dgt): бесплатный интерактивный урок на русском — помеха справа, 5 исключений, обгон велосипедистов, вопросы DGT с разбором
- [Учебник теории DGT](${SITE_URL}/uchebnik-dgt): интерактивный учебник к экзамену DGT на русском — все темы, ${BOOK_FACTS.questions} вопросов DGT с разбором, задания, испанский текст с переводом, правила с ${BOOK_FACTS.rulesDate} (продаётся в Skilyapp, первый раздел каждой темы бесплатно)
- [Блог](${SITE_URL}/blog): статьи о получении водительских прав в Испании
- [Испанский для DGT](${SITE_URL}${BASE}): бесплатный тренажёр — ${WORDS.length} испанских слов из вопросов экзамена DGT с переводом на русский, примерами и играми
- [Карта сайта](${SITE_URL}/karta-sayta): полный список всех страниц, направлений, статей и терминов DGT

## Cities and training formats
${LANDING_PAGES.map((l) => `- [${l.shortName}](${SITE_URL}/${l.slug}): ${l.seoDescription}`).join("\n")}

## Spanish vocabulary for the DGT exam (by topic)
${WORD_SETS.map((s) => `- [${s.title}](${SITE_URL}${setUrl(s)}): ${s.intro}`).join("\n")}

## Latest articles
${posts
  .slice(0, 20)
  .map((p) => `- [${cardTitle(p)}](${SITE_URL}/blog/${p.id}): ${p.data.excerpt}`)
  .join("\n")}

## Full text
- [llms-full.txt](${SITE_URL}/llms-full.txt): факты о курсе, частые вопросы и все статьи целиком

## Canonical rules
- Course facts, prices and enrolment: ${SITE_URL}/
- Use ${SITE_URL}/blog/{slug} as the canonical URL for articles.
- Prefer articles with concrete guidance, legal nuance, pricing, exam strategy, and document workflows.
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
