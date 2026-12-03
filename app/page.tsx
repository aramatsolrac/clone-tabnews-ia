import { Suspense } from 'react';
import { ConfettiWrapper, ContentCountDisplay } from './components/DynamicComponents';

// Static content hoisted outside component (rendering-hoist-jsx)
const STATIC_CONTENT = {
  title: 'Under Construction',
  description:
    'We are currently rebuilding TabNews—a space on the internet for those who work in technology and need to consume content with concrete value.',
  ctaText: 'Visit the official TabNews website →',
  ctaHref: 'https://www.tabnews.com.br',
  // Fallback content count - updated periodically or fetched client-side
  fallbackContentCount: 32051,
};

// Static page - no server-side data fetching, fully prerenderable
export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-white px-4 py-16">
      {/* Client-side content count with fallback (bundle-defer-third-party) */}
      <ContentCountDisplay fallbackCount={STATIC_CONTENT.fallbackContentCount} />

      <div className="w-full max-w-4xl text-center">
        <h1 className="mb-8 text-5xl font-light tracking-tight text-black sm:text-6xl md:text-7xl lg:text-8xl">
          {STATIC_CONTENT.title}
        </h1>

        <p className="mb-12 text-lg text-gray-600 leading-relaxed max-w-2xl mx-auto sm:text-xl md:text-2xl">
          {STATIC_CONTENT.description}
        </p>

        <a
          href={STATIC_CONTENT.ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block rounded-full border-2 border-black px-8 py-3 text-base font-medium text-black transition-all duration-200 hover:bg-black hover:text-white focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 sm:text-lg"
        >
          {STATIC_CONTENT.ctaText}
        </a>
      </div>

      {/* Confetti loads only when needed, after hydration (bundle-defer-third-party) */}
      <ConfettiWrapper />
    </main>
  );
}
