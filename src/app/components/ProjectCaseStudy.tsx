import type { Project } from '../data/projects';
import { getThumbnailUrl } from '../data/media';
import { useLanguage } from '../contexts/LanguageContext';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function ProjectCaseStudy({ projectId, study, onOpen }: {
  projectId: string;
  study: NonNullable<Project['caseStudy']>;
  onOpen: (index: number) => void;
}) {
  const { language } = useLanguage();
  let offset = 0;
  const widths = { full: '', medium: 'max-w-[1000px]', small: 'max-w-[760px]' };
  return (
    <div className="px-8 md:px-12 pb-24 md:pb-32">
      <div className="max-w-[1600px] mx-auto space-y-20 md:space-y-28">
        {study.sections.map((section, sectionIndex) => (
          <section key={section.id} data-case-section={section.id} aria-labelledby={`${projectId}-${section.id}`}>
            <header className="mb-8 md:mb-12 max-w-3xl">
              <h2 id={`${projectId}-${section.id}`} className="text-2xl md:text-3xl tracking-tight">
                {String(sectionIndex + 1).padStart(2, '0')} — {section.title[language]}
              </h2>
              <p className="mt-4 text-base md:text-lg leading-relaxed text-black/60">{section.description[language]}</p>
            </header>
            <div className="space-y-8 md:space-y-12">
              {section.rows.map((row, rowIndex) => {
                const rowOffset = offset;
                offset += row.images.length;
                return (
                  <div key={rowIndex} className={`mx-auto ${widths[row.size]} ${row.layout === 'pair' ? 'grid sm:grid-cols-2 gap-6 md:gap-10 items-start' : ''}`}>
                    {row.images.map((image, imageIndex) => {
                      const index = rowOffset + imageIndex;
                      const gif = /\.gif(?:[?#]|$)/i.test(image.src);
                      return (
                        <button key={image.src} type="button" data-case-image={image.src}
                          onClick={() => onOpen(index)} aria-label={image.alt[language]}
                          className="block w-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-black focus-visible:outline-offset-4">
                          <ImageWithFallback
                            src={getThumbnailUrl(image.src, row.layout === 'pair' ? 960 : 1440)}
                            srcSet={gif ? undefined : [480, 960, 1440, 1920].map((width) => `${getThumbnailUrl(image.src, width)} ${width}w`).join(', ')}
                            sizes={row.layout === 'pair' ? '(min-width: 640px) 46vw, 100vw' : '(min-width: 1700px) 1600px, 94vw'}
                            alt={image.alt[language]} width={image.width} height={image.height}
                            className="block w-full h-auto object-contain"
                            style={{ aspectRatio: `${image.width} / ${image.height}` }}
                            loading={index === 0 ? 'eager' : 'lazy'} decoding="async"
                          />
                        </button>
                      );
                    })}
                  </div>
                );
              })}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
}
