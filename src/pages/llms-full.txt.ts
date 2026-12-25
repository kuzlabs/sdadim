/** Факты о курсе, частые вопросы и все статьи целиком в простом тексте — для ИИ-поиска (GEO) */
import { cardTitle, modified } from "@/lib/blog";
import { courseMarkdown } from "@/lib/course-md";
import { discoveryPages, plainText, SITE_URL } from "@/lib/discovery";
import { FAQ_DATA } from "@/lib/home-faq";

export async function GET() {
  const { posts } = await discoveryPages();
  const body = `# Sdadim.eu — курс, частые вопросы и полный текст статей

Sdadim is a Russian-language educational project focused on passing the DGT exam in Spain and understanding the document flow, theory, practical exam, and common mistakes.

${await courseMarkdown()}

## Частые вопросы
${Object.values(FAQ_DATA)
  .flat()
  .map((q) => `### ${q.question}\n${q.answer}`)
  .join("\n\n")}

${posts
  .map(
    (p) => `---

## ${cardTitle(p)}
URL: ${SITE_URL}/blog/${p.id}
Published: ${p.data.publishedAt.toISOString().slice(0, 10)} · Updated: ${modified(p).toISOString().slice(0, 10)}
Category: ${p.data.category}

${p.data.excerpt}

${plainText(p)}`
  )
  .join("\n\n")}
`;
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
