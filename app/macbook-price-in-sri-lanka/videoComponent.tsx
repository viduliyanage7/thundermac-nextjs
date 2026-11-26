'use client';

import { useEffect, useRef } from 'react';
import { useMobileViewport, useVideoSource } from "@/components/Hero/useVideoSource";

const lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export default function InteractiveVideo() {
    const containerRef = useRef<HTMLDivElement>(null);
    const frameRef = useRef<HTMLDivElement>(null);

    const scrollYRef = useRef(0);
    const animRAF = useRef<number | null>(null);
    const scheduled = useRef(false);

    const videoRef = useRef<HTMLVideoElement | null>(null);
    const isMobile = useMobileViewport();
    const source = isMobile
        ? "https://vz-df10def1-2f0.b-cdn.net/7a3be10a-35b5-41a4-8d58-c8d96b287a79/playlist.m3u8"
        : "https://vz-df10def1-2f0.b-cdn.net/6ff35def-499d-468b-be9b-ec072de693b2/playlist.m3u8";
    useVideoSource(videoRef, isMobile === null ? null : source);

    // ---- Scroll-driven animation without perpetual loop ----
    useEffect(() => {
        const onScroll = () => {
            scrollYRef.current = window.scrollY;
            if (!scheduled.current) {
                scheduled.current = true;
                animRAF.current = requestAnimationFrame(runAnimationStep);
            }
        };

        const runAnimationStep = () => {
            scheduled.current = false;

            const SCROLL_THRESHOLD = 220;
            const MAX_RANGE = 150;

            const effective = Math.max(0, scrollYRef.current - SCROLL_THRESHOLD);
            const clamped = Math.min(effective, MAX_RANGE);

            const isMobile = window.innerWidth < 768;
            const maxRadius = isMobile ? 20 : 20;
            const maxScaleInset = isMobile ? 0.06 : 0.11; // visual “padding” via scale

            const t = clamped / MAX_RANGE;

            const targetRadius = maxRadius * t;
            const targetScale = 1 - maxScaleInset * t;

            const frame = frameRef.current;
            const video = videoRef.current;

            if (frame) {
                const prevScale = parseFloat(frame.dataset.scale || '1');
                const nextScale = lerp(prevScale, targetScale, 0.12);
                frame.style.transform = `scale(${nextScale})`;
                frame.dataset.scale = String(nextScale);
            }
            if (video) {
                const prevR = parseFloat(video.dataset.r || '0');
                const nextR = lerp(prevR, targetRadius, 0.12);
                video.style.borderRadius = `${nextR}px`;
                video.dataset.r = String(nextR);
            }

            // stop requesting frames unless another scroll arrives
            animRAF.current = null;
        };

        // passive listener to avoid blocking scrolling
        window.addEventListener('scroll', onScroll, { passive: true });
        return () => {
            window.removeEventListener('scroll', onScroll);
            if (animRAF.current) cancelAnimationFrame(animRAF.current);
        };
    }, []);

    return (
        <div
            ref={containerRef}
            className="w-full h-auto overflow-hidden relative"
            style={{ boxSizing: 'border-box' }}
        >
            {/* frame wrapper for scale transform (no layout thrash) */}
            <div
                ref={frameRef}
                className="relative z-20"
                style={{ transformOrigin: 'center', willChange: 'transform' }}
            >
                <div className="relative w-full h-screen overflow-hidden">
                <video
                    ref={videoRef}
                    className="absolute inset-0 w-full h-full object-cover"
                    autoPlay
                    muted
                    playsInline
                    loop
                    poster={
                        isMobile
                            ? "https://vz-df10def1-2f0.b-cdn.net/7a3be10a-35b5-41a4-8d58-c8d96b287a79/thumbnail.jpg"
                            : "https://vz-df10def1-2f0.b-cdn.net/6ff35def-499d-468b-be9b-ec072de693b2/thumbnail.jpg"
                    }
                />
                </div>
            </div>
        </div>
    );
}

