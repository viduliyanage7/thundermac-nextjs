"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { useMobileViewport, useVideoSource } from "./useVideoSource";

const COLLECTION_IDS = {
  mobile: "1eb6862b-ba1e-449f-a761-3fb680f7b053",
  desktop: "705eb727-bd5a-4ac6-b476-50663bb9c53d",
};

interface VideoItem {
  guid: string;
  title: string;
  hlsUrl: string;
  posterUrl: string;
}

async function fetchCollectionVideos(collectionId: string, signal: AbortSignal): Promise<VideoItem[]> {
  const res = await fetch(`/api/hero-videos?collectionId=${encodeURIComponent(collectionId)}`, { signal });
  if (!res.ok) throw new Error(`Failed to fetch videos: ${res.status}`);
  const data = await res.json();
  return data.videos as VideoItem[];
}

// ─── HLS Video Slide ──────────────────────────────────────────────────────────
function VideoSlide({ video }: { video: VideoItem }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  useVideoSource(videoRef, video.hlsUrl);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 w-full h-full object-cover"
      autoPlay
      muted
      playsInline
      loop
      poster={video.posterUrl}
      aria-label={video.title}
    />
  );
}

// ─── Main Hero Component ──────────────────────────────────────────────────────
export default function Hero() {
  const isMobile = useMobileViewport();
  const [videos, setVideos] = useState<VideoItem[]>([]);
  const [current, setCurrent] = useState(0);
  const [error, setError] = useState<string | null>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isMobile === null) return;
    const controller = new AbortController();
    setError(null);

    const collectionId = isMobile ? COLLECTION_IDS.mobile : COLLECTION_IDS.desktop;

    fetchCollectionVideos(collectionId, controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return;
        setCurrent(0);
        setVideos(items);
      })
      .catch((error) => {
        if (controller.signal.aborted) return;
        console.error(error);
        setError("Failed to load videos.");
      });

    return () => controller.abort();
  }, [isMobile]);

  useEffect(() => {
    if (videos.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % videos.length);
    }, 8000);
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [videos]);

  const goTo = useCallback(
    (idx: number) => {
      setCurrent(idx);
      if (intervalRef.current) clearInterval(intervalRef.current);
      intervalRef.current = setInterval(() => {
        setCurrent((c) => (c + 1) % videos.length);
      }, 8000);
    },
    [videos.length]
  );

  const prev = () => goTo((current - 1 + videos.length) % videos.length);
  const next = () => goTo((current + 1) % videos.length);

  return (
    <section className="relative w-full h-screen overflow-hidden bg-black">
      {videos[current] && (
        <VideoSlide key={videos[current].guid} video={videos[current]} />
      )}
      <div className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-t from-black/60 via-transparent to-black/20" />

      {error && (
        <div className="absolute inset-0 flex items-center justify-center z-30 text-white/70 text-sm">
          {error}
        </div>
      )}

      {videos.length > 1 && (
        <>
          <button
            onClick={prev}
            aria-label="Previous video"
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <button
            onClick={next}
            aria-label="Next video"
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-black/40 hover:bg-black/70 backdrop-blur-sm flex items-center justify-center text-white transition-all hover:scale-110"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className="w-5 h-5">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>

          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex gap-2">
            {videos.map((_, idx) => (
              <button
                key={idx}
                onClick={() => goTo(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`rounded-full transition-all duration-300 ${
                  idx === current
                    ? "w-6 h-2 bg-white"
                    : "w-2 h-2 bg-white/40 hover:bg-white/70"
                }`}
              />
            ))}
          </div>

          <div className="absolute bottom-6 right-6 z-20 text-white/50 text-xs tabular-nums">
            {current + 1} / {videos.length}
          </div>
        </>
      )}
    </section>
  );
}
