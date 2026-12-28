export const BASE = import.meta.env.BASE_URL;

export const HREF = {
  about: BASE,
  projects: `${BASE}projects/`,
  blog: `${BASE}blog/`,
  contact: `${BASE}#contact`,
};

export const postHref = (id: string) => `${BASE}blog/${id}/`;

export function parseRoute(pathname: string) {
  const [first, second] = pathname.slice(BASE.length).split('/').filter(Boolean);
  if (first === 'projects') return { page: 'projects' as const };
  if (first === 'blog') return { page: 'blog' as const, postId: second };
  return { page: 'home' as const };
}
