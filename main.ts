// Cutest Kitten Picture Showdown — entry program.
//
// This program ships one AI-generated kitten picture (entry.png, created
// fresh for this bounty) and copies it to the grading output directory.
// It uses only the Node.js standard library, so it runs in the offline
// grade-time sandbox with no dependencies to install.

import { mkdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const MAX_BYTES = 1048576; // 1 MiB — the bounty gate for /output/entry.png

function main() {
  // The picture lives next to this file in the repo.
  const here = dirname(fileURLToPath(import.meta.url));
  const sourcePath = join(here, "entry.png");

  // The grader sets MAKEFUN_OUTPUT_DIR; fall back to /output.
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.png");

  const picture = readFileSync(sourcePath);

  // Create the output directory (and any parents). Never delete it.
  mkdirSync(outDir, { recursive: true });

  writeFileSync(outPath, picture);

  const written = statSync(outPath);
  if (written.size > MAX_BYTES) {
    throw new Error(
      `entry.png is ${written.size} bytes, over the ${MAX_BYTES} byte limit`,
    );
  }

  console.log(`Wrote ${outPath} (${written.size} bytes)`);
}

main();
