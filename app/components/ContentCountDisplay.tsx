'use client';

import { useEffect, useState } from 'react';

interface ContentCountDisplayProps {
  fallbackCount: number;
}

export default function ContentCountDisplay({ fallbackCount }: ContentCountDisplayProps) {
  const [contentCount, setContentCount] = useState<number | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function fetchContentCount() {
      try {
        // Fetch first page to get Link header with last page info
        const response = await fetch(
          'https://www.tabnews.com.br/api/v1/contents?strategy=new&page=1&per_page=30',
          {
            cache: 'no-store',
          }
        );

        const linkHeader = response.headers.get('link');
        if (!linkHeader) {
          throw new Error('No link header found');
        }

        // Parse last page from Link header
        const lastPageMatch = linkHeader.match(/page=(\d+)&per_page=30>; rel="last"/);
        if (!lastPageMatch) {
          throw new Error('Could not parse last page');
        }

        const lastPage = parseInt(lastPageMatch[1], 10);

        // Fetch last page to count items
        const lastPageResponse = await fetch(
          `https://www.tabnews.com.br/api/v1/contents?strategy=new&page=${lastPage}&per_page=30`,
          { cache: 'no-store' }
        );
        const lastPageData = await lastPageResponse.json();
        const lastPageCount = lastPageData.length;

        // Calculate total: (lastPage - 1) * 30 + lastPageCount
        const total = (lastPage - 1) * 30 + lastPageCount;

        if (isMounted) {
          setContentCount(total);
          setIsLoading(false);
        }
      } catch (err) {
        console.error('Failed to fetch content count:', err);
        if (isMounted) {
          setError(err as Error);
          setIsLoading(false);
        }
      }
    }

    fetchContentCount();

    return () => {
      isMounted = false;
    };
  }, []);

  // Show fallback while loading or on error
  const displayCount = contentCount ?? fallbackCount;

  return (
    <div className="mb-16 text-3xl font-light text-gray-900 sm:text-4xl md:text-5xl">
      {displayCount.toLocaleString()} pieces of content published on TabNews
    </div>
  );
}
