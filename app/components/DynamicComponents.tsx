'use client';

import dynamic from 'next/dynamic';

// Dynamic import for heavy confetti component (bundle-dynamic-imports)
export const ConfettiWrapper = dynamic(
  () => import('./ConfettiWrapper'),
  { ssr: false, loading: () => null }
);

// Dynamic import for content count - fetched client-side after hydration (client-swr-dedup)
export const ContentCountDisplay = dynamic(
  () => import('./ContentCountDisplay'),
  { ssr: false, loading: () => import('./ContentCountSkeleton').then(m => m.ContentCountSkeleton) }
);