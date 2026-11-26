'use client';

import { useEffect, useRef } from 'react';

export default function InteractiveVideo() {
    const videoRef = useRef<HTMLVideoElement>(null);

    useEffect(() => {
        const video = videoRef.current;
        if (!video) return;

        const mobile = window.matchMedia('(width < 768px)');
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        let frame = 0;
        let visible = false;

        const update = () => {
            frame = 0;
            const progress = reducedMotion.matches ? 0 : Math.min(Math.max(window.scrollY - 50, 0), 150) / 150;
            video.style.padding = `${progress * (mobile.matches ? 30 : 80)}px`;
            video.style.borderRadius = `${progress * (mobile.matches ? 40 : 100)}px`;
        };

        const schedule = () => {
            if (visible && !frame) frame = requestAnimationFrame(update);
        };

        const observer = new IntersectionObserver(([entry]) => {
            visible = entry.isIntersecting;
            if (visible) {
                schedule();
            } else if (frame) {
                cancelAnimationFrame(frame);
                frame = 0;
            }
        });
        observer.observe(video);
        window.addEventListener('scroll', schedule, { passive: true });
        mobile.addEventListener('change', schedule);
        reducedMotion.addEventListener('change', schedule);

        return () => {
            observer.disconnect();
            if (frame) cancelAnimationFrame(frame);
            window.removeEventListener('scroll', schedule);
            mobile.removeEventListener('change', schedule);
            reducedMotion.removeEventListener('change', schedule);
        };
    }, []);

    return (
        <div className="w-full h-full overflow-hidden relative cursor-pointer">
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                loop
                className="aspect-[9/16] w-full box-border object-cover md:aspect-video"
                onClick={() => {
                    const video = videoRef.current;
                    if (video?.paused) video.play();
                    else video?.pause();
                }}
            >
                <source src="/AirPods/airpods_trailer.mp4" type="video/mp4" />
            </video>
        </div>
    );
}
