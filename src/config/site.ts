import { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'TATVAE',
  description: 'The Essence, For You. Thoughtfully designed jewellery for women, men and kids — for everyday moments and life’s special celebrations.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/og-image.png',
  links: {
    github: 'https://github.com/tatvae',
  },
  mainNav: [
    {
      title: 'Shop',
      href: '#collections',
    },
    {
      title: 'Collections',
      href: '#collections',
    },
    {
      title: 'New Arrivals',
      href: '#new-arrivals',
    },
    {
      title: 'Essence',
      href: '#brand-story',
    },
    {
      title: 'About',
      href: '#about',
    },
  ],
};
