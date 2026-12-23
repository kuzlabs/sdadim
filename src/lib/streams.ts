/** Помощники по потокам — без React: используются и в островах, и в обычных <script> */
import { spotsLeft, type StreamInfo } from "@/lib/course-data";
import { COURSE } from "@/lib/plans";
import { plural } from "@/lib/widget-fx";

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat("ru-RU", { day: "numeric", month: "long" }).format(new Date(iso + "T00:00:00"));

export const openStreams = (streams: StreamInfo[]) => streams.filter((s) => spotsLeft(s) > 0);
export const startLine = (s: StreamInfo) => `Старт ${formatDate(s.start_date)}`;

const WEEKDAYS = ["пн", "вт", "ср", "чт", "пт", "сб", "вс"];

/** «вт и чт, 18:00–20:00». СИНХРОННО со SkilyApp: supabase/functions/_shared/course-content.ts */
export const schedule = ({ weekdays, start_time }: StreamInfo) => {
  const days = [...weekdays].sort().map((d) => WEEKDAYS[d - 1]).join(", ").replace(/, ([^,]*)$/, " и $1");
  const [h, m] = start_time.split(":");
  const end = String((Number(h) + COURSE.hours) % 24).padStart(2, "0");
  return `${days}, ${h}:${m}\u2060–\u2060${end}:${m}`;
};

/** «осталось 3 места», если показ включён, иначе размер группы */
export const seats = (s: StreamInfo) => {
  const left = spotsLeft(s);
  return s.show_spots ? `осталось ${left} ${plural(left, "место", "места", "мест")}` : `до ${s.spots_total} человек`;
};
