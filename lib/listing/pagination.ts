/**
 * Data-cache TTL used by `unstable_cache` helpers (not page `export const revalidate`).
 * Listing HTML is on-demand-only so Vercel does not time-expire ISR pages.
 */
export const LISTING_REVALIDATE_SECONDS = 2_592_000;

/** Only these pages are indexable and statically generated for listing URLs. */
export const MAX_INDEXED_LISTING_PAGE = 3;

/**
 * Hard cap for `/page/N` listing routes. Higher pages 404 instead of on-demand
 * ISR (crawlers were generating unbounded page variants and driving origin transfer).
 * Deeper browsing uses the client location filters on page 1.
 */
export const MAX_STATIC_LISTING_PAGE = MAX_INDEXED_LISTING_PAGE;

/** Page segments after the first, matching the static listing window. */
export function extraListingPageParams(): string[] {
  return Array.from({ length: MAX_STATIC_LISTING_PAGE - 1 }, (_, index) => String(index + 2));
}

/** Cap link-based pagination so we never point at uncapped `/page/N` routes. */
export function listingStaticTotalPages(totalPages: number): number {
  return Math.min(Math.max(1, totalPages), MAX_STATIC_LISTING_PAGE);
}

export function parsePageParam(page: string | string[] | undefined): number {
  const raw = Array.isArray(page) ? page[0] : page;
  const parsed = Number(raw);
  if (!Number.isFinite(parsed) || parsed < 1) {
    return 1;
  }
  return Math.floor(parsed);
}

/** Pathname without a trailing `/page/N` segment. */
export function listingBasePath(pathname: string): string {
  const base = pathname.replace(/\/page\/\d+$/, '');
  return base.length > 0 ? base : '/';
}

export function listingPageHref(pathname: string, page: number): string {
  const base = listingBasePath(pathname);
  if (page <= 1) {
    return base;
  }
  return `${base}/page/${page}`;
}

export function listingCanonicalPath(basePath: string, page: number): string {
  if (page <= 1) {
    return basePath;
  }
  return `${basePath}/page/${page}`;
}
