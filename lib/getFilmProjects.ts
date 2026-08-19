import fs from 'fs';
import path from 'path';
import { FILM_PROJECTS, FilmProject } from '@/lib/data';

const FILM_METADATA_MAP: Record<string, FilmProject> = Object.fromEntries(
  FILM_PROJECTS.map((project) => [project.prefix, project])
);

// Extract a prefix from a filename (e.g. "sitcom-pilot-01.png" -> "sitcom-pilot").
function extractPrefix(filename: string): string {
  const nameWithoutExt = filename.replace(/\.[^/.]+$/, '');
  const match = nameWithoutExt.match(/^(.*?)-\d+$/);
  return match ? match[1] : nameWithoutExt;
}

// Format a prefix into a readable title (e.g. "my-cool-project" -> "MY COOL PROJECT").
function formatTitleFromPrefix(prefix: string): string {
  return prefix.replace(/-/g, ' ').toUpperCase();
}

/**
 * Groups stills on disk into film projects, matching filename prefixes to
 * the metadata in lib/data.ts and falling back to a generic entry for any
 * new stills that don't have metadata configured yet. Runs at build time
 * (via next build) instead of per-request, since a static export has no
 * server to run this on later.
 */
export function getFilmProjects(): FilmProject[] {
  const stillsDir = path.join(process.cwd(), 'public', 'david-liu-cinematography-stills');
  let files: string[] = [];

  if (fs.existsSync(stillsDir)) {
    files = fs.readdirSync(stillsDir).filter((file) => {
      const ext = path.extname(file).toLowerCase();
      return ['.png', '.jpg', '.jpeg', '.webp'].includes(ext);
    });
  }

  const groupedStills: Record<string, string[]> = {};

  for (const file of files) {
    const matchingKey = Object.keys(FILM_METADATA_MAP).find((key) =>
      file.startsWith(key)
    ) || extractPrefix(file);

    if (!groupedStills[matchingKey]) {
      groupedStills[matchingKey] = [];
    }
    groupedStills[matchingKey].push(`/david-liu-cinematography-stills/${file}`);
  }

  for (const key in groupedStills) {
    groupedStills[key].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  }

  const configuredKeys = Object.keys(FILM_METADATA_MAP);
  const discoveredKeys = Object.keys(groupedStills).filter((k) => !configuredKeys.includes(k));
  const allKeys = [...configuredKeys, ...discoveredKeys];

  return allKeys
    .map((key, index) => {
      const meta = FILM_METADATA_MAP[key];
      const stills = groupedStills[key] || [];

      if (meta) {
        return { ...meta, stills };
      }

      const formattedNumber = String(index + 1).padStart(2, '0');
      return {
        id: key,
        prefix: key,
        number: formattedNumber,
        title: formatTitleFromPrefix(key),
        category: 'Cinematography',
        year: `${new Date().getFullYear()}`,
        role: 'Cinematographer',
        stills,
        description: `Cinematography stills for ${formatTitleFromPrefix(key)}.`,
      };
    })
    .filter((proj) => proj.stills.length > 0);
}
