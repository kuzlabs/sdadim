/** Мини-тест к статье о правилах с 1 октября 2026 (RD 518/2026) — только бесплатные вопросы SkilyApp */
import type { QuizQuestion } from "@/data/quizzes";
import { findQuestion, qImg } from "@/lib/words";

/** Картинка — из базы вопросов; вопрос выпал из выборки — просто без картинки */
const pic = (id: string) => {
  const src = findQuestion(id)?.img?.src;
  return src && qImg(src);
};

export const RULES2026_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    question_es: "Fuera de poblado, en una vía limitada a 90 km/h, va a adelantar a un ciclista. ¿A qué velocidad máxima puede hacerlo?",
    question_ru: "За городом, на дороге с лимитом 90 км/ч, вы обгоняете велосипедиста. С какой максимальной скоростью?",
    image: pic("1c05ed08-aa10-50c8-8757-660a221b2572"),
    options: ["A 110 km/h, para terminar antes la maniobra.", "A 90 km/h.", "A 70 km/h."],
    correct: 2,
    explanation: "За городом до начала обгона и до его конца едут минимум на 20 км/ч ниже лимита: 90 − 20 = 70. Разгоняться выше лимита ради обгона нельзя с марта 2022 года.",
    principle: "Обгон велосипедиста за городом: лимит минус 20.",
  },
  {
    id: 2,
    question_es: "Conduce un turismo y adelanta a una motocicleta. ¿Está obligado a dejar al menos 1,5 m de separación?",
    question_ru: "Вы на легковом обгоняете мотоцикл. Обязаны ли вы оставить не меньше 1,5 м?",
    image: pic("ca72f31d-f645-5f3a-8d8f-af0aaba7c6b4"),
    options: ["Sí, en cualquier vía.", "No hay una cifra fija: la separación debe ser suficiente para hacerlo con seguridad.", "Sí, pero solo fuera de poblado."],
    correct: 1,
    explanation: "Раньше в правиле были все двухколёсные, поэтому верным был третий ответ. Теперь в списке велосипеды, мопеды, самокаты, пешеходы, животные и гужевые повозки. Мотоцикла там нет.",
    principle: "1,5 метра — не для мотоцикла.",
  },
  {
    id: 3,
    question_es: "En vía urbana circula detrás de un ciclista que va por su mismo carril. ¿Qué distancia mínima debe mantener?",
    question_ru: "В городе вы едете за велосипедистом в той же полосе. Какую минимальную дистанцию держать?",
    image: pic("37a83d7c-0463-53fb-9f77-af7b19cc0dc5"),
    options: ["5 metros.", "1,5 metros.", "La que permita adelantarle cuanto antes."],
    correct: 0,
    explanation: "Полтора метра — это боковой интервал при обгоне. Когда едете сзади в городе, до велосипедиста должно быть не меньше пяти метров.",
    principle: "Сбоку 1,5 м, сзади 5 м.",
  },
  {
    id: 4,
    question_es: "Autopista con tres carriles por sentido y tráfico detenido. Circula por el carril central. ¿Hacia dónde debe apartarse?",
    question_ru: "Автомагистраль, три полосы в вашу сторону, движение стоит. Вы в средней полосе. Куда сместиться?",
    image: pic("136f0fb2-7ffc-56ce-825f-c8a8cd15ae32"),
    options: ["Hacia la izquierda, para dejar el pasillo en el centro.", "Hacia la derecha.", "No debe moverse hasta oír la sirena."],
    correct: 1,
    explanation: "При трёх и более полосах коридор — между самой левой и соседней с ней. Левая полоса прижимается влево, все остальные вправо. Ждать сирену не нужно.",
    principle: "Левая полоса — влево, остальные — вправо.",
  },
  {
    id: 5,
    question_es: "Un autobús con viajeros de pie autorizados circula por una autovía. ¿Cuál es su velocidad máxima?",
    question_ru: "Автобус с разрешёнными стоячими пассажирами едет по автовии. Какая у него максимальная скорость?",
    image: pic("3be0f2aa-a17a-56a6-b46a-f3f042cc4d51"),
    options: ["100 km/h.", "90 km/h.", "80 km/h."],
    correct: 2,
    explanation: "Раньше 80 км/ч действовали только на обычных дорогах. Теперь это предел на любой загородной дороге, автовия и автомагистраль тоже считаются.",
    principle: "Стоят пассажиры или нет ремней — 80 везде за городом.",
  },
  {
    id: 6,
    question_es: "En un tramo habilitado y con los carriles detenidos, ¿a qué velocidad máxima puede circular una motocicleta por el arcén derecho?",
    question_ru: "На размеченном участке, когда полосы стоят, с какой максимальной скоростью мотоцикл может ехать по правой обочине?",
    image: pic("dbcfba79-8714-5a5f-9b80-daf653e5f1c6"),
    options: ["A 30 km/h.", "A 50 km/h.", "A la del carril contiguo más 20 km/h."],
    correct: 0,
    explanation: "Не больше 30 км/ч и только друг за другом. Нужны оба условия: участок обозначен знаками и разметкой, а машины стоят в пробке.",
    principle: "Обочина для мотоцикла: знак, пробка, 30 км/ч.",
  },
];
