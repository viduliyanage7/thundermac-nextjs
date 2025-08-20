'use client';

import { useEffect, useRef, useState } from 'react';

const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

const InteractiveVideo: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const scrollRef = useRef(0);
    const currentRef = useRef({ padding: 0, borderRadius: 0 });
    const [isMobile, setIsMobile] = useState(false);

    const SCROLL_THRESHOLD = 50;

    // ✅ Handle mobile/desktop screen size
    useEffect(() => {
        const handleResize = () => setIsMobile(window.innerWidth < 768);
        handleResize(); 
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // ✅ Scroll listener (no re-renders)
    useEffect(() => {
        const handleScroll = () => {
            scrollRef.current = window.scrollY;
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // ✅ Smooth animation for padding & border-radius
    useEffect(() => {
        let animationFrameId: number;

        const animate = () => {
            const effectiveScroll = Math.max(0, scrollRef.current - SCROLL_THRESHOLD);
            const clampedScroll = Math.min(effectiveScroll, 150);

            const maxPadding = isMobile ? 30 : 80;
            const maxRadius = isMobile ? 40 : 100;

            const targetPadding = (clampedScroll / 150) * maxPadding;
            const targetRadius = (clampedScroll / 150) * maxRadius;

            currentRef.current.padding = lerp(currentRef.current.padding, targetPadding, 0.1);
            currentRef.current.borderRadius = lerp(currentRef.current.borderRadius, targetRadius, 0.1);

            const video = videoRef.current;
            if (video) {
                video.style.padding = `${currentRef.current.padding}px`;
                video.style.borderRadius = `${currentRef.current.borderRadius}px`;
            }

            animationFrameId = requestAnimationFrame(animate);
        };

        animationFrameId = requestAnimationFrame(animate);
        return () => cancelAnimationFrame(animationFrameId);
    }, [isMobile]);

    return (
        <div className="w-full h-full overflow-hidden relative cursor-pointer">
            <video
                ref={videoRef}
                autoPlay
                muted
                playsInline
                preload="auto"
                loop
                className={`w-full object-cover box-border ${isMobile ? 'aspect-[9/16]' : 'aspect-[16/9]'}`}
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
};

export default InteractiveVideo;
