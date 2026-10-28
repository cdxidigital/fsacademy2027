import type { LessonRecord } from "./content";
import spokenLines from "@/data/spoken-lines.json";

const themes = {
  consent: { video: "/media/teachings/consent.mp4", poster: "/images/teachings/consent.webp", image: "/images/teachings/consent-still.webp", caption: "Eagerness is not a yes. The petal gets to choose." },
  listen: { video: "/media/teachings/listen.mp4", poster: "/images/teachings/listen.webp", image: "/images/teachings/listen-still.webp", caption: "The pause is the answer arriving." },
  form: { video: "/media/teachings/form.mp4", poster: "/images/teachings/form.webp", image: "/images/teachings/form-still.webp", caption: "Different shapes. The tape measure left." },
  fabric: { video: "/media/teachings/fabric.mp4", poster: "/images/teachings/fabric.webp", image: "/images/teachings/fabric-still.webp", caption: "Not a race. A pause counts." },
  care: { video: "/media/teachings/care.mp4", poster: "/images/teachings/care.webp", image: "/images/teachings/care-still.webp", caption: "The trophy left. The water stayed." },
  together: { video: "/media/teachings/together.mp4", poster: "/images/teachings/together.webp", image: "/images/teachings/together-still.webp", caption: "Almost touching is not an agreement." },
} as const;

const moduleTheme: Record<string, keyof typeof themes> = {
  C01: "consent", C02: "listen", C03: "form", C04: "fabric", C05: "care", C06: "together",
  C07: "form", C08: "care", C09: "listen", C10: "care", C11: "care", C12: "together",
  E01: "fabric", E02: "form", E03: "together", E04: "listen", E05: "consent", E06: "care",
};

type SpokenLine = { speaker: string; voice: string; speed: number; text: string };
const lines = spokenLines as Record<string, SpokenLine>;

export type LessonTeaching = {
  beats: string[];
  spoken: string;
  speaker: string;
  audio: string;
  video: string;
  poster: string;
  image: string;
  caption: string;
};

export function lessonTeaching(lesson: Pick<LessonRecord, "id" | "title" | "moduleId" | "content" | "objectives">): LessonTeaching {
  const theme = themes[moduleTheme[lesson.moduleId] ?? "consent"];
  const line = lines[lesson.id];
  const spoken = line?.text ?? lesson.title;
  const beats = spoken.split(/(?<=[.!?])\s+/).map((item) => item.trim()).filter(Boolean);
  return {
    beats,
    spoken,
    speaker: line?.speaker ?? "Your tutor",
    audio: `/media/teachings/spoken/${lesson.id}.mp3`,
    video: theme.video,
    poster: theme.poster,
    image: theme.image,
    caption: theme.caption,
  };
}
