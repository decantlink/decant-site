// Production gate: refuse to build while any policy file is still marked draft.
import { readdirSync, readFileSync } from 'node:fs';

const dir = new URL('../src/content/privacy/', import.meta.url);
const drafts = readdirSync(dir).filter((f) => /^draft:\s*true\s*$/m.test(readFileSync(new URL(f, dir), 'utf8')));
if (drafts.length) {
  console.error(`Release blocked: still draft: ${drafts.join(', ')}`);
  process.exit(1);
}
