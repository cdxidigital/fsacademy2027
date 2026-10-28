import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const key = process.env.XAI_API_KEY?.trim();
if (!key) {
  console.error("XAI_API_KEY is not set");
  process.exit(1);
}

const rows = Object.entries(JSON.parse(readFileSync("src/data/spoken-lines.json", "utf8"))).map(([id, line]) => ({ id, ...line }));
const outDir = "public/media/teachings/spoken";
mkdirSync(outDir, { recursive: true });

function paced(spoken) {
  const parts = String(spoken).split(/(?<=[.!?])\s+/).filter(Boolean);
  if (parts.length <= 1) return spoken;
  const [title, ...rest] = parts;
  return `<slow>${title}</slow> [pause] ${rest.join(" [pause] ")}`;
}

async function speak(line) {
  const response = await fetch("https://api.x.ai/v1/tts", {
    method: "POST",
    headers: { authorization: `Bearer ${key}`, "content-type": "application/json" },
    body: JSON.stringify({
      text: paced(line.text),
      voice_id: line.voice,
      language: "en",
      speed: line.speed,
      output_format: { codec: "mp3", sample_rate: 44100, bit_rate: 128000 },
    }),
  });
  if (!response.ok) {
    const detail = await response.text();
    throw new Error(`tts ${response.status} ${detail.slice(0, 180)}`);
  }
  return Buffer.from(await response.arrayBuffer());
}

async function one(row) {
  const file = join(outDir, `${row.id}.mp3`);
  let last;
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      const audio = await speak(row);
      if (audio.length < 1000) throw new Error(`short audio ${audio.length}`);
      writeFileSync(file, audio);
      return audio.length;
    } catch (error) {
      last = error;
      await new Promise((resolve) => setTimeout(resolve, 500 * attempt));
    }
  }
  throw last;
}

const queue = [...rows];
let done = 0;
async function worker() {
  while (queue.length) {
    const row = queue.shift();
    const bytes = await one(row);
    done += 1;
    console.log(`${done}/${rows.length} ${row.id} ${row.voice} ${bytes}`);
  }
}
await Promise.all([worker(), worker(), worker(), worker()]);
console.log("spoken teachings ready", dirname(join(outDir, "x")));
