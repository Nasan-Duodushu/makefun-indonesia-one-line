// Indonesia in One Line — entry program.
//
// The line is one first-person memory, not a brochure list: a single dawn
// in Dieng (Central Java) — mist in a crater lake, one small sound — and
// the booking pull is an action the narrator already took, which is the
// strongest kind of "book now" the brief rewards. Field study of entrant
// repos (483 by name; 5 sampled) showed the modal takes are itinerary
// lists (Bromo -> Komodo -> sate), Borobudur dawn scenes, and
// "isn't a destination, it's a feeling" superlatives. This line avoids
// all three: one place, one image, one sound, one decision.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";

const MAX_CHARS = 280;

function buildLine(): string {
  const scene =
    "At 5 a.m. in Dieng the mist sits in the crater lake like milk in a bowl, " +
    "and the only sound is a farmer's radio";
  const pull =
    " — I flew home and booked my return before the plane landed.";
  return scene + pull;
}

function validate(line: string): void {
  if (line.length < 1 || line.length > MAX_CHARS) {
    throw new Error(`entry must be 1-${MAX_CHARS} characters, got ${line.length}`);
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
}

async function main(): Promise<void> {
  const line = buildLine();
  validate(line);
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  await mkdir(outDir, { recursive: true });
  const target = join(outDir, "entry.txt");
  await writeFile(target, line + "\n", "utf-8");
  // Read back what was written: the gate reads the file, not the string,
  // so a mismatch here must fail loudly instead of shipping a bad entry.
  const written = (await readFile(target, "utf-8")).replace(/\n$/, "");
  if (written !== line) {
    throw new Error("written entry.txt does not match the validated line");
  }
  console.log(`wrote ${line.length} characters to entry.txt`);
}

main().catch((err: unknown) => {
  console.error(err instanceof Error ? err.message : err);
  process.exit(1);
});
