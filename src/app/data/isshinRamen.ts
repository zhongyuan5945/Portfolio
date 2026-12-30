import type { Project, ProjectCaseImage } from './projects';

const base = 'https://ik.imagekit.io/ZHONGyuan/ZHONGyuan/Impression/';
const image = (name: string, width: number, height: number, fr: string, en: string, zh: string, fullSize = false): ProjectCaseImage => {
  const src = `${base}${name}`;
  return { src, width, height, alt: { fr, en, zh }, ...(fullSize ? { fullSizeSrc: `${src}?tr=w-3200,q-95` } : {}) };
};

const hours = image('time_isshin.gif', 1000, 1200,
  'Horaires d’ouverture et lettrage sur la vitrine d’Isshin Ramen, animation',
  'Animated opening hours and window lettering for Isshin Ramen',
  'Isshin Ramen 营业时间表及玻璃橱窗刻字动态展示');
const flyerFront = image('isshin_A6_20261214_v2.2_1.png', 2481, 3497,
  'Recto du flyer A6 : identité, ramen et offre promotionnelle', 'A6 flyer front: identity, ramen and promotional offer', 'A6 广告单正面：品牌、拉面及优惠信息');
const flyerBack = image('isshin_A6_20261214_v2.2_2.png', 2481, 3497,
  'Verso du flyer A6 : photographies des plats et horaires', 'A6 flyer back: food photographs and opening hours', 'A6 广告单背面：菜品照片及营业时间');
const flyerMockup = image('isshin_A6_Flyer_1.png', 2000, 1500,
  'Mise en situation des deux faces du flyer A6', 'Mockup of both sides of the A6 flyer', 'A6 广告单正反面的应用效果');
const cardFront = image('isshin_85x55mm2mm_20261220_v1_1.png', 2103, 1394,
  'Recto de la carte 85 × 55 mm : remerciement et illustration de ramen', '85 × 55 mm card front: thank-you message and ramen illustration', '85 × 55 mm 好评卡正面：感谢信息及拉面插画');
const cardBack = image('isshin_85x55mm2mm_20261220_v1_2.png', 2103, 1394,
  'Verso de la carte 85 × 55 mm invitant à laisser un avis', '85 × 55 mm card back inviting customer reviews', '85 × 55 mm 好评卡背面：顾客评价引导');
const cardMockup = image('isshin_carte_1.png', 2000, 1321,
  'Mise en situation des cartes de remerciement et d’avis clients', 'Mockup of the thank-you and customer review cards', '感谢卡及顾客好评卡的应用效果');
// These three clean URLs return HTTP 400 without resizing. Keep the original
// paths, using verified 3200px variants for full-size lightbox viewing.
const ramenFirst = image('isshin_A3_2p_v2_20261202_1.png', 3200, 4525,
  'Affiche A3 : ingrédients et compositions Isshin, Mayu, Shinmen et Wonton-men',
  'A3 poster: ingredients and compositions of Isshin, Mayu, Shinmen and Wonton-men',
  'A3 配料海报：Isshin、Mayu、Shinmen 及 Wonton-men 的配料与组成', true);
const ramenSecond = image('isshin_A3_2p_v2_20261202_2.png', 3200, 4525,
  'Affiche A3 : ingrédients et compositions Tori-paitan, Tantan-men, Kare-ramen et Yasai',
  'A3 poster: ingredients and compositions of Tori-paitan, Tantan-men, Kare-ramen and Yasai',
  'A3 配料海报：Tori-paitan、Tantan-men、Kare-ramen 及 Yasai 的配料与组成', true);
const ramenOverview = image('isshin_A3_20261126_v2.png', 3200, 2263,
  'Composition horizontale A3 des huit ramens et de leurs ingrédients',
  'Horizontal A3 overview of eight ramen dishes and their ingredients', '横向 A3 信息设计：八款拉面及其配料总览', true);
const posterFirst = image('isshin_A3_poster_1.png', 2000, 1333,
  'Mise en situation des deux affiches A3 de composition des ramens', 'Mockup of the two A3 ramen composition posters', '两张 A3 拉面配料海报的应用效果');
const posterSecond = image('isshin_A3_poster_2.png', 2000, 1500,
  'Mise en situation de l’affiche horizontale des ingrédients', 'Mockup of the horizontal ingredients poster', '横向拉面配料信息海报的应用效果');

