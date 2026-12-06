import { CURRENT_YEAR } from './collections';

export const NAV_LINKS = [
  { text: 'home', url: '/' },
  { text: 'about', url: '/about' },
  { text: 'collections', url: `/shop/${CURRENT_YEAR}`, matchPrefix: '/shop/' },
  { text: 'contact', url: '/contact' },
];

export const SOCIAL = {
  facebook: 'https://www.facebook.com/Liberzen/',
  instagram: 'https://www.instagram.com/liberzen/',
};

export const CONTACT = {
  email: 'liberzen01@hotmail.com',
  phone: '02-2254-2362',
  address: '서울 신당동 승부빌딩',
  hours: '월 - 금 : 11 AM - 5 PM',
};

// 홈 인스타그램 캐러셀에 표시할 게시물 URL (보여줄 순서대로)
// 게시물 ⋯ → "링크 복사"로 얻은 주소를 넣으면 된다.
export const INSTAGRAM_POSTS = [
  'https://www.instagram.com/p/DIV64r7po3h/', // 고정
  'https://www.instagram.com/p/DIDYQv3J4u1/', // 고정
  'https://www.instagram.com/p/DgUKu1Yp_-e/',
  'https://www.instagram.com/p/DgUKjXTGGN9/',
  'https://www.instagram.com/p/DgUKJs0JRIa/',
  'https://www.instagram.com/p/DgUJ2snmC_-/',
  'https://www.instagram.com/p/DgTiUQak3Cm/',
  'https://www.instagram.com/p/DgTiCe9E-1y/',
  'https://www.instagram.com/p/DgTh3b7k4Lj/',
  'https://www.instagram.com/p/DgThU4WzicR/',
];
