import { homepageGalleryPresets, type HomepageGalleryConfig, type HomepageGalleryLayout } from './homepageGallery';

export interface HomepageCuration {
  // Order, emphasis, grid geometry and reveal counts are separate choices.
  firstProjectIds?: string[];
  featuredProjectIds?: string[];
  featureSpan?: { columns: number; rows: number };
  layoutVariant?: HomepageGalleryLayout;
  gallery?: HomepageGalleryConfig;
}

// Homepage only: category pages continue to use the original project dates.
// Cover resources (including Isshin's composite) remain on the existing data.
export const homepageCuration: Record<string, HomepageCuration> = {
  animation: { featuredProjectIds: ['dior-night-in-color'], layoutVariant: 'curated-grid' },
  impression: { featuredProjectIds: ['isshin-ramen'], gallery: homepageGalleryPresets.print },
  'independent-projects': { gallery: homepageGalleryPresets.independent },
  'drawing-and-comics': {
    firstProjectIds: ['black-cat'], featuredProjectIds: ['black-cat'], layoutVariant: 'curated-grid'
  },
  photos: {
    firstProjectIds: ['photo-enfants-musee', 'photo-jardin'],
    featuredProjectIds: ['photo-enfants-musee', 'photo-jardin'],
    featureSpan: { columns: 2, rows: 1 }, gallery: homepageGalleryPresets.photography
  },
  games: { featuredProjectIds: ['debond'], gallery: homepageGalleryPresets.games }
};

export function getHomepageOrder<T extends { id: string }>(entries: T[], firstIds: string[] = []): T[] {
  const first = new Set(firstIds);
  const byId = new Map(entries.map(entry => [entry.id, entry]));
  return [...first].flatMap(id => byId.has(id) ? [byId.get(id)!] : [])
    .concat(entries.filter(entry => !first.has(entry.id)));
}
