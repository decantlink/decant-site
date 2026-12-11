// Production gate: refuse to build while any policy or support text is unfinished.
// Blocks: `draft: true`, any [bracketed] text (a link `[text](url)` or an escaped `\[` is fine),
// and HTML comments. Run by `npm run build:prod`; preview builds use `npm run build` and skip it.
import { readdirSync, readFileSync } from 'node:fs';

const dirs = ['../src/content/privacy/', '../src/content/support/'];
const checks = [
  [/^draft:\s*true\s*$/m, 'draft marker'],
  [/(?<!\\)\[[^\]\n]*\](?!\()/g, 'bracketed placeholder'],
  [/<!--/, 'HTML comment'],
];

let problems = 0;
for (const d of dirs) {
  const dir = new URL(d, import.meta.url);
  for (const f of readdirSync(dir).filter((n) => n.endsWith('.md'))) {
    const lines = readFileSync(new URL(f, dir), 'utf8').split('\n');
    lines.forEach((line, i) => {
      for (const [re, what] of checks) {
        for (const m of line.matchAll(new RegExp(re.source, re.flags.replace('g', '') + 'g'))) {
          console.error(`${d.slice(3)}${f}:${i + 1}: ${what}: ${m[0]}`);
          problems++;
        }
      }
    });
  }
}
if (problems) {
  console.error(`Release blocked: ${problems} unfinished item(s).`);
  process.exit(1);
}
