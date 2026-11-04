import { siteConfig } from '@/config/site';
import { Container } from './container';

export function Footer() {
  return (
    <footer className="mt-auto border-t border-zinc-200 bg-zinc-50 py-8 dark:border-zinc-800 dark:bg-zinc-950">
      <Container size="lg" className="flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="text-xs text-zinc-500 dark:text-zinc-400">
          &copy; 2026 {siteConfig.name}. Built with Next.js, React, Tailwind CSS & Clean Architecture.
        </p>
        <div className="flex items-center space-x-4 text-xs text-zinc-500 dark:text-zinc-400">
          <a
            href={siteConfig.links.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline"
          >
            GitHub
          </a>
          <span>&bull;</span>
          <a href="/api/health" className="hover:underline">
            System Health
          </a>
        </div>
      </Container>
    </footer>
  );
}

