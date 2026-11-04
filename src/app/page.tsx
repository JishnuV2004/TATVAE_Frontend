import { HeroSection } from '@/features/home/components/hero-section';
import { CategoryGrid } from '@/features/home/components/category-grid';
import { CollectionsGrid } from '@/features/home/components/collections-grid';
import { NewArrivalsSection } from '@/features/home/components/new-arrivals-section';
import { ValuePropositions } from '@/features/home/components/value-propositions';

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-white">
      {/* 1. Hero Section with Carousel & Luxury Imagery */}
      <HeroSection />

      {/* 2. Shop Your Essence (Women, Men, Kids) */}
      <CategoryGrid />

      {/* 3. Explore Tatvae (6 Signature Collections) */}
      <CollectionsGrid />

      {/* 4. New Arrivals & Manifesto Feature Banner */}
      <NewArrivalsSection />

      {/* 5. Brand Value Badges */}
      <ValuePropositions />
    </main>
  );
}
