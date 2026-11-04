import Link from 'next/link';
import { Container } from '@/components/common/container';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArchitectureOverview } from '@/features/showcase/components/architecture-overview';
import { FolderTree } from '@/features/showcase/components/folder-tree';
import { FeatureCard } from '@/features/showcase/components/feature-card';
import { FeatureItem } from '@/features/showcase/types';
import {
  ShieldCheck,
  Zap,
  Layers,
  ArrowRight,
  Code2,
  FileCheck,
  Sparkles,
} from 'lucide-react';

const coreHighlights: FeatureItem[] = [
  {
    title: 'Clean Architecture',
    description: 'Separation of concerns across Domain, Services, Features, and UI layers for long-term scalability.',
    badge: 'Architecture',
    icon: Layers,
  },
  {
    title: 'Type Safety Everywhere',
    description: 'Strict TypeScript configuration with API envelopes, runtime environment validation, and domain contracts.',
    badge: 'TypeScript',
    icon: ShieldCheck,
  },
  {
    title: 'Modern Tailwind CSS v4',
    description: 'Atomic design system with consistent variables, responsive typography, and dark mode support.',
    badge: 'Tailwind CSS',
    icon: Sparkles,
  },
  {
    title: 'Next.js App Router',
    description: 'Optimized Server Components, nested error boundaries, instant streaming loading states, and API routes.',
    badge: 'Next.js 16',
    icon: Zap,
  },
  {
    title: 'Modular Vertical Slices',
    description: 'Feature modules encapsulate components, hooks, and types to keep teams independent and velocity high.',
    badge: 'Modular',
    icon: Code2,
  },
  {
    title: 'Production Essentials',
    description: 'Pre-configured cn() utility, custom hooks (useMounted, useDebounce), and health check monitoring.',
    badge: 'Ready to Ship',
    icon: FileCheck,
  },
];

export default function HomePage() {
  return (
    <div className="space-y-16 py-12 md:py-16">
      {/* Hero Section */}
      <Container size="lg" className="text-center">
        <div className="flex justify-center">
          <Badge variant="outline" className="gap-1.5 px-3 py-1 text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
            Production Ready • Clean Structure
          </Badge>
        </div>

        <h1 className="mt-6 text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl text-zinc-900 dark:text-zinc-50">
          Scalable Next.js Frontend with{' '}
          <span className="bg-gradient-to-r from-zinc-900 via-zinc-600 to-zinc-400 bg-clip-text text-transparent dark:from-white dark:via-zinc-300 dark:to-zinc-500">
            Clean Architecture
          </span>
        </h1>

        <p className="mx-auto mt-5 max-w-2xl text-base sm:text-lg text-zinc-600 dark:text-zinc-400">
          Architected for enterprise production: modular feature directories, domain services, typed API client, atomic UI primitives, and Tailwind CSS.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a href="#architecture">
            <Button size="lg" className="gap-2">
              Explore Structure
              <ArrowRight className="h-4 w-4" />
            </Button>
          </a>
          <Link href="/api/health" target="_blank">
            <Button variant="outline" size="lg">
              View Health Route
            </Button>
          </Link>
        </div>
      </Container>

      {/* Feature Highlights Grid */}
      <Container size="lg">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            Key Architecture Highlights
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Designed to prevent spaghetti code and maintain maintainability as your team and codebase grow.
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {coreHighlights.map((feat) => (
            <FeatureCard key={feat.title} feature={feat} />
          ))}
        </div>
      </Container>

      {/* Directory & Layering Section */}
      <Container size="lg" id="architecture" className="scroll-mt-20">
        <div className="text-center max-w-xl mx-auto mb-10">
          <h2 className="text-2xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100 sm:text-3xl">
            Folder Map & Clean Layering
          </h2>
          <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
            Clear boundaries where dependencies flow inward, keeping business logic independent of UI components.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-12 items-start">
          <div className="lg:col-span-5">
            <FolderTree />
          </div>
          <div className="lg:col-span-7">
            <ArchitectureOverview />
          </div>
        </div>
      </Container>
    </div>
  );
}
