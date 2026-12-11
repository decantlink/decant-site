// No tracking: the built site must have no scripts, embeds or third-party loads.
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const banned = [
  [/<script/i, 'script tag'],
  [/<!--/, 'HTML comment'],
  [/<(iframe|embed|object)\b/i, 'embed'],
  [/\b(src|srcset|data)=["']?(https?:)?\/\//i, 'external src'],
  [/<link[^>]+href=["']?(https?:)?\/\//i, 'external link tag'],
  [/@import\s+(url\()?["']?(https?:)?\/\//i, 'external @import'],
  [/url\(["']?(https?:)?\/\//i, 'external url()'],
];

function* walk(dir) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* walk(p);
    else if (/\.(html|css|svg)$/.test(name)) yield p;
  }
}

let bad = 0;
for (const file of walk('dist')) {
  const text = readFileSync(file, 'utf8');
  for (const [re, what] of banned) {
    if (re.test(text)) { console.error(`${file}: ${what}`); bad++; }
  }
}
if (bad) process.exit(1);
