import type { CSSProperties } from 'react';
import { Link } from 'react-router';
import { homeHero, type HomeHeroConfig } from '../data/homeHero';
import { useLanguage } from '../contexts/LanguageContext';
import { t } from '../i18n/translations';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { LoopVideo } from './LoopVideo';
import '../../styles/home-hero.css';

export function HomeHero({ config = homeHero }: { config?: HomeHeroConfig }) {
  const { language } = useLanguage();
  const { media, overlays } = config;
  const style = {
    '--hero-text': config.textColor,
    '--hero-columns': overlays.columns,
    '--hero-areas': overlays.areas,
    '--hero-mobile-areas': overlays.mobileAreas,
    '--hero-introduction-width': overlays.introductionWidth,
    '--hero-stacked-introduction-width': overlays.stackedIntroductionWidth ?? '44rem',
    '--hero-introduction-align': overlays.introductionAlign
  } as CSSProperties;

  return (
    <section className="home-hero px-6 sm:px-8 md:px-12" aria-labelledby="home-hero-name" style={style}>
      <div className="home-hero-shell max-w-[1600px] mx-auto">
        <div className="home-hero-stage">
          <div className="home-hero-identity" style={overlays.identity}>
            <h1 id="home-hero-name" className="home-hero-name">{t('home.title', language)}</h1>
            <p className="home-hero-introduction">
              <span className="home-hero-subtitle">{t('home.subtitle', language)}</span>{' '}
              <span className="home-hero-description">{t('home.description', language)}</span>
            </p>
          </div>
          <Link to={config.to} className="home-hero-link"
            aria-labelledby={`home-hero-name${config.showTitle ? ' home-hero-artwork-title' : ''}`}
            aria-describedby={config.showPrompt ? 'home-hero-prompt' : undefined}>
            <div className="home-hero-media" style={{ aspectRatio: `${media.width} / ${media.height}` }}>
              {media.type === 'video' ? (
                <LoopVideo video={{ src: media.src, poster: media.poster ?? `${media.src}/ik-thumbnail.jpg`, width: media.width, height: media.height }}
                  title={media.alt[language]} className="home-hero-image" />
              ) : (
                <ImageWithFallback src={media.src} alt={media.alt[language]} width={media.width} height={media.height}
                  loading="eager" {...{ fetchpriority: 'high' }} decoding="async" className="home-hero-image" />
              )}
              {config.gradient.enabled && <div aria-hidden="true" className="home-hero-gradient" style={{
                height: config.gradient.height, opacity: config.gradient.opacity,
                backgroundImage: `linear-gradient(to top, ${config.gradient.color}, transparent)`
              }} />}
            </div>
            {(config.showTitle || config.showPrompt) && <div className="home-hero-greeting" style={overlays.greeting}>
              {config.showTitle && <h2 id="home-hero-artwork-title" className="home-hero-artwork-title">{config.title[language]}</h2>}
              {config.showPrompt && <p id="home-hero-prompt" className="home-hero-prompt">{config.prompt[language]}</p>}
            </div>}
          </Link>
        </div>
      </div>
    </section>
  );
}
