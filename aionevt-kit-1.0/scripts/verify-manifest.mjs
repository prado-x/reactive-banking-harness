import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import path from 'node:path';
const root = fileURLToPath(new URL('../', import.meta.url));
const manifest = JSON.parse(await readFile(path.join(root, 'MANIFEST.json'), 'utf8'));
let checked = 0;
for (const entry of manifest.files) {
  const target = path.resolve(root, entry.path);
  if (!target.startsWith(root) || entry.path.includes('..')) throw new Error('Invalid inventory path');
  const bytes = await readFile(target);
  const actual = createHash('sha256').update(bytes).digest('hex');
  if (bytes.length !== entry.bytes || actual !== entry.sha256) throw new Error('Mismatch: ' + entry.path);
  checked++;
}
console.log(JSON.stringify({checked, status: 'consistent', note: 'File consistency, not independent authenticity.'}, null, 2));
