'use client';

import { useEffect, useState, useRef } from 'react';
import dynamic from 'next/dynamic';

const LazyEssentials = dynamic(() => import('./watch-essentials'), {
  loading: () => <p className="text-center py-10">Loading essentials...</p>,
  ssr: false,
});

export default function WatchEssentialsWrapper() {
  const [visible, setVisible] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setVisible(true);
    }, { threshold: 0.2 });

    if (containerRef.current) observer.observe(containerRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={containerRef}>
      {visible ? <LazyEssentials /> : <p className="text-center py-10">Loading essentials...</p>}
    </div>
  );
}
