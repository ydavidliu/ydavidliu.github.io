/**
 * GitHub Pages project sites are served under /<repo-name>/, so every
 * root-relative public/ asset URL needs that prefix. The deploy workflow
 * sets NEXT_PUBLIC_BASE_PATH to match next.config.ts's basePath; locally
 * (or on a host without a subpath, e.g. a <user>.github.io repo) it's empty.
 */
export const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || '';

export function withBasePath(path: string): string {
  return `${BASE_PATH}${path}`;
}
