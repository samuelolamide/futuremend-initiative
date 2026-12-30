import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const CONTENT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'content');

export const CONTENT_FILES = ['site', 'team', 'programmes', 'gallery'];

export function getContent(name) {
  if (!CONTENT_FILES.includes(name)) return null;
  const file = path.join(CONTENT_DIR, `${name}.json`);
  return JSON.parse(fs.readFileSync(file, 'utf8'));
}
