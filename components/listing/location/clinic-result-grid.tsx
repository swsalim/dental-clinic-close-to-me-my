import React from 'react';

import type { ListingClinic } from '@/lib/listing/location-filters';

import { LazyAdsArticle } from '@/components/ads/lazy-ads-article';
import { ClinicCard } from '@/components/cards/clinic-card';
import {
  getFeaturedListingCardPlaceholder,
  getFeaturedPartnerCardPlaceholder,
} from '@/components/listing/featured-clinic-spotlight';

export function ClinicResultGrid({
  clinics,
  showSampleCards = false,
  sampleState = '',
  sampleArea,
}: {
  clinics: ListingClinic[];
  showSampleCards?: boolean;
  sampleState?: string;
  sampleArea?: string;
}) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
      {showSampleCards ? (
        <>
          <ClinicCard
            key="featured-placeholder-partner"
            {...getFeaturedPartnerCardPlaceholder(sampleState, sampleArea)}
          />
          <ClinicCard
            key="featured-placeholder-listing"
            {...getFeaturedListingCardPlaceholder(sampleState, sampleArea)}
          />
        </>
      ) : null}
      {clinics.map((clinic, index) => (
        <React.Fragment key={clinic.slug || `${clinic.name}-${index}`}>
          {(index + 1) % 6 === 0 ? <LazyAdsArticle /> : null}
          <ClinicCard
            slug={clinic.slug}
            name={clinic.name}
            address={clinic.address}
            neighborhood={clinic.neighborhood}
            city={clinic.city}
            phone={clinic.phone}
            postalCode={clinic.postalCode}
            state={clinic.state}
            area={clinic.area}
            image={clinic.image}
            rating={clinic.rating}
            isFeatured={clinic.isFeatured}
            hours={clinic.hours}
            specialHours={clinic.specialHours}
            openOnPublicHolidays={clinic.openOnPublicHolidays}
          />
        </React.Fragment>
      ))}
    </div>
  );
}
