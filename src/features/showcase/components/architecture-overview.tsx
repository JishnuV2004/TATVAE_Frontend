import { CheckCircle2, FolderGit2, Component, Server, Wrench } from 'lucide-react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/card';

const layers = [
  {
    title: 'Presentation & App Layer',
    path: 'src/app/ & src/components/',
    icon: Component,
    description: 'Next.js App Router for server/client views, routes, layouts, and reusable atomic UI primitives (Button, Card, Input).',
    benefits: ['Zero-leakage UI', 'Server component streaming', 'Strict styling isolation'],
  },
  {
    title: 'Modular Feature Slices',
    path: 'src/features/[feature-name]/',
    icon: FolderGit2,
    description: 'Self-contained feature packages containing their own components, state hooks, and API integrations.',
    benefits: ['High cohesion', 'Easy deletion & refactoring', 'Scalable across large teams'],
  },
  {
    title: 'Application & Domain Services',
    path: 'src/services/ & src/types/',
    icon: Server,
    description: 'Decoupled business logic, domain entities, and data access layers isolated from framework rendering.',
    benefits: ['Framework agnostic', 'Testable business rules', 'Single source of domain types'],
  },
  {
    title: 'Infrastructure & Shared Lib',
    path: 'src/lib/, src/config/, src/hooks/',
    icon: Wrench,
    description: 'HTTP client, environment validation, custom React hooks, and utility functions.',
    benefits: ['Type-safe environment variables', 'Centralized error handling', 'Shared utilities'],
  },
];

export function ArchitectureOverview() {
  return (
    <div className="grid gap-6 md:grid-cols-2">
      {layers.map((layer) => {
        const Icon = layer.icon;
        return (
          <Card key={layer.title} className="flex flex-col justify-between">
            <CardHeader>
              <div className="flex items-center space-x-3">
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-zinc-900 dark:bg-zinc-800 dark:text-zinc-100">
                  <Icon className="h-5 w-5" />
                </div>
                <div>
                  <CardTitle className="text-base">{layer.title}</CardTitle>
                  <code className="text-xs text-zinc-500 font-mono">{layer.path}</code>
                </div>
              </div>
              <CardDescription className="pt-2 text-sm">
                {layer.description}
              </CardDescription>
            </CardHeader>
            <CardContent className="pt-0">
              <ul className="space-y-1.5 text-xs text-zinc-600 dark:text-zinc-400">
                {layer.benefits.map((b) => (
                  <li key={b} className="flex items-center gap-1.5">
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-600 shrink-0" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}

