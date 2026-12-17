import { readFileSync } from 'node:fs';

// Astro's data store returns YAML entries sorted by id; this restores the order they are written in the file.
export function fileOrder<T extends { id: string }>(entries: T[], file: string): T[] {
  const ids = [...readFileSync(file, 'utf8').matchAll(/^- id:\s*(\S+)/gm)].map((m) => m[1]);
  return entries.sort((a, b) => ids.indexOf(a.id) - ids.indexOf(b.id));
}
