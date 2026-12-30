import type { CSSProperties } from 'react';
import type { LocalizedText } from './projects';
import { bonneAnnee2027 } from './projectImageData';

export interface HomeHeroConfig {
  media: {
    type: 'gif' | 'image' | 'video';
    src: string;
    width: number;
    height: number;
    poster?: string;
    alt: LocalizedText;
  };
  title: LocalizedText;
  prompt: LocalizedText;
  to: string;
  textColor: string;
  showTitle: boolean;
  showPrompt: boolean;
  overlays: {
    greeting: CSSProperties;
    identity: CSSProperties;
    columns: string;
    areas: string;
    mobileAreas: string;
    introductionWidth: string;
    stackedIntroductionWidth?: string;
    introductionAlign: 'start' | 'end';
  };
  gradient: { enabled: boolean; opacity: number; color: string; height: string };
}

// Seasonal artwork only. The name and biography remain in translations.home.
export const homeHero: HomeHeroConfig = {
  media: {
    type: 'gif', src: bonneAnnee2027.src,
    width: bonneAnnee2027.width, height: bonneAnnee2027.height,
    alt: {
      fr: 'Animation du Nouvel An 2027 : un mouton sort d’un carton sur fond jaune.',
      en: 'New Year 2027 animation: a sheep emerges from a cardboard box on a yellow background.',
      zh: '2027 新年动画：绵羊从黄色背景中的纸箱里探出身来。'
    }
  },
  title: { fr: 'Bonne Année 2027', en: 'Happy New Year 2027', zh: '2027 新年快乐' },
  prompt: { fr: 'Découvrir les dessins ↗', en: 'Explore drawings ↗', zh: '查看绘画作品 ↗' },
  to: '/project/dessin',
  textColor: '#171717',
  showTitle: true,
  showPrompt: true,
  overlays: {
    greeting: { top: 'var(--hero-top-inset)', right: 'var(--hero-inset)', textAlign: 'right' },
    identity: { left: 'var(--hero-inset)', right: 'var(--hero-inset)', bottom: 'var(--hero-bottom-inset)' },
    columns: 'minmax(0, 1.5fr) minmax(0, 1fr)',
    areas: '"name introduction"',
    mobileAreas: '"name" "introduction"',
    introductionWidth: '26rem',
    stackedIntroductionWidth: '44rem',
    introductionAlign: 'end'
  },
  gradient: { enabled: false, opacity: 0.16, color: '#ffffff', height: '22%' }
};
