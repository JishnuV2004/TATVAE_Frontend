import { SiteConfig } from '@/types';

export const siteConfig: SiteConfig = {
  name: 'Tatvae App',
  description: 'Production-ready Next.js application with Clean Architecture and Tailwind CSS.',
  url: process.env.NEXT_PUBLIC_APP_URL || 'http://localhost:3000',
  ogImage: '/og-image.png',
  links: {
    github: 'https://github.com/tatvae',
  },
  mainNav: [
    {
      title: 'Home',
      href: '/',
    },
    {
      title: 'Architecture',
      href: '#architecture',
    },
    {
      title: 'Health',
      href: '/api/health',
      external: true,
    },
  ],
};

