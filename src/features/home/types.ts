import { LucideIcon } from 'lucide-react';

export interface HeroSlide {
  id: string;
  tagline: string;
  title: string;
  description: string;
  buttonText: string;
  buttonLink: string;
  image: string;
  traits: string[];
}

export interface CategoryCard {
  id: string;
  title: string;
  tagline: string;
  linkText: string;
  href: string;
  image: string;
}

export interface CollectionItem {
  id: string;
  name: string;
  essence: string;
  description: string;
  href: string;
  image: string;
}

export interface ProductItem {
  id: string;
  name: string;
  price: number;
  originalPrice?: number;
  collection: string;
  href: string;
  image: string;
  isNew?: boolean;
}

export interface ValueProposition {
  id: string;
  title: string;
  description: string;
  icon: LucideIcon;
}

