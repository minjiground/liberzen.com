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
