import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import site from './content/site.json' with { type: 'json' };
import team from './content/team.json' with { type: 'json' };
import programmes from './content/programmes.json' with { type: 'json' };
import gallery from './content/gallery.json' with { type: 'json' };

const CONTENT_DIR = path.join(path.dirname(fileURLToPath(import.meta.url)), 'content');

export const CONTENT_FILES = ['site', 'team', 'programmes', 'gallery'];

const bundled = { site, team, programmes, gallery };

export function getContent(name) {
  if (!CONTENT_FILES.includes(name)) return null;
  try {
    // Live read so JSON edits take effect without restarting a long-running server.
    return JSON.parse(fs.readFileSync(path.join(CONTENT_DIR, `${name}.json`), 'utf8'));
  } catch {
    // Bundled fallback for serverless deployments where only traced files are present.
    return bundled[name];
  }
}
