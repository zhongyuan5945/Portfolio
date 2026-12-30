import type { Project } from './projects';

const video = 'https://ik.imagekit.io/ZHONGyuan/ZHONGyuan/Dior/Dior%20Fall%202027%20Show.mp4';
const poster = `${video}/ik-thumbnail.jpg`;

export const diorFall2027: Omit<Project, 'images' | 'placeholderImages'> = {
  id: 'dior-fall-2027',
  title: 'Dior — Fall 2027',
  localizedTitle: { fr: 'Dior — Fall 2027', en: 'Dior — Fall 2027', zh: 'Dior — 2027 秋季系列' },
  date: '2026-12-12',
  year: '2026',
  category: 'projets-graphiques',
  subcategory: 'animation',
  client: 'Dior',
  role: { fr: 'Assistant à la mise en couleur', en: 'Color Assistant', zh: '上色助理' },
  type: 'Hand-drawn animation loop',
  localizedType: { fr: 'Animation en boucle dessinée à la main', en: 'Hand-drawn animation loop', zh: '手绘循环动画' },
  imageCount: 0,
  coverImage: poster,
  thumbnailImage: poster,
  coverVideo: { src: video, poster, width: 720, height: 960 },
  description: {
    fr: 'Animation en boucle dessinée à la main pour la collection automne 2027 de Dior, réalisée par Papayep Studio. J’ai participé à la production de ce projet en tant qu’assistant à la mise en couleur.',
    en: 'A hand-drawn animation loop for Dior’s Fall 2027 collection, produced by Papayep Studio. I contributed to the production as a color assistant.',
    zh: '由 Papayep Studio 为 Dior 2027 秋季系列制作的手绘循环动画。我作为上色助理参与了该项目的制作。'
  },
  credits: [
    { roleKey: 'credits.client', people: [{ name: 'Dior', url: 'https://www.instagram.com/dior/' }] },
    { roleKey: 'credits.productionStudio', people: [{ name: 'Papayep Studio', url: 'https://www.instagram.com/papayep_studio/' }] },
    { roleKey: 'credits.graphicDesign', people: [{ name: '@chenghua_yang', url: 'https://www.instagram.com/chenghua_yang/' }] },
    { roleKey: 'credits.animation', people: [
      { name: '@melixanim', url: 'https://www.instagram.com/melixanim/' },
      { name: '@chenghua_yang', url: 'https://www.instagram.com/chenghua_yang/' }
    ] },
    { roleKey: 'credits.colorAssistants', people: [
      { name: '@paradinight', url: 'https://www.instagram.com/paradinight/' },
      { name: '@pierre_zenzius', url: 'https://www.instagram.com/pierre_zenzius/' },
      { name: '@syrae_siyu', url: 'https://www.instagram.com/syrae_siyu/' },
      { name: '@lingbo23333', url: 'https://www.instagram.com/lingbo23333/' },
      { name: '@zhongyuan5945', url: 'https://www.instagram.com/zhongyuan5945/' }
    ] }
  ],
  instagramPosts: [
    'https://www.instagram.com/p/Dg2VWatCL0_/',
    'https://www.instagram.com/reel/Dg2KdPKRPwT/',
    'https://www.instagram.com/p/DgzWHZFCCfl/'
  ]
};
