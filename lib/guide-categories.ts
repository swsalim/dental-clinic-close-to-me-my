export type GuideCategory = {
  id: string;
  title: string;
  description: string;
  slugs: string[];
};

/** Stable groups for the guides index, homepage, and navigation. */
export const guideCategories: GuideCategory[] = [
  {
    id: 'finding-a-clinic',
    title: 'Finding a clinic',
    description:
      'Compare a listing, a nearby clinic, public or private care, fees, and a first visit for a child.',
    slugs: [
      'the-complete-guide-to-finding-and-comparing-a-dental-clinic',
      'how-to-find-a-nearby-dentist-clinic-that-fits-your-needs',
      'dental-clinic-open-now-common-questions-about-urgent-visits',
      'dental-clinic-ratings-checklist',
      'government-vs-private-dental-clinic-malaysia',
      'affordable-dental-care-malaysia-what-affects-price',
      'childrens-dental-clinic-malaysia-first-visit',
    ],
  },
  {
    id: 'braces-and-retainers',
    title: 'Braces and retainers',
    description: 'Compare braces and clear aligners, then wax, elastics, and retainers.',
    slugs: [
      'braces-options-compared',
      'clear-aligners-vs-braces-malaysia',
      'conventional-vs-self-ligating-braces',
      'dental-wax-for-braces',
      'braces-elastics',
      'teeth-retainer',
    ],
  },
  {
    id: 'tooth-and-gum-care',
    title: 'Tooth and gum care',
    description: 'Plaque, scaling, stains, sensitivity, decay, and extra teeth.',
    slugs: [
      'plaque-on-teeth',
      'dental-scaling-and-polishing-malaysia',
      'teeth-stains',
      'sensitive-teeth',
      'dental-caries-questions',
      'supernumerary-teeth',
    ],
  },
  {
    id: 'treatment-and-scans',
    title: 'Treatment and scans',
    description: 'Whitening, crowns, implants, and the questions to ask before a scan.',
    slugs: [
      'teeth-whitening-malaysia-who-may-do-it',
      'crown-teeth',
      'dental-implant-vs-restorative-care',
      'cbct-dental-scan-questions',
    ],
  },
];

export function guideCategoryHref(id: string): string {
  return `/guides#${id}`;
}
