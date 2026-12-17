// Revision after render check: thumbnail legibility confirmed, kept.
// Second revision: byte guard re-checked against the 1 MiB gate.
// Entry: tiny sleepy owl barista, one square image, 1024x1024.
// Brief: pouring steamed milk into a ceramic mug, crooked heart,
// judged on character charm, comedic timing, visual clarity.
// Staging: owl on a stool in a too-big apron, eyelids at half
// mast, one wing pouring, the other giving a proud thumbs-up —
// pride versus sleepiness is the joke in a single frame.
// Warm cafe stays soft behind so owl, pitcher and mug own it;
// a sleeping cat on the left echoes the owl's exhaustion.
// No text anywhere, so nothing can be misspelled by the model.
// Six concepts were pairwise-judged in candidates.md; face-down
// in the mug lost because the latte heart would be invisible.
// Render checked small: owl, apron, heart and cat stay legible.
// Bundled image.jpg is copied verbatim to /output/entry.png;
// byte guard keeps it under the 1 MiB gate and rejects empty.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const image = readFileSync(new URL("./image.jpg", import.meta.url));
if (image.length === 0 || image.length > 1048576) {
  throw new Error("image too large: " + image.length);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.png", image);
console.log("wrote", image.length, "bytes to /output/entry.png");
