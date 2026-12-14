/** 10 официальных тем DGT для блока «Программа курса» в тарифах.
 *  Названия, обложки, число уроков и вопросов — из темарио SkilyApp (skilyapp landing/src/data/temario/tema-N.json, дек. 2026).
 *  Обложки грузятся из хранилища SkilyApp через /_vercel/image (`images` в vercel.json), не копируем. */
export interface CourseTema {
  n: number;
  title: string;
  es: string;
  image: string;
  lessons: number;
  questions: number;
  about: string;
  highlights: string[];
  blog: string | null;
}

export const COURSE_TEMAS: CourseTema[] = [
  {
    "n": 1,
    "title": "Определения и дороги",
    "es": "Definiciones y uso de las vías",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/80a4fb70-cd86-4099-b483-d69218286309.webp",
    "lessons": 118,
    "questions": 194,
    "about": "Фундамент всего экзамена: кто считается водителем, какие бывают транспортные средства и дороги, по какой полосе ехать, какая скорость где разрешена и кто кого пропускает. Самая большая тема — на неё приходится больше всего вопросов.",
    "highlights": [
      "Категории транспортных средств",
      "Части дороги, полосы и обочина",
      "Дистанция и боковой интервал",
      "Пешеходы и животные",
      "Скорости на разных дорогах",
      "Приоритет на перекрёстках и кольцах"
    ],
    "blog": "/blog/tema-1-dgt-opredeleniya-i-dorogi"
  },
  {
    "n": 2,
    "title": "Манёвры",
    "es": "Maniobras",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/897cdc4b-4b55-4bd9-88bf-25567600461d.webp",
    "lessons": 34,
    "questions": 138,
    "about": "Всё, что водитель делает на дороге кроме езды прямо: перестроение, повороты, разворот, обгон, задний ход, остановка и стоянка. Учимся порядку «смотри, сигналь, делай» и тому, где манёвры запрещены.",
    "highlights": [
      "Метод «смотри, сигналь, делай»",
      "Выезд в поток и перестроение",
      "Повороты и разворот",
      "Обгон: где можно и где нельзя",
      "Задний ход",
      "Остановка и стоянка"
    ],
    "blog": "/blog/tema-2-dgt-manevry"
  },
  {
    "n": 3,
    "title": "Знаки и сигналы",
    "es": "Señales",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/14a9cc29-783c-4a39-b584-8478dafe7003.webp",
    "lessons": 51,
    "questions": 184,
    "about": "Какой сигнал главнее, когда регулировщик отменяет светофор и знаки, как читать испанские знаки и разметку. Разбираем знаки по группам, чтобы не зубрить их по одному.",
    "highlights": [
      "Порядок приоритета сигналов",
      "Регулировщик: сигналы рукой",
      "Светофоры и дорожные работы",
      "Предупреждающие и запрещающие знаки",
      "Указательные знаки и таблички",
      "Разметка: виды и цвета"
    ],
    "blog": "/blog/tema-3-dgt-znaki-i-signaly"
  },
  {
    "n": 4,
    "title": "Освещение",
    "es": "Alumbrado",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/e53f8ff0-331a-4e9d-ab16-eb0fb3cc86b0.webp",
    "lessons": 16,
    "questions": 44,
    "about": "Какие огни есть у машины и когда каждый включать: ближний, дальний, габариты, противотуманные, аварийка. Короткая тема, где экзамен любит ловить на деталях.",
    "highlights": [
      "Ближний и дальний свет",
      "Габариты и стояночные огни",
      "Противотуманные огни",
      "Поворотники и аварийка",
      "Ослепление встречных"
    ],
    "blog": "/blog/tema-4-dgt-osveshchenie"
  },
  {
    "n": 5,
    "title": "Использование ТС",
    "es": "El uso del vehículo",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/989edca9-23a9-47c0-b48a-7a52c5e943c2.webp",
    "lessons": 30,
    "questions": 55,
    "about": "Пассажиры, ремни и детские кресла, экипировка мотоциклиста, погрузка и знаки на самих машинах. Много точных цифр — рост ребёнка, вес, исключения.",
    "highlights": [
      "Ремень: кто обязан и кому можно без него",
      "Дети: кресло или ремень",
      "Пассажиры на мотоцикле и велосипеде",
      "Шлем и экипировка",
      "Погрузка и знаки V-1 … V-27"
    ],
    "blog": "/blog/tema-5-dgt-ispolzovanie-ts"
  },
  {
    "n": 6,
    "title": "Документация",
    "es": "Documentación",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/48b5a181-97b8-4133-97bd-e1112510cb4b.webp",
    "lessons": 30,
    "questions": 45,
    "about": "Права и баллы, документы, которые надо возить с собой, ITV, страховка, номера и правила для новичка с табличкой L. Тема, которая пригодится и после экзамена.",
    "highlights": [
      "Права и лицензия",
      "Какие документы возить с собой",
      "ITV и страховка",
      "Номерные знаки",
      "Новичок: табличка L и алкоголь",
      "Права с баллами"
    ],
    "blog": "/blog/tema-6-dgt-dokumentatsiya"
  },
  {
    "n": 7,
    "title": "Аварии",
    "es": "Los accidentes",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/252ffcdf-6735-437f-a594-1a6d4b38405a.webp",
    "lessons": 103,
    "questions": 199,
    "about": "Почему случаются аварии и как их избежать: алкоголь, наркотики, усталость, телефон, уязвимые участники, активная и пассивная безопасность, погода. Вторая по объёму тема экзамена.",
    "highlights": [
      "Факторы риска и уязвимые участники",
      "Алкоголь, наркотики и тесты",
      "Усталость, сон и телефон",
      "Активная и пассивная безопасность",
      "Шины, тормоза, подушки",
      "Дождь, туман, снег и лёд"
    ],
    "blog": "/blog/tema-7-dgt-avarii"
  },
  {
    "n": 8,
    "title": "Действия при аварии",
    "es": "Comportamiento en caso de accidente",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/383e96df-22e7-4f3c-a99b-dcf7f07aeb26.webp",
    "lessons": 12,
    "questions": 41,
    "about": "Что делать, если вы первым оказались на месте ДТП: правило PAS, звонок в 112, как обезопасить место, положение пострадавшего, кровотечения и ожоги.",
    "highlights": [
      "Правило PAS",
      "Как защитить место аварии",
      "Звонок в 112",
      "Боковое положение и СЛР",
      "Кровотечения, ожоги, переломы"
    ],
    "blog": null
  },
  {
    "n": 9,
    "title": "Механика и обслуживание",
    "es": "Mecánica y mantenimiento del vehículo",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/5251a2a0-509c-458e-a7b1-3679fe751ed5.webp",
    "lessons": 7,
    "questions": 24,
    "about": "Минимум механики, который нужен водителю: масло, охлаждение, аккумулятор, шины, обязательная аварийная лампа V-16 и жилет.",
    "highlights": [
      "Двигатель, масло и охлаждение",
      "Аккумулятор и проверки",
      "Шины и цепи",
      "V-16, жилет и запаска"
    ],
    "blog": null
  },
  {
    "n": 10,
    "title": "Техники вождения",
    "es": "Tipos y técnicas de conducción",
    "image": "https://yffjnqegeiorunyvcxkn.supabase.co/storage/v1/object/public/dictionary/865b7ac1-e290-4890-9529-82dd2b2d863c.webp",
    "lessons": 7,
    "questions": 28,
    "about": "Превентивное и экономичное вождение: обзор и предвидение, дистанция, передачи и торможение двигателем, экометки и зоны ZBE.",
    "highlights": [
      "Превентивное вождение",
      "Обзор и предвидение",
      "Экономичное вождение",
      "Передачи и торможение двигателем",
      "Экометки и зоны ZBE"
    ],
    "blog": null
  }
];
