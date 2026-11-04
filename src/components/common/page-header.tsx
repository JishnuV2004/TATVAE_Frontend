import { cn } from '@/lib/utils';

export interface PageHeaderProps extends React.HTMLAttributes<HTMLDivElement> {
  title: string;
  description?: string;
}

export function PageHeader({ title, description, className, ...props }: PageHeaderProps) {
  return (
    <div className={cn('flex flex-col items-start gap-2 py-8 md:py-12', className)} {...props}>
      <h1 className="text-3xl font-extrabold tracking-tight sm:text-4xl md:text-5xl text-zinc-900 dark:text-zinc-50">
        {title}
      </h1>
      {description && (
        <p className="max-w-[750px] text-lg text-zinc-600 dark:text-zinc-400">
          {description}
        </p>
      )}
    </div>
  );
}

