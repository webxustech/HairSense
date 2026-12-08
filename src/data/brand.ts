import type { Branch, BranchId, NavItem } from '../types/domain';

export const BRAND = {
  name: 'HAIRSENSE',
  tagline:
    'Your friendly unisex salon for braids, wigs, sharp fades, hair treatments, nails, and bridal glam in Lagos, Abuja, and Ilorin.',
  locationSummary: 'Lagos · Abuja · Ilorin, Nigeria',
  email: 'hello@hairsense.ng',
  instagramUrl: 'https://www.instagram.com/',
  instagramHandle: '@hairsense.ng',
  copyright: '© 2026 HAIRSENSE Unisex Salon. All rights reserved.',
  ratingScore: '4.9',
  ratingLabel: '4.9 stars from 980+ happy clients',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', to: '/' },
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Stylists', to: '/stylists' },
  { label: 'Contact', to: '/contact' },
];

export const FOOTER_EXPLORE_LINKS: NavItem[] = [
  { label: 'About', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Stylists', to: '/stylists' },
  { label: 'Reviews', to: '/#reviews' },
  { label: 'Contact', to: '/contact' },
];

export const BRANCHES: Branch[] = [
  {
    id: 'lagos',
    city: 'Lagos',
    label: 'Lagos (Flagship)',
    district: 'Lekki Phase 1',
    address: '14 Admiralty Way, Lekki Phase 1, Lagos',
    phone: '+234 809 555 0147',
    phoneHref: 'tel:+2348095550147',
    hours: 'Tue to Sun, 9 am to 8 pm',
    email: 'hello@hairsense.ng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=14+Admiralty+Way+Lekki+Phase+1+Lagos+Nigeria',
    isFlagship: true,
  },
  {
    id: 'abuja',
    city: 'Abuja',
    label: 'Abuja',
    district: 'Wuse II',
    address: '28 Aminu Kano Crescent, Wuse II, Abuja',
    phone: '+234 809 555 0182',
    phoneHref: 'tel:+2348095550182',
    hours: 'Tue to Sun, 9 am to 8 pm',
    email: 'hello@hairsense.ng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=28+Aminu+Kano+Crescent+Wuse+II+Abuja+Nigeria',
    isFlagship: false,
  },
  {
    id: 'ilorin',
    city: 'Ilorin',
    label: 'Ilorin',
    district: 'GRA',
    address: '12 Unity Road, GRA, Ilorin, Kwara State',
    phone: '+234 809 555 0194',
    phoneHref: 'tel:+2348095550194',
    hours: 'Tue to Sun, 9 am to 8 pm',
    email: 'hello@hairsense.ng',
    mapUrl:
      'https://www.google.com/maps/search/?api=1&query=12+Unity+Road+GRA+Ilorin+Kwara+State+Nigeria',
    isFlagship: false,
  },
];

export function getBranchById(id: BranchId): Branch {
  return BRANCHES.find((branch) => branch.id === id) ?? BRANCHES[0];
}
