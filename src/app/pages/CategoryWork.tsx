import { useParams, Link } from 'react-router';
import { useMemo } from 'react';
import { Category, getProjectsByCategory, getPhotoSeries, getAnimationProjects, getProjectTitle, getProjectType } from '../data/projects';
import { getVisualArtsCategoryProjects } from '../data/visualArtsCategory';
import { projectImageUrls } from '../data/projectImageData';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n/translations';
import { ImageWithFallback } from '../components/figma/ImageWithFallback';
import { ArrowLeft } from 'lucide-react';
import { getProjectThumbnail } from '../data/portfolio';
import { LoopVideo } from '../components/LoopVideo';

export function CategoryWork() {
  const { category, subcategory } = useParams<{ category: string; subcategory?: string }>();
  const { language } = useLanguage();
  const categoryKey = category as Category;
  const isAnimation = categoryKey === 'projets-graphiques' && subcategory === 'animation';
  const isVisualArts = categoryKey === 'arts-visuels';
  const categoryProjects = isAnimation ? getAnimationProjects()
    : isVisualArts ? getVisualArtsCategoryProjects() : getProjectsByCategory(categoryKey);
  const ProjectHeading = isVisualArts ? 'h3' : 'h2';
  const photoSeries = useMemo(() => getPhotoSeries(), []);
  // Restore the original overview cover drawn from the existing photo pool.
  const photoTileImage = useMemo(() => {
    const images = photoSeries.flatMap(series => [
      ...(projectImageUrls[series.id] ?? []),
      ...(series.shops?.flatMap(shop => shop.images) ?? [])
    ]).filter(Boolean);
    return images.length ? images[Math.floor(Math.random() * images.length)] : undefined;
  }, [photoSeries]);

  if (!categoryKey || !['projets-graphiques', 'arts-visuels', 'univers-ludiques'].includes(categoryKey) || (subcategory && !isAnimation)) {
    return (
      <div className="min-h-screen bg-[#f2f2f2] flex items-center justify-center">
        <div className="text-center">
          <p className="text-2xl mb-8">{t('notFound.title', language)}</p>
          <Link to="/" className="text-black/60 hover:text-black transition-colors">
            {t('work.backToHome', language)}
          </Link>
        </div>
      </div>
    );
  }

  // Different grid layouts based on category
  const getGridClass = () => {
    if (categoryKey === 'univers-ludiques') {
      return 'grid md:grid-cols-4 gap-4 md:gap-6';
    }
    if (categoryKey === 'arts-visuels') {
      return 'grid md:grid-cols-2 gap-8 md:gap-12';
    }
    return 'grid md:grid-cols-3 gap-6 md:gap-10';
  };

  return (
    <div className="min-h-screen bg-[#f2f2f2]">
      {/* Back Button */}
      <section className="pt-32 px-8 md:px-12">
        <div className="max-w-[1600px] mx-auto">
          <Link
            to={isAnimation ? '/work/projets-graphiques' : '/'}
            className="inline-flex items-center gap-2 text-black/50 hover:text-black transition-colors mb-12"
          >
            <ArrowLeft size={20} />
            <span className="text-sm tracking-wide">{isAnimation ? `${t('work.backToCategory', language)} ${t('categories.projets-graphiques.title', language)}` : t('work.backToHome', language)}</span>
          </Link>
        </div>
      </section>

      {/* Category Header */}
      <section className="px-8 md:px-12 pb-20">
        <div className="max-w-[1600px] mx-auto">
          <h1 className="text-5xl md:text-7xl tracking-tight mb-6">
            {isAnimation ? t('portfolio.animation', language) : t(`categories.${categoryKey}.title`, language)}
          </h1>
          <p className="text-lg md:text-xl text-black/60 tracking-tight max-w-2xl">
            {t(`categories.${categoryKey}.description`, language)}
          </p>
          {categoryKey === 'projets-graphiques' && !isAnimation && (
            <Link to="/work/projets-graphiques/animation" className="inline-block mt-6 text-sm text-black/50 hover:text-black transition-colors">
              {t('portfolio.animation', language)}
            </Link>
          )}
        </div>
      </section>

      {/* Projects Grid */}
      <section className="px-8 md:px-12 pb-32">
        <div className="max-w-[1600px] mx-auto">
          <div className={getGridClass()}>
            {categoryProjects.map((project) => (
              <Link
                key={project.id}
                to={`/project/${project.id}`}
                data-project-id={project.id}
                className="group block"
              >
                <div
                  className={`relative bg-white overflow-hidden mb-4 ${
                    categoryKey === 'univers-ludiques' ? 'aspect-square' : 'aspect-[4/3]'
                  }`}
                >
                  {project.coverVideo ? <LoopVideo video={project.coverVideo} title={getProjectTitle(project, language)}
                    className="w-full h-full transition-transform duration-500 group-hover:scale-105" /> : (
                  <ImageWithFallback
                    src={getProjectThumbnail(project)}
                    placeholderSrc={project.thumbnailFallbackImage}
                    alt={getProjectTitle(project, language)}
                    loading="lazy"
                    decoding="async"
                    className={`w-full h-full ${/\.gif(?:[?#]|$)/i.test(getProjectThumbnail(project)) ? 'object-contain' : 'object-cover'} transition-all duration-500 ${
                      categoryKey === 'univers-ludiques'
                        ? 'group-hover:scale-150'
                        : 'group-hover:scale-105'
                    }`}
                  />
                  )}
                </div>
                <div className="space-y-1">
                  <ProjectHeading className={`tracking-tight group-hover:opacity-60 transition-opacity ${
                    categoryKey === 'univers-ludiques' ? 'text-base' : 'text-xl md:text-2xl'
                  }`}>
                    {getProjectTitle(project, language)}
                  </ProjectHeading>
                  <p className="text-xs md:text-sm text-black/50 tracking-tight">
                    {getProjectType(project, language)}
                  </p>
                </div>
              </Link>
            ))}
            {isVisualArts && (
              <Link to="/work/arts-visuels/photo" className="group block">
                <div className="relative bg-white overflow-hidden mb-4 aspect-[4/3]">
                  <ImageWithFallback src={photoTileImage} alt={t('portfolio.photography', language)}
                    loading="lazy" decoding="async"
                    className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-xl md:text-2xl tracking-tight group-hover:opacity-60 transition-opacity">
                    {t('portfolio.photography', language)}
                  </h3>
                  <p className="text-xs md:text-sm text-black/50 tracking-tight">
                    {photoSeries.length} {t('portfolio.series', language)}
                  </p>
                </div>
              </Link>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
