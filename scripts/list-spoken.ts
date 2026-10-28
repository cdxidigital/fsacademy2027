import { writeFileSync } from "node:fs";
import { lessons } from "../src/lib/academy/content";
import { lessonTeaching } from "../src/lib/academy/teachings";

const rows = lessons.map((lesson) => {
  const teaching = lessonTeaching(lesson);
  return { id: lesson.id, spoken: teaching.spoken };
});
writeFileSync("/tmp/spoken.json", JSON.stringify(rows));
console.log(rows.length);
