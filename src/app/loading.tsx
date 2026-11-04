import { Container } from '@/components/common/container';
import { Skeleton } from '@/components/ui/skeleton';

export default function Loading() {
  return (
    <Container size="lg" className="py-12">
      <div className="space-y-4">
        <Skeleton className="h-10 w-1/3" />
        <Skeleton className="h-4 w-1/2" />
        <div className="grid gap-6 pt-8 md:grid-cols-3">
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
          <Skeleton className="h-48 rounded-xl" />
        </div>
      </div>
    </Container>
  );
}

