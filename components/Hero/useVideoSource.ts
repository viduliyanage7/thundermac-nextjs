"use client";

import { useEffect, useState, type RefObject } from "react";
import type Hls from "hls.js";

export function useMobileViewport() {
  const [isMobile, setIsMobile] = useState<boolean | null>(null);

  useEffect(() => {
    const mobile = window.matchMedia("(width < 768px)");
    const update = () => setIsMobile(mobile.matches);
    update();
    mobile.addEventListener("change", update);
    return () => mobile.removeEventListener("change", update);
  }, []);

  return isMobile;
}

export function useVideoSource(videoRef: RefObject<HTMLVideoElement | null>, source: string | null) {
  useEffect(() => {
    const video = videoRef.current;
    if (!video || !source) return;

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = source;
      return () => {
        video.removeAttribute("src");
        video.load();
      };
    }

    let disposed = false;
    let player: Hls | undefined;
    import("hls.js").then(({ default: Hls }) => {
      if (disposed || !Hls.isSupported()) return;
      player = new Hls();
      player.loadSource(source);
      player.attachMedia(video);
    }).catch((error) => {
      if (!disposed) console.error("Failed to load video player:", error);
    });

    return () => {
      disposed = true;
      player?.destroy();
    };
  }, [source, videoRef]);
}
