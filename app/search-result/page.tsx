'use client';

import { Suspense } from 'react';
import SearchResult from './SearchResult';

export default function Page() {
  return (
    <Suspense fallback={<div>Loading search...</div>}>
      <SearchResult />
    </Suspense>
  );
}
