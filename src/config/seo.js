// 페이지별 공유 미리보기(og 태그) 정보.
// 빌드 후 scripts/og-pages.mjs 가 이 정보로 페이지마다 HTML을 만든다
// (카카오톡·페이스북 등 공유 봇은 JavaScript를 실행하지 않기 때문).
import { CONTACT } from './site.js';
import { CURRENT_YEAR, FIRST_YEAR } from './years.js';

export const SITE_URL = 'https://www.liberzen.com';
export const DEFAULT_OG_IMAGE = '/og-image.jpg';

export const SEO_PAGES = [
  {
    path: '/',
    title: 'LIBERZEN 리버젠',
    description:
      'Any Designs, Any Patterns, Any Fabrics — 리버젠식으로 자르고, 박고, 다듬어 저마다의 다움으로.',
    image: DEFAULT_OG_IMAGE,
    imageAlt: '빨간 문 앞에 선 리버젠 룩',
  },
  {
    path: '/about',
    title: 'About | LIBERZEN',
    description:
      'Liberal Citizen, 2001년 서울에서 시작한 리버젠. Honestly, Freely, Truthfully — 입는 사람마다의 다움이 드러나는 옷.',
    image: '/og/about.jpg',
    imageAlt: '들길을 걷는 리버젠 룩',
  },
  {
    path: '/contact',
    title: 'Contact | LIBERZEN',
    description: `${CONTACT.address} · ${CONTACT.hours} · ${CONTACT.email} · ${CONTACT.phone}`,
    image: '/og/contact.jpg',
    imageAlt: '리버젠 아틀리에 앞의 룩',
  },
  ...Array.from({ length: CURRENT_YEAR - FIRST_YEAR + 1 }, (_, i) => {
    const year = CURRENT_YEAR - i;
    return {
      path: `/shop/${year}`,
      title: `${year} Collections | LIBERZEN`,
      description: `리버젠 ${year} 컬렉션 — 1월부터 12월까지, 한 해의 룩을 패션쇼처럼 만나보세요.`,
      image: `/og/shop-${year}.jpg`,
      imageAlt: `리버젠 ${year} 컬렉션`,
    };
  }),
];