export const isshinRamen: Omit<Project, 'images' | 'placeholderImages'> = {
  id: 'isshin-ramen',
  title: 'Isshin Ramen',
  localizedTitle: { fr: 'Isshin Ramen', en: 'Isshin Ramen', zh: 'Isshin Ramen（一心拉面）' },
  year: '2026',
  date: '2026-12-20',
  category: 'projets-graphiques',
  subcategory: 'print',
  author: 'ZHONG Yuan',
  client: 'Isshin Ramen',
  location: 'Neuilly-sur-Seine, France',
  type: 'Design graphique & communication visuelle',
  localizedType: { fr: 'Design graphique & communication visuelle', en: 'Graphic Design & Visual Communication', zh: '平面设计与视觉传播' },
  // Single-cover views retain their cover; the homepage shares the case-study images.
  thumbnailImage: hours.src,
  featuredImages: [hours, flyerMockup],
  coverImage: hours.src,
  imageCount: 12,
  description: {
    fr: 'Conception d’une série de supports graphiques pour Isshin Ramen, un restaurant japonais situé à Neuilly-sur-Seine.\n\nLe projet associe signalétique, supports promotionnels, communication client, illustration et design d’information. L’ensemble vise à proposer une communication visuelle cohérente, tout en mettant en valeur les spécialités du restaurant et la composition de ses ramens.',
    en: 'A series of graphic design materials created for Isshin Ramen, a Japanese restaurant located in Neuilly-sur-Seine, France.\n\nThe project combines signage, promotional materials, customer communication, illustration and information design. It aims to create a consistent visual communication system while highlighting the restaurant’s specialties and the composition of its ramen dishes.',
    zh: '为位于法国 Neuilly-sur-Seine 的日式拉面餐厅 Isshin Ramen 制作的一系列平面设计作品。\n\n项目涵盖店面标识、宣传物料、顾客沟通、插画及信息设计，通过统一的视觉表达呈现餐厅特色，并以直观的图形语言展示不同拉面的配料与组成。'
  },
  caseStudy: {
    fields: { fr: 'Design graphique, édition, illustration, signalétique, communication visuelle.', en: 'Graphic design, editorial design, illustration, signage, visual communication.', zh: '平面设计、编辑设计、插画、标识设计、视觉传播。' },
    sections: [
      {
        id: 'signage',
        title: { fr: 'Signalétique', en: 'Signage', zh: '店面标识' },
        description: { fr: 'Conception graphique des horaires d’ouverture et du lettrage sur vitrine.', en: 'Graphic design of opening hours and storefront window lettering.', zh: '餐厅营业时间表及玻璃橱窗刻字设计。' },
        rows: [{ layout: 'single', size: 'medium', images: [hours] }]
      },
      {
        id: 'promotion',
        title: { fr: 'Supports promotionnels', en: 'Promotional Materials', zh: '宣传物料' },
        description: { fr: 'Création d’un flyer promotionnel au format A6, destiné à présenter le restaurant et ses offres.', en: 'Design of an A6 promotional flyer introducing the restaurant and its special offers.', zh: '用于介绍餐厅特色及优惠活动的 A6 广告单设计。' },
        rows: [{ layout: 'single', size: 'full', images: [flyerMockup] }, { layout: 'pair', size: 'full', images: [flyerFront, flyerBack] }]
      },
      {
        id: 'customer',
        title: { fr: 'Communication client', en: 'Customer Communication', zh: '顾客沟通' },
        description: { fr: 'Conception d’une carte au format 85 × 55 mm destinée à accompagner les commandes à emporter et à encourager les avis clients.', en: 'Design of an 85 × 55 mm card included with takeaway orders to encourage customer reviews.', zh: '用于随外卖订单发放、引导顾客评价的 85 × 55 mm 好评卡设计。' },
        rows: [{ layout: 'single', size: 'small', images: [cardMockup] }, { layout: 'pair', size: 'medium', images: [cardFront, cardBack] }]
      },
      {
        id: 'illustration',
        title: { fr: 'Illustration & design d’information', en: 'Illustration & Information Design', zh: '插画与信息设计' },
        description: { fr: 'Création d’illustrations et de supports graphiques au format A3 permettant de visualiser les ingrédients, les différents bouillons et la composition des ramens.', en: 'Creation of illustrations and A3 graphic materials visualizing ramen ingredients, different broths and dish compositions.', zh: '通过配料插画及 A3 海报设计，直观呈现拉面的配料、不同汤底及产品组成。' },
        rows: [
          { layout: 'single', size: 'full', images: [posterFirst] },
          { layout: 'pair', size: 'full', images: [ramenFirst, ramenSecond] },
          { layout: 'single', size: 'full', images: [posterSecond] },
          { layout: 'single', size: 'medium', images: [ramenOverview] }
        ]
      }
    ]
  }
};
