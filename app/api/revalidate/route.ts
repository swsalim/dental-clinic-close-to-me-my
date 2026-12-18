import { revalidatePath, revalidateTag } from 'next/cache';
import { NextResponse } from 'next/server';

import { revalidateClinicPage } from '@/lib/listing/revalidate-clinic';
import { MAX_STATIC_LISTING_PAGE } from '@/lib/listing/pagination';

import { getStateListings } from '@/helpers/states';

function revalidatePaginatedBase(basePath: string) {
  revalidatePath(basePath, 'page');
  for (let page = 2; page <= MAX_STATIC_LISTING_PAGE; page += 1) {
    revalidatePath(`${basePath}/page/${page}`, 'page');
  }
}

export async function POST(request: Request) {
  const authHeader = request.headers.get('authorization');
  if (authHeader !== `Bearer ${process.env.SUPABASE_REVALIDATE_TOKEN}`) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = (await request.json()) as {
    table?: string;
    slug?: string;
    stateSlug?: string;
    areaSlug?: string;
  };

  if (!body.table) {
    return new Response('No table name provided', { status: 400 });
  }
  if (!['clinics', 'areas', 'states', 'doctors'].includes(body.table)) {
    return new Response('Invalid table name', { status: 400 });
  }

  if (body.table === 'clinics') {
    if (!body.slug) {
      return NextResponse.json({
        revalidated: false,
        reason: 'Clinic updates require slug, and optionally stateSlug and areaSlug.',
      });
    }

    revalidateClinicPage({
      slug: body.slug,
      stateSlug: body.stateSlug,
      areaSlug: body.areaSlug,
    });
  } else if (body.table === 'areas') {
    revalidateTag('areas');
    if (body.stateSlug && body.slug) {
      revalidatePaginatedBase(`/${body.stateSlug}/${body.slug}`);
      revalidatePaginatedBase(`/${body.stateSlug}`);
    }
  } else if (body.table === 'states') {
    revalidateTag('states');
    revalidateTag('popular-states');
    revalidatePath('/', 'page');
    revalidatePath('/browse', 'page');
    if (body.slug) {
      revalidatePaginatedBase(`/${body.slug}`);
    } else {
      const states = await getStateListings();
      for (const state of states) {
        revalidatePaginatedBase(`/${state.slug}`);
      }
    }
  } else if (body.table === 'doctors') {
    revalidateTag('doctors');
    revalidatePaginatedBase('/dentists');
    if (body.stateSlug) {
      revalidatePaginatedBase(`/${body.stateSlug}/dentists`);
    }
  }

  return NextResponse.json({ revalidated: true, now: Date.now() });
}
