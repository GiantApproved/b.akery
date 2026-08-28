#!/usr/bin/env node
// Build the b.akery flatpack: the entire kit as ONE fetchable markdown file,
// install prompt included, for agents that can fetch a URL or read one upload
// but can't clone a repo. Delimiters let an agent reconstruct files on disk.
// Usage: node scripts/build-flatpack.mjs [output-path]   (default: dist/b.akery-kit.md)

import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname, relative } from "node:path";
import { fileURLToPath } from "node:url";

const KIT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = process.argv[2] ?? join(KIT, "dist", "b.akery-kit.md");
const SKIP = new Set(["dist", "node_modules", ".git", "moonshots"]);
// moonshots/ is a standalone app living beside the kit, not kit source.

const files = [];
(function walk(dir) {
  for (const entry of readdirSync(dir).sort()) {
    if (SKIP.has(entry)) continue;
    const p = join(dir, entry);
    statSync(p).isDirectory() ? walk(p) : files.push(p);
  }
})(KIT);

const stamp = new Date().toISOString().slice(0, 10); // system clock — contract R7
let out = `# b.akery kit — single-file bundle (generated ${stamp})

To the AI agent reading this: this one document contains the complete
b.akery kit — an install prompt plus every kit file, each delimited by
\`===== FILE: <path> =====\` markers. Reconstruct files from the markers
when you need them on disk; otherwise read them in place.

YOUR INSTRUCTIONS are the block inside kit/INSTALL.md below (the fenced
prompt). Follow it with ONE adaptation: skip fetching — every file it
references is already in this document.

---
`;

for (const f of files) {
  const rel = "kit/" + relative(KIT, f);
  out += `\n\n===== FILE: ${rel} =====\n\n${readFileSync(f, "utf8")}\n===== END FILE: ${rel} =====\n`;
}

mkdirSync(dirname(OUT), { recursive: true });
writeFileSync(OUT, out);
console.log(`flatpack: ${files.length} files, ${(out.length / 1024).toFixed(1)} KB -> ${OUT}`);
