"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import Hls from "hls.js";

interface VideoItem {
  guid: string;
  title: string;
  hlsUrl: string;
  posterUrl: string;
}

function VideoSlide({ video, active }: { video: VideoItem; active: boolean }) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hlsRef   = useRef<Hls | null>(null);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    hlsRef.current?.destroy();

    if (video.hlsUrl.endsWith('.mp4')) {
      el.src = video.hlsUrl;
    } else if (Hls.isSupported()) {
      const hls = new Hls({ autoStartLoad: true });
      hls.loadSource(video.hlsUrl);
      hls.attachMedia(el);
      hlsRef.current = hls;
    } else if (el.canPlayType("application/vnd.apple.mpegurl")) {
      el.src = video.hlsUrl;
    }

    return () => { hlsRef.current?.destroy(); el.removeAttribute('src'); el.load(); };
  }, [video.hlsUrl]);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;
    if (active) {
      el.play().catch(() => {});
    } else {
      el.pause();
      el.currentTime = 0;
    }
  }, [active]);

  return (
    <video
      ref={videoRef}
      className="absolute inset-0 w-full h-full object-cover object-center"
      muted
      playsInline
      loop
      poster={video.posterUrl}
      aria-label={video.title}
    />
  );
}

export default function HomeCarousel() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);
  const [videos,   setVideos]   = useState<VideoItem[]>([]);
  const [current,  setCurrent]  = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  // Detect mobile
  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 768);
    check();
    window.addEventListener("resize", check);
    return () => window.removeEventListener("resize", check);
  }, []);

  // Fetch videos whenever mobile/desktop switches
  useEffect(() => {
    if (isMobile === null) return;
    let cancelled = false;
    setCurrent(0);

    const type = isMobile ? "mobile" : "desktop";
    const appleVideo: VideoItem = {
      guid: `apple-vapor-${type}`,
      title: "Apple hero video",
      hlsUrl: `https://www.apple.com/105/media/us/home/2026/8516391c-1e00-4c98-a415-70f4a42024dc/anim/vapor/${isMobile ? 'small' : 'large'}_2x.mp4`,
      posterUrl: `https://Thundermac-Images.b-cdn.net/iphone_18_preload_2x_${isMobile ? "small" : "large"}.webp`,
    };

    setVideos([appleVideo]);

    fetch(`/api/hhs-videos?type=${type}`)
      .then((r) => {
        if (!r.ok) throw new Error(`Failed to fetch videos: ${r.status}`);
        return r.json();
      })
      .then((data) => {
        if (!cancelled) {
          setVideos([appleVideo, ...(data.videos ?? [])]);
        }
      })
      .catch(() => {
        if (!cancelled) setVideos([appleVideo]);
      });

    return () => { cancelled = true; };
  }, [isMobile]);

  // Auto-advance every 8s
  useEffect(() => {
    if (videos.length <= 1) return;
    intervalRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % videos.length);
    }, 8000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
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
    // Fill whatever height the parent gives it — no fixed h-screen here
    <section className="relative w-full h-full max-h-full overflow-hidden bg-black">
      <picture>
        <source media="(max-width: 767px)" srcSet="https://Thundermac-Images.b-cdn.net/iphone_18_preload_2x_small.webp" />
        <img src="https://Thundermac-Images.b-cdn.net/iphone_18_preload_2x_large.webp" alt="" fetchPriority="high" className="absolute inset-0 w-full h-full object-cover object-center" />
      </picture>
      {videos.map((video, idx) => (
        <div
          key={video.guid}
          className={`absolute inset-0 transition-opacity duration-700 ${
            idx === current ? "opacity-100 z-10" : "opacity-0 z-0"
          }`}
        >
          {(idx === current || idx === (current + 1) % videos.length) && (
            <VideoSlide video={video} active={idx === current} />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 z-10" />
        </div>
      ))}

      {videos.length > 1 && (
        <>
          {/* <button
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
          </button> */}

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

          {/* <div className="absolute bottom-6 right-6 z-20 text-white/50 text-xs tabular-nums">
            {current + 1} / {videos.length}
          </div> */}
        </>
      )}
    </section>
  );
}
