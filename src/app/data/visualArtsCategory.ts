import { getProjectsByCategory } from './projects';

// Travaux > Arts visuels only. Homepage curation has its own configuration.
// The existing Photos overview follows these project cards in CategoryWork.
export const visualArtsCategoryProjectOrder = [
  'dessin', 'black-cat', 'jeu-societe', 'dry_bd', 'la-tour'
];

export function getVisualArtsCategoryProjects() {
  const rank = new Map(visualArtsCategoryProjectOrder.map((id, index) => [id, index]));
  return getProjectsByCategory('arts-visuels').sort((a, b) =>
    (rank.get(a.id) ?? rank.size) - (rank.get(b.id) ?? rank.size));
}
