'use server';

import { revalidatePath, revalidateTag } from 'next/cache';

import { revalidateClinicPage } from '@/lib/listing/revalidate-clinic';
import { MAX_STATIC_LISTING_PAGE } from '@/lib/listing/pagination';
import { createServerClient } from '@/lib/supabase';

import { getStateListings } from '@/helpers/states';

async function assertAdmin() {
  const supabase = await createServerClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    throw new Error('Unauthorized');
  }
}

function revalidatePaginatedBase(basePath: string) {
  revalidatePath(basePath, 'page');
  for (let page = 2; page <= MAX_STATIC_LISTING_PAGE; page += 1) {
    revalidatePath(`${basePath}/page/${page}`, 'page');
  }
}

export async function revalidateEditedClinic(input: {
  slug: string;
  previousSlug?: string | null;
  stateSlug?: string | null;
  areaSlug?: string | null;
}) {
  await assertAdmin();
  revalidateClinicPage(input);
}

export async function revalidateAreas() {
  await assertAdmin();
  revalidateTag('areas');
  // Area HTML is path-cached; tags alone do not purge Full Route Cache.
  const states = await getStateListings();
  for (const state of states) {
    revalidatePath(`/${state.slug}`, 'page');
  }
  revalidatePath('/browse', 'page');
}

export async function revalidateStates() {
  await assertAdmin();
  revalidateTag('states');
  revalidateTag('popular-states');
  revalidatePath('/', 'page');
  revalidatePath('/browse', 'page');
  const states = await getStateListings();
  for (const state of states) {
    revalidatePaginatedBase(`/${state.slug}`);
  }
}

export async function revalidateDoctors() {
  await assertAdmin();
  revalidateTag('doctors');
  revalidatePaginatedBase('/dentists');
  const states = await getStateListings();
  for (const state of states) {
    revalidatePaginatedBase(`/${state.slug}/dentists`);
  }
}
