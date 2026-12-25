/**
 * Короткие русские названия нарушений: таблица штрафов (FinesTable) и калькулятор баллов (PointsCalc).
 * Суммы и баллы сюда не пишем — они в traffic_fines (@/lib/fines), id те же.
 */
interface Item {
  id: string;
  name: string;
  /** Как это назовут в штрафной квитанции */
  es: string;
  note?: string;
  /** Другие слова, по которым это ищут */
  find?: string;
}

export const FINE_GROUPS: { key: string; title: string; items: Item[] }[] = [
  {
    key: "phone",
    title: "Телефон и техника",
    items: [
      { id: "a76.g", name: "Телефон в руке", es: "móvil en la mano", find: "мобильный смартфон звонок" },
      { id: "a76.g.2", name: "Телефон или навигатор руками", es: "uso manual del navegador", note: "Не держите, но нажимаете на ходу", find: "мобильный экран держатель gps" },
      { id: "a76.f", name: "Наушники", es: "auriculares" },
      { id: "a76.g.3", name: "Антирадар, который ловит радары", es: "detector de radares" },
      { id: "a77.h", name: "Глушилка радаров", es: "inhibidor de radares", note: "Скидки 50 % нет" },
    ],
  },
  {
    key: "alcohol",
    title: "Алкоголь и наркотики",
    items: [
      { id: "a77.c", name: "Алкоголь выше нормы", es: "tasa de alcohol superior", find: "пьяный бокал вино" },
      { id: "a77.c.2", name: "Алкоголь вдвое выше нормы", es: "doble de la tasa o reincidencia", note: "Или повторно за год", find: "пьяный" },
      { id: "a77.c.3", name: "Наркотики в организме", es: "presencia de drogas" },
      { id: "a77.d", name: "Отказ от теста", es: "negarse a la prueba", note: "Для водителя это ещё и уголовная статья", find: "алкоголь наркотики алкотестер" },
    ],
  },
  {
    key: "priority",
    title: "Светофор, знаки, приоритет",
    items: [
      { id: "a76.k", name: "Проезд на красный", es: "semáforo en rojo", find: "светофор" },
      { id: "a76.l", name: "Не остановился на STOP", es: "stop, ceda el paso", note: "Или не уступил на «Уступи дорогу»" },
      { id: "a76.j", name: "Не послушался регулировщика", es: "órdenes del agente", find: "полиция полицейский жест" },
      { id: "a77.f", name: "Езда по встречной", es: "sentido contrario", find: "встречка" },
      { id: "a76.z3", name: "Въезд в зону низких выбросов", es: "zona de bajas emisiones", find: "zbe экология наклейка" },
    ],
  },
  {
    key: "manoeuvre",
    title: "Манёвры и дистанция",
    items: [
      { id: "a76.ñ", name: "Не соблюдал дистанцию", es: "distancia de seguridad" },
      { id: "a76.c.2", name: "Опасный обгон", es: "adelantamiento peligroso", note: "Помеха встречным или плохая видимость" },
      { id: "a76.c.3", name: "Опасный обгон велосипедиста", es: "adelantar a ciclistas", note: "Или ближе 1,5 м" },
      { id: "a76.c.5", name: "Запрещённый разворот", es: "cambio de sentido" },
      { id: "a76.c.4", name: "Задний ход на автомагистрали", es: "marcha atrás en autopista", find: "автобан" },
      { id: "a76.m", name: "Небрежное вождение", es: "conducción negligente" },
      { id: "a77.e", name: "Опасное вождение", es: "conducción temeraria" },
      { id: "a77.g", name: "Уличные гонки", es: "carreras no autorizadas", find: "гонка" },
    ],
  },
  {
    key: "belt",
    title: "Ремень, дети, парковка",
    items: [
      { id: "a76.h", name: "Без ремня или детского кресла", es: "cinturón, SRI, casco", note: "Или без шлема на мотоцикле", find: "ремень пристегнут шлем кресло" },
      { id: "a76.i", name: "Ребёнок там, где нельзя", es: "menores en asiento no permitido", note: "Например, младше 12 лет на мотоцикле" },
      { id: "a76.u", name: "Слишком много пассажиров", es: "ocupación excesiva", note: "Мест занято на 50 % больше разрешённого" },
      { id: "a76.d", name: "Опасная парковка", es: "estacionar en lugar peligroso", note: "Полоса автобуса, велодорожка, место для инвалидов, поворот", find: "стоянка остановка" },
      { id: "a76.n", name: "Мусор из окна", es: "arrojar objetos", note: "Если мешает движению", find: "бросил" },
      { id: "a77.x", name: "Окурок из окна", es: "objetos que causan incendios", note: "И всё, от чего может быть пожар или авария", find: "сигарета" },
    ],
  },
  {
    key: "papers",
    title: "Машина и документы",
    items: [
      { id: "a76.o", name: "Просрочен техосмотр", es: "ITV caducada", find: "техосмотр итв" },
      { id: "a77.ll", name: "Опасная неисправность", es: "condiciones técnicas graves" },
      { id: "a76.e", name: "Без света, когда он обязателен", es: "sin alumbrado", find: "фары освещение" },
      { id: "a76.p", name: "Нечитаемый номер", es: "matrícula ilegible", find: "номера грязный" },
      { id: "a76.r", name: "Плохо закреплён груз", es: "carga mal acondicionada" },
      { id: "a77.k", name: "Права не той категории", es: "permiso que no habilita", find: "права категория" },
      { id: "a76.s", name: "За рулём с приостановленными правами", es: "permiso suspendido", find: "права лишение лишён" },
    ],
  },
];

const NAMES = new Map(FINE_GROUPS.flatMap((g) => g.items.map((i) => [i.id, i.name])));
export function fineName(id: string): string {
  const name = NAMES.get(id);
  if (!name) throw new Error(`Нет названия нарушения «${id}» в src/data/fine-names.ts`);
  return name;
}

/** Нет в traffic_fines: штраф за езду без полиса — отдельный закон (RDL 8/2004, ст. 3.1.c), сверено с BOE 25.12.2026 */
export const INSURANCE_FINE = "601–3\u00a0005\u00a0€";
