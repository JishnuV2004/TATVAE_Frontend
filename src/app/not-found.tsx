import Link from 'next/link';
import { Container } from '@/components/common/container';
import { Button } from '@/components/ui/button';
import { Compass } from 'lucide-react';

export default function NotFound() {
  return (
    <Container size="sm" className="flex min-h-[60vh] flex-col items-center justify-center text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
        <Compass className="h-7 w-7" />
      </div>
      <h2 className="mt-4 text-3xl font-bold tracking-tight text-zinc-900 dark:text-zinc-100">
        404 - Page Not Found
      </h2>
      <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400 max-w-md">
        The page you are looking for does not exist or may have been moved.
      </p>
      <div className="mt-6">
        <Link href="/">
          <Button variant="primary">Return to Home</Button>
        </Link>
      </div>
    </Container>
  );
}

