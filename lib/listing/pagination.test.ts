import assert from 'node:assert/strict';
import { describe, it } from 'node:test';

import { isUnavailableListingPage } from './page-title';
import {
  extraListingPageParams,
  listingStaticTotalPages,
  MAX_STATIC_LISTING_PAGE,
  parsePageParam,
} from './pagination';

describe('listing pagination caps', () => {
  it('only prebuilds pages 2..MAX_STATIC', () => {
    assert.deepEqual(
      extraListingPageParams(),
      Array.from({ length: MAX_STATIC_LISTING_PAGE - 1 }, (_, i) => String(i + 2)),
    );
  });

  it('clamps link pagination to the static window', () => {
    assert.equal(listingStaticTotalPages(1), 1);
    assert.equal(listingStaticTotalPages(MAX_STATIC_LISTING_PAGE), MAX_STATIC_LISTING_PAGE);
    assert.equal(listingStaticTotalPages(50), MAX_STATIC_LISTING_PAGE);
  });

  it('404s pages beyond the static cap even when data remains', () => {
    assert.equal(isUnavailableListingPage(MAX_STATIC_LISTING_PAGE + 1, 500, 20, MAX_STATIC_LISTING_PAGE), true);
    assert.equal(isUnavailableListingPage(2, 500, 20, MAX_STATIC_LISTING_PAGE), false);
    assert.equal(isUnavailableListingPage(2, 5, 20, MAX_STATIC_LISTING_PAGE), true);
  });

  it('parses page params safely', () => {
    assert.equal(parsePageParam('3'), 3);
    assert.equal(parsePageParam(['2']), 2);
    assert.equal(parsePageParam('nope'), 1);
    assert.equal(parsePageParam(undefined), 1);
  });
});
