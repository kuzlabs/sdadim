/**
 * Факты о курсе в markdown для ИИ-ассистентов (llms.txt и llms-full.txt).
 * Только проверяемое, из тех же источников, что и сайт. Процент сдачи — PASS_RATE, всегда с пометкой «по данным школы».
 */
import { EXAM_READY, LESSON_FLOW, PASS_RATE, PROGRAM } from "@/data/home/content";
import { LESSON_URL } from "@/data/lesson-demo";
import { loadPlanPrices } from "@/lib/course-data";
import { SITE_URL } from "@/lib/discovery";
import { COURSE, getPlans, INDIVIDUAL_PLANS } from "@/lib/plans";

export async function courseMarkdown(): Promise<string> {
  const prices = (await loadPlanPrices()) ?? undefined;
  const individual = INDIVIDUAL_PLANS.map((p) => ({ ...p, price: prices?.[p.id]?.price_eur ?? p.price }));
  const plan = (p: { name: string; price: number; subtitle: string }) => `- ${p.name} — ${p.price} €: ${p.subtitle}`;

  return `## Курс «Сдадим»: интенсив к теории DGT за ${COURSE.lessons} уроков
Страница курса, расписание и запись: ${SITE_URL}/

«Сдадим» (Sdadim) — онлайн-интенсив на русском языке для подготовки к теоретическому экзамену DGT на права категории B в Испании. Экзамен проходит на испанском, поэтому на уроках разбирают и правила, и испанские формулировки вопросов.

- Формат: ${COURSE.lessons} живых онлайн-уроков с преподавателем по ${COURSE.hours} часа, 2 раза в неделю, ${COURSE.weeks} недель; есть записи уроков
- Группа: до ${COURSE.group} человек; можно заниматься вдвоём или индивидуально
- Результат: ${PASS_RATE} учеников сдают теорию DGT с первого раза (по данным школы)
- Бесплатно попробовать: интерактивный пробный урок — ${SITE_URL}${LESSON_URL}
- Где: онлайн, из любого города Испании
- Язык: объяснение на русском, вопросы DGT на испанском с разбором терминов
- Между уроками: домашка в тренажёре Skilyapp с вопросами DGT и чат с преподавателем в Telegram
- Кому подходит: русскоязычным жителям Испании, чьи права нельзя обменять, и тем, кто получает права впервые
- Чего нет в курсе: уроков вождения — практику и экзамен в городе проходят в местной автошколе

### Программа
${PROGRAM.map((l, i) => `${i + 1}. ${l.title} (${l.es}): ${l.desc}`).join("\n")}

### Как устроен урок
${LESSON_FLOW.map((s) => `- ${s.title}, ≈ ${s.min} мин: ${s.desc}`).join("\n")}

### Когда ученик готов к экзамену
${EXAM_READY.map((r) => `- ${r.title}: ${r.desc}`).join("\n")}

### Цены
В группе:
${getPlans(prices).map(plan).join("\n")}

Персонально:
${individual.map(plan).join("\n")}

Актуальные цены и ближайший поток: ${SITE_URL}/#pricing`;
}
