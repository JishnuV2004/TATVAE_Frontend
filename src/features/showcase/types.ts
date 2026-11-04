import { LucideIcon } from 'lucide-react';

export interface ArchitectureLayer {
  name: string;
  path: string;
  purpose: string;
  iconName: string;
  rules: string[];
}

export interface FeatureItem {
  title: string;
  description: string;
  badge: string;
  icon: LucideIcon;
}

