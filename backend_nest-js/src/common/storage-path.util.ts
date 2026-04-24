import { isAbsolute, resolve } from 'node:path';

/** Relative paths are resolved from `process.cwd()` (run Nest from `backend_nest-js`). */
export function resolveStoragePath(raw: string | undefined): string | null {
  const p = raw?.trim();
  if (!p) return null;
  return isAbsolute(p) ? p : resolve(process.cwd(), p);
}
