import React from 'react';

import { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import { ArrowRight as ArrowRightIcon } from '@phosphor-icons/react/dist/ssr';

import { siteConfig } from '@/config/site';

import { getStateMetadataBySlugCached } from '@/lib/data';
import {
  listingCanonicalPath,
  listingStaticTotalPages,
  MAX_INDEXED_LISTING_PAGE,
  MAX_STATIC_LISTING_PAGE,
} from '@/lib/listing/pagination';
import {
  isUnavailableListingPage,
  listingMetaTitle,
  listingRobots,
  listingTotalPages,
  paginatedDescription,
  paginatedTitle,
} from '@/lib/listing/page-title';
import { stateDentistsCopy } from '@/lib/listing/state-dentists-copy';
import { MEDIA } from '@/lib/media-sizes';
import { absoluteUrl, getPagination } from '@/lib/utils';
import { cn } from '@/lib/utils';

import { getDoctorsByState } from '@/helpers/doctors';

import { AffiliateAd } from '@/components/ads/affiliate-ad';
import { LazyAdsArticle } from '@/components/ads/lazy-ads-article';
import { DoctorCard } from '@/components/cards/doctor-card';
import BreadcrumbJsonLd from '@/components/structured-data/breadcrumb-json-ld';
import WebPageJsonLd from '@/components/structured-data/web-page-json-ld';
import Breadcrumb from '@/components/ui/breadcrumb';
import Container from '@/components/ui/container';
import { Pagination } from '@/components/ui/pagination';
import Prose from '@/components/ui/prose';
import { Wrapper } from '@/components/ui/wrapper';

type StateDentistsListingProps = {
  state: string;
  currentPage: number;
};

export async function generateStateDentistsListingMetadata(
  state: string,
  currentPage: number,
): Promise<Metadata> {
  const [stateData, doctorsResult] = await Promise.all([
    getStateMetadataBySlugCached(state),
    getDoctorsByState(state, 1, 0),
  ]);

  if (!stateData) {
    console.error(`[DentistsByStatePage] State not found: "${state}"`);
    notFound();
  }

  const totalDoctors = doctorsResult.count || 0;
  const copy = stateDentistsCopy(totalDoctors, stateData.name);
  // Must match the per-page limit used by StateDentistsListing.
  const perPage = 20;
  if (isUnavailableListingPage(currentPage, totalDoctors, perPage, MAX_STATIC_LISTING_PAGE)) {
    notFound();
  }
  const title = paginatedTitle(
    copy.title,
    currentPage,
    listingStaticTotalPages(listingTotalPages(totalDoctors, perPage)),
  );
  const description = paginatedDescription(copy.description, currentPage, {
    perPage,
    totalItems: totalDoctors,
    noun: 'dentists',
  });
  const url = absoluteUrl(listingCanonicalPath(`/${state}/dentists`, currentPage));


  return {
    title: listingMetaTitle(title, currentPage),
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title,
      description,
      url,
      images: [
        {
          url: siteConfig.openGraph.image,
          width: siteConfig.openGraph.width,
          height: siteConfig.openGraph.height,
          alt: title,
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      title,
      description,
      card: 'summary_large_image',
      creator: siteConfig.creator,
      images: [
        {
          url: siteConfig.openGraph.image,
          width: siteConfig.openGraph.width,
          height: siteConfig.openGraph.height,
          alt: title,
        },
      ],
    },
    robots: listingRobots(currentPage, copy.index, MAX_INDEXED_LISTING_PAGE),
  };
}

export async function StateDentistsListing({ state, currentPage }: StateDentistsListingProps) {
  const limit = 20;
  const { from } = getPagination(currentPage, limit);

  // Fetch state metadata and doctors data in parallel
  const [stateData, doctorsResult] = await Promise.all([
    getStateMetadataBySlugCached(state),
    getDoctorsByState(state, limit, from),
  ]);

  if (!stateData) {
    console.error(`[DentistsByStatePage] State not found at runtime: "${state}"`);
    notFound();
  }

  const doctors = doctorsResult.data;
  const totalDoctors = doctorsResult.count || 0;
  const totalPages = listingStaticTotalPages(Math.ceil(totalDoctors / limit));

  if (
    isUnavailableListingPage(currentPage, totalDoctors, limit, MAX_STATIC_LISTING_PAGE) ||
    (currentPage > totalPages && totalPages > 0)
  ) {
    notFound();
  }

  const featuredDoctors = doctors.filter((doctor) => doctor.is_featured);

  const breadcrumbItems = [
    {
      name: 'Dentists',
      url: '/dentists',
    },
    {
      name: stateData.name,
    },
  ];

  const JSONLDbreadcrumbs = [
    {
      item: `${process.env.NEXT_PUBLIC_BASE_URL}`,
      name: 'Home',
      position: '1',
    },
    {
      item: `${process.env.NEXT_PUBLIC_BASE_URL}/dentists`,
      name: 'Dentists',
      position: '2',
    },
    {
      item: absoluteUrl(`/${state}/dentists`),
      name: stateData.name,
      position: '3',
    },
  ];

  // TODO: add JSON-LD list items for dentists
  const JSONLDlistItems = doctors?.map((doctor, index) => ({
    '@type': 'ListItem',
    name: doctor.name,
    url: absoluteUrl(`/dentist/${doctor.slug}`),
    position: `${from + index + 1}`,
  }));

  const addListItemsJsonLd = () => {
    return {
      __html: `{
        "@context": "https://schema.org",
        "@type": "ItemList",
        "name": "Dentists in ${stateData.name}",
        "description": "Discover dentists in ${stateData.name}. Browse by city or clinic to find a dentist near you.",
        "itemListElement": ${JSON.stringify(JSONLDlistItems)}
      }`,
    };
  };

  const title = `Dentists in ${stateData.name}`;
  const { description } = stateDentistsCopy(totalDoctors, stateData.name);

  return (
    <>
      <WebPageJsonLd
        description={description}
        id={`/${state}/dentists`}
        reviewedBy={process.env.NEXT_PUBLIC_SCHEMA_REVIEWER}
      />
      <BreadcrumbJsonLd itemListElements={JSONLDbreadcrumbs} />
      <script
        id="dentist-list-jsonld"
        type="application/ld+json"
        dangerouslySetInnerHTML={addListItemsJsonLd()}
      />
      <Wrapper>
        <Container>
          <div className="flex min-w-0 flex-1 flex-col gap-y-6 md:gap-y-12">
            <Breadcrumb items={breadcrumbItems} />

            <Prose>
              <h1 className="text-balance font-display text-4xl font-black">{title}</h1>
              <p className="text-balance text-lg font-medium text-gray-600 dark:text-gray-400">
                {totalDoctors > 0
                  ? `Discover ${totalDoctors} dentists in ${stateData.name}. Browse by city or clinic to find a dentist near you.`
                  : `Browse dentists in ${stateData.name}. Find a dentist by city or clinic.`}
              </p>
            </Prose>

            <div className="space-y-8">
              {/* Featured Dentists */}
              {featuredDoctors.length > 0 && (
                <section>
                  <h2 className="mb-6 font-display text-2xl font-semibold">
                    Featured Dentists in {stateData.name}
                  </h2>
                  <div className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:grid-cols-4">
                    {featuredDoctors.slice(0, 6).map((doctor) => (
                      <DoctorCard key={doctor.id} doctor={doctor} />
                    ))}
                  </div>
                </section>
              )}

              {/* All Dentists */}
              <section>
                {doctors.length > 0 ? (
                  <h2 className="mb-6 text-balance font-display text-xl font-bold md:text-2xl">
                    All Dentists in {stateData.name} ({totalDoctors})
                  </h2>
                ) : null}
                {doctors.length > 0 ? (
                  <>
                    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
                      {doctors.map((doctor, index) => (
                        <React.Fragment key={doctor.id}>
                          {index === 5 && (
                            <div className="flex flex-col items-center justify-center gap-2 text-center">
                              <AffiliateAd>
                                <a
                                  href="https://invl.me/clnlab2"
                                  className="hover:!border-b-transparent"
                                  target="_blank"
                                  rel="nofollow noopener noreferrer"
                                >
                                  <Image
                                    src="/images/total-image-2.jpg"
                                    alt="Total Image"
                                    width={MEDIA.adGrid.width}
                                    height={MEDIA.adGrid.height}
                                    priority
                                    quality={85}
                                    sizes={MEDIA.adGrid.sizes}
                                    className="m-0 h-auto w-full object-cover"
                                    style={{
                                      objectPosition: 'center center',
                                    }}
                                  />
                                </a>
                              </AffiliateAd>
                            </div>
                          )}
                          {index !== 5 && (index + 1) % 6 == 0 && <LazyAdsArticle />}
                          <DoctorCard doctor={doctor} />
                        </React.Fragment>
                      ))}
                    </div>
                    <Pagination currentPage={currentPage} totalPages={totalPages} />
                  </>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-y-4 py-12">
                    <h3 className="text-balance font-display text-xl font-semibold">
                      No dentists found in {stateData.name}
                    </h3>
                    <p className="text-balance text-gray-600 dark:text-gray-400">
                      We couldn&apos;t find any dentists in {stateData.name} at the moment.
                    </p>
                    <div className="flex flex-col gap-y-2 md:flex-row md:gap-x-3">
                      <Link
                        href="/dentists"
                        className={cn(
                          'inline-flex items-center gap-x-2 text-blue-600 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300',
                        )}
                        prefetch={false}
                      >
                        Browse all dentists
                        <ArrowRightIcon weight="duotone" className="h-4 w-4" />
                      </Link>
                    </div>
                  </div>
                )}
              </section>
            </div>
          </div>
        </Container>
      </Wrapper>
    </>
  );
}
