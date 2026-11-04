import { Folder, FileCode, FileText } from 'lucide-react';

const treeStructure = [
  { name: 'src/', type: 'folder', note: 'Source root' },
  { name: '  app/', type: 'folder', note: 'App router (routes, layouts, pages, error boundaries)' },
  { name: '    api/health/route.ts', type: 'file', note: 'Health check & API routes' },
  { name: '    error.tsx', type: 'file', note: 'Global error boundary' },
  { name: '    loading.tsx', type: 'file', note: 'Instant loading state' },
  { name: '    not-found.tsx', type: 'file', note: 'Custom 404 page' },
  { name: '    layout.tsx', type: 'file', note: 'Root layout with metadata & fonts' },
  { name: '    page.tsx', type: 'file', note: 'Home showcase page' },
  { name: '  components/', type: 'folder', note: 'Reusable presentation layer' },
  { name: '    ui/', type: 'folder', note: 'Design system primitives (Button, Card, Badge, Input)' },
  { name: '    common/', type: 'folder', note: 'Cross-cutting components (Navbar, Footer, Container)' },
  { name: '    feedback/', type: 'folder', note: 'EmptyState, Skeletons, Alerts' },
  { name: '  config/', type: 'folder', note: 'App configurations & env validation' },
  { name: '  features/', type: 'folder', note: 'Vertical slices grouped by business domain' },
  { name: '    showcase/', type: 'folder', note: 'Feature module (components, hooks, types)' },
  { name: '  hooks/', type: 'folder', note: 'Reusable client hooks (useDebounce, useMediaQuery)' },
  { name: '  lib/', type: 'folder', note: 'Core utilities & typed API client' },
  { name: '  providers/', type: 'folder', note: 'Context providers (RootProvider)' },
  { name: '  services/', type: 'folder', note: 'Business logic & external service contracts' },
  { name: '  types/', type: 'folder', note: 'Domain models, API envelopes & TypeScript definitions' },
];

export function FolderTree() {
  return (
    <div className="rounded-xl border border-zinc-200 bg-zinc-950 p-6 font-mono text-xs text-zinc-300 dark:border-zinc-800 shadow-inner">
      <div className="flex items-center justify-between border-b border-zinc-800 pb-3 mb-4 text-zinc-400">
        <span className="font-semibold text-zinc-200">Production Directory Map</span>
        <span className="text-[10px] bg-zinc-800 px-2 py-0.5 rounded">App Router + Clean Architecture</span>
      </div>
      <div className="space-y-1 overflow-x-auto">
        {treeStructure.map((item, index) => {
          const isFolder = item.type === 'folder';
          return (
            <div key={index} className="flex items-center justify-between py-0.5 hover:bg-zinc-900/60 rounded px-1">
              <span className="flex items-center gap-2">
                {isFolder ? (
                  <Folder className="h-3.5 w-3.5 text-amber-400 shrink-0" />
                ) : item.name.endsWith('.ts') || item.name.endsWith('.tsx') ? (
                  <FileCode className="h-3.5 w-3.5 text-cyan-400 shrink-0" />
                ) : (
                  <FileText className="h-3.5 w-3.5 text-zinc-400 shrink-0" />
                )}
                <span className={isFolder ? 'text-zinc-100 font-semibold' : 'text-zinc-300'}>
                  {item.name}
                </span>
              </span>
              <span className="text-zinc-500 text-[11px] hidden sm:inline">{item.note}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

