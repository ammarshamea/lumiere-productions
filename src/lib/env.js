// Things every component reads from the page itself.

export const root = document.documentElement;

export const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

export const pad = n => String(n).padStart(2, '0');

// Images live in public/assets and are served as they are.
export const asset = name => import.meta.env.BASE_URL + 'assets/' + name;
