import { revalidatePath, revalidateTag } from 'next/cache';

import { MAX_STATIC_LISTING_PAGE } from '@/lib/listing/pagination';

function revalidateListingPages(basePath: string) {
  revalidatePath(basePath, 'page');
  for (let page = 2; page <= MAX_STATIC_LISTING_PAGE; page += 1) {
    revalidatePath(`${basePath}/page/${page}`, 'page');
  }
}

/**
 * Refresh one clinic and the listing pages that include it.
 * Does not touch the shared `clinics` tag, which would rebuild the directory.
 * Not a Server Action: callers must already be authenticated.
 */
export function revalidateClinicPage(input: {
  slug: string;
  previousSlug?: string | null;
  stateSlug?: string | null;
  areaSlug?: string | null;
}) {
  const slugs = [...new Set([input.slug, input.previousSlug].filter(Boolean))] as string[];

  for (const slug of slugs) {
    revalidateTag(`clinic-${slug}`);
    revalidatePath(`/place/${slug}`, 'page');
  }

  if (input.stateSlug) {
    // Location catalog + hub data for this state only (not the shared `clinics` tag).
    revalidateTag(`state-${input.stateSlug}`);
    revalidateListingPages(`/${input.stateSlug}`);
    if (input.areaSlug) {
      revalidateListingPages(`/${input.stateSlug}/${input.areaSlug}`);
    }
  }
}
