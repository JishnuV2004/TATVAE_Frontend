export * from './api';

export type Nullable<T> = T | null;
export type Optional<T> = T | undefined;

export interface NavItem {
  title: string;
  href: string;
  disabled?: boolean;
  external?: boolean;
  icon?: string;
  badge?: string;
}

export interface SiteConfig {
  name: string;
  description: string;
  url: string;
  ogImage: string;
  links: {
    github: string;
    docs?: string;
  };
  mainNav: NavItem[];
}

