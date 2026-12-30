import { getAllProjectsByCategory, type Category, type Project } from './projects';
import { getSortedVideoReferences, type VideoReference } from './videoReferences';
import { homepageGalleryPresets, type HomepageGalleryConfig } from './homepageGallery';
import { getCachedVideoTitle } from './videoTitles';
import { homepageCuration, getHomepageOrder, type HomepageCuration } from './homepageCuration';

export type PortfolioCategory = Category | 'creations-video';

export const categoryOrder: PortfolioCategory[] = [
  'projets-graphiques', 'arts-visuels', 'univers-ludiques', 'creations-video'
];

export interface ProjectCardEntry {
  id: string;
  kind: 'project' | 'shop' | 'video';
  title: string;
  localizedTitle?: Project['localizedTitle'];
  to: string;
  thumbnail: string;
  thumbnailFallback?: string;
  featuredImages?: Project['featuredImages'];
  type?: string;
  localizedType?: Project['localizedType'];
  coverVideo?: Project['coverVideo'];
  year?: string;
  parentId?: string;
  video?: VideoReference;
}

export interface PortfolioGroup {
  id: string;
  title?: string;
  titleKey?: string;
  description?: { fr: string; en: string; zh: string };
  countLabelKey?: string;
  overviewTo?: string;
  browseTo?: string;
  layout: 'grid' | 'carousel' | 'video-pages' | 'video-thumbnails';
  homepageGallery?: HomepageGalleryConfig;
  homepageCuration?: HomepageCuration;
  entries: ProjectCardEntry[];
}

export function getProjectThumbnail(project: Project): string {
  return project.thumbnailImage
    ?? project.images?.find((url) => !/\.gif(?:\?|$)/i.test(url))
    ?? project.coverImage;
}

export function getVideoEntry(video: VideoReference): ProjectCardEntry {
  return {
    id: video.id, kind: 'video', title: getCachedVideoTitle(video),
    to: `/video-references?video=${encodeURIComponent(video.id)}#video-player`,
    thumbnail: video.thumbnail, type: video.platform,
    year: video.publishedAt.slice(0, 4), video
  };
}

export function getPortfolioGroups(category: PortfolioCategory): PortfolioGroup[] {
  if (category === 'creations-video') {
    return [{ id: category, layout: 'video-thumbnails', homepageGallery: homepageGalleryPresets.video, countLabelKey: 'portfolio.videos', entries: getSortedVideoReferences().map(getVideoEntry) }];
  }

  const projects = getAllProjectsByCategory(category);
  const groups: PortfolioGroup[] = [];
  const projectEntry = (project: Project): ProjectCardEntry => ({
    id: project.id, kind: 'project', title: project.title,
    to: `/project/${project.id}`, thumbnail: getProjectThumbnail(project),
    thumbnailFallback: project.thumbnailFallbackImage,
    featuredImages: project.featuredImages,
    type: project.type, year: project.year,
    localizedTitle: project.localizedTitle, localizedType: project.localizedType, coverVideo: project.coverVideo
  });
  const appendProjects = (items: Project[], groupTitle?: string, groupIdentity?: Pick<PortfolioGroup, 'id' | 'titleKey'>) => {
    let current: PortfolioGroup | undefined;
    for (const project of items) {
      if (project.shops?.length) {
        current = undefined;
        groups.push({
          id: project.id, title: project.title, overviewTo: `/project/${project.id}`, layout: 'carousel', countLabelKey: 'portfolio.shops',
          homepageGallery: homepageGalleryPresets.print,
          entries: project.shops.map((shop) => ({
            id: `${project.id}:${shop.id}`, kind: 'shop', parentId: project.id,
            title: shop.name,
            to: `/project/${project.id}?shop=${encodeURIComponent(shop.id)}`,
            thumbnail: shop.thumbnailImage ?? shop.images[0] ?? project.coverImage,
            type: project.type, year: shop.year
          }))
        });
      } else {
        if (!current) {
          const photoGroupCount = groups.filter((group) => group.id.startsWith('photos')).length;
          current = {
            id: groupTitle ? (photoGroupCount ? `photos-${photoGroupCount}` : 'photos') : `${category}-${groups.length}`,
            title: groupTitle, layout: groupTitle ? 'carousel' : 'grid', entries: [],
            homepageGallery: groupTitle ? homepageGalleryPresets.photography : undefined,
            titleKey: groupTitle ? undefined : (category === 'arts-visuels' ? 'portfolio.drawingAndComics' : 'portfolio.independentProjects'),
            countLabelKey: groupTitle ? 'portfolio.series' : 'portfolio.works',
            ...groupIdentity
          };
          groups.push(current);
        }
        current.entries.push(projectEntry(project));
      }
    }
  };

  if (category === 'projets-graphiques') {
    // Partition the already sorted projects before rendering so groups cannot interleave.
    const animation = projects.filter((project) => project.subcategory === 'animation');
    const print = projects.filter((project) => project.subcategory === 'print');
    const otherProjects = projects.filter((project) => project.subcategory !== 'animation' && project.subcategory !== 'print');
    appendProjects(animation, undefined, { id: 'animation', titleKey: 'portfolio.animation' });
    const animationGroup = groups.find((group) => group.id === 'animation');
    if (animationGroup) animationGroup.browseTo = '/work/projets-graphiques/animation';
    groups.push({ id: 'impression', titleKey: 'portfolio.print', layout: 'grid', homepageGallery: homepageGalleryPresets.print, entries: print.map(projectEntry) });
    appendProjects(otherProjects.filter((project) => project.shops?.length));
    appendProjects(otherProjects.filter((project) => !project.shops?.length), undefined,
      { id: 'independent-projects', titleKey: 'portfolio.independentProjects' });
  } else if (category === 'arts-visuels') {
    groups.push({ id: 'drawing-and-comics', titleKey: 'portfolio.drawingAndComics', layout: 'grid',
      countLabelKey: 'portfolio.works', entries: projects.filter(project => project.subcategory !== 'photo').map(projectEntry) });
    groups.push({ id: 'photos', titleKey: 'portfolio.photography', layout: 'grid',
      countLabelKey: 'portfolio.series', entries: projects.filter(project => project.subcategory === 'photo').map(projectEntry) });
  } else if (category === 'univers-ludiques') {
    appendProjects(projects, undefined, { id: 'games', titleKey: 'portfolio.independentProjects' });
  } else {
    appendProjects(projects.filter((project) => project.subcategory === 'photo'), 'Photos');
    appendProjects(projects.filter((project) => project.subcategory !== 'photo'));
  }
  return groups.map(group => {
    const curation = homepageCuration[group.id];
    return { ...group, homepageCuration: curation,
      homepageGallery: curation?.gallery ?? group.homepageGallery,
      entries: getHomepageOrder(group.entries, curation?.firstProjectIds) };
  });
}
