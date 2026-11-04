import {
  HeroSlide,
  CategoryCard,
  CollectionItem,
  ProductItem,
  ValueProposition,
} from '../types';
import {
  Gem,
  PackageCheck,
  ShieldCheck,
  Headphones,
  Truck,
} from 'lucide-react';

export const HERO_SLIDES: HeroSlide[] = [
  {
    id: 'slide-1',
    tagline: 'JEWELLERY FOR EVERY YOU',
    title: 'THE ESSENCE,\nFOR YOU.',
    description:
      'Thoughtfully designed jewellery for women, men and kids — for everyday moments and life’s special celebrations.',
    buttonText: 'EXPLORE COLLECTIONS',
    buttonLink: '/collections',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1800&q=80',
    traits: ['MODERN', 'REFINED', 'EXPRESSIVE', 'INCLUSIVE', 'TIMELESS'],
  },
  {
    id: 'slide-2',
    tagline: 'HANDCRAFTED CELEBRATION',
    title: 'UTSAVA,\nFOR GLORY.',
    description:
      'Express the joy of your most cherished festive gatherings with heirloom-crafted gold expressions.',
    buttonText: 'SHOP FESTIVE',
    buttonLink: '/collections/utsava',
    image: 'https://images.unsplash.com/photo-1617038220319-276d3cfab638?auto=format&fit=crop&w=1800&q=80',
    traits: ['HEIRLOOM', 'CRAFTED', 'LUMINOUS', 'AUTHENTIC', 'MAJESTIC'],
  },
  {
    id: 'slide-3',
    tagline: 'EVERYDAY MINIMALISM',
    title: 'PURE SILVER,\nTIMELESS FORM.',
    description:
      '92.5 refined silver essentials engineered for effortless comfort and striking daily presence.',
    buttonText: 'VIEW SILVER',
    buttonLink: '/collections/rupa',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=1800&q=80',
    traits: ['MINIMAL', 'PURE', 'VERSATILE', 'SUBTLE', 'ENDURING'],
  },
];

export const CATEGORIES: CategoryCard[] = [
  {
    id: 'women',
    title: 'WOMEN',
    tagline: 'For every version of you.',
    linkText: 'SHOP NOW',
    href: '/shop?gender=Women',
    image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'men',
    title: 'MEN',
    tagline: 'Strength in every detail.',
    linkText: 'SHOP NOW',
    href: '/shop?gender=Men',
    image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'kids',
    title: 'KIDS',
    tagline: 'Little expressions, big joy.',
    linkText: 'SHOP NOW',
    href: '/shop?gender=Kids',
    image: 'https://images.unsplash.com/photo-1543332164-6e82f355badc?auto=format&fit=crop&w=900&q=80',
  },
];

export const COLLECTIONS: CollectionItem[] = [
  {
    id: 'saara',
    name: 'SAARA',
    essence: 'EVERYDAY ESSENCE',
    description: 'Effortless designs for your everyday you.',
    href: '/collections/saara',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'sthira',
    name: 'STHIRA',
    essence: 'MEN ESSENCE',
    description: 'Contemporary pieces for his everyday expression.',
    href: '/collections/sthira',
    image: 'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'kala',
    name: 'KALĀ',
    essence: 'KIDS ESSENCE',
    description: 'Playful designs for the little ones.',
    href: '/collections/kala',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'vyakthi',
    name: 'VYAKTHI',
    essence: 'STATEMENT ESSENCE',
    description: 'Distinctive pieces for your unique expression.',
    href: '/collections/vyakthi',
    image: 'https://images.unsplash.com/photo-1635767798638-3e25273a8236?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'rupa',
    name: 'RŪPA',
    essence: '92.5 SILVER ESSENCE',
    description: 'Refined 92.5 silver pieces for a timeless you.',
    href: '/collections/rupa',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=700&q=80',
  },
  {
    id: 'utsava',
    name: 'UTSAVA',
    essence: 'CELEBRATION ESSENCE',
    description: 'Express the joy of special moments.',
    href: '/collections/utsava',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=700&q=80',
  },
];

export const NEW_ARRIVALS: ProductItem[] = [
  {
    id: 'saara-lira-earrings',
    name: 'Lira Drop Earrings',
    price: 1499,
    collection: 'SAARA',
    href: '/products/saara-lira-earrings',
    image: 'https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?auto=format&fit=crop&w=600&q=80',
    isNew: true,
  },
  {
    id: 'saara-elin-pendant',
    name: 'Elin Pendant',
    price: 1299,
    collection: 'SAARA',
    href: '/products/saara-elin-pendant',
    image: 'https://images.unsplash.com/photo-1599643477877-530eb83abc8e?auto=format&fit=crop&w=600&q=80',
    isNew: true,
  },
  {
    id: 'sthira-aarav-bracelet',
    name: 'Aarav Bracelet',
    price: 1999,
    collection: 'STHIRA',
    href: '/products/sthira-aarav-bracelet',
    image: 'https://images.unsplash.com/photo-1611591475870-ff6ff514ffc1?auto=format&fit=crop&w=600&q=80',
    isNew: true,
  },
  {
    id: 'kala-flower-studs',
    name: 'Mira Kids Earrings',
    price: 1099,
    collection: 'KALĀ',
    href: '/products/kala-flower-studs',
    image: 'https://images.unsplash.com/photo-1630019852942-f89202989a59?auto=format&fit=crop&w=600&q=80',
    isNew: true,
  },
  {
    id: 'rupa-nyla-ring',
    name: 'Nyla Ring',
    price: 1099,
    collection: 'RŪPA',
    href: '/products/rupa-nyla-ring',
    image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?auto=format&fit=crop&w=600&q=80',
    isNew: true,
  },
  {
    id: 'utsava-devika-jhumka',
    name: 'Devika Jhumka',
    price: 2999,
    collection: 'UTSAVA',
    href: '/products/utsava-devika-jhumka',
    image: 'https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=600&q=80',
    isNew: true,
  },
];

export const VALUE_PROPOSITIONS: ValueProposition[] = [
  {
    id: 'thoughtful-design',
    title: 'THOUGHTFULLY DESIGNED',
    description: 'For every expression',
    icon: Gem,
  },
  {
    id: 'premium-packaging',
    title: 'PREMIUM PACKAGING',
    description: 'A TATVAE experience',
    icon: PackageCheck,
  },
  {
    id: 'secure-checkout',
    title: 'SECURE CHECKOUT',
    description: 'Safe and seamless payments',
    icon: ShieldCheck,
  },
  {
    id: 'customer-support',
    title: 'CUSTOMER SUPPORT',
    description: "We're here to help",
    icon: Headphones,
  },
  {
    id: 'easy-shipping',
    title: 'EASY SHIPPING',
    description: 'Across India',
    icon: Truck,
  },
];

