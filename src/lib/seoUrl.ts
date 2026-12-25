/** Fixed public origin: canonical URLs never depend on the preview host. */
export const SITE_URL = "https://rasolution.io";

export const normalizeRoutePath = (path: string) => path.replace(/\/+$/, "") || "/";

export const getCanonicalUrl = (path: string) => {
  const route = normalizeRoutePath(path);
  return `${SITE_URL}${route === "/" ? "/" : `${route}/`}`;
};