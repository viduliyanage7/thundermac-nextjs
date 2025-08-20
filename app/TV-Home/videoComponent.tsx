'use client';

import { useEffect, useRef, useState } from 'react';

const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

const InteractiveVideo: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const [scrollY, setScrollY] = useState(0);
    const [videoSrc, setVideoSrc] = useState('/Mac/mac_trailer.mp4'); // default desktop
    const currentRef = useRef({ padding: 0, borderRadius: 0 });

    const SCROLL_THRESHOLD = 220;

    // Handle screen size for video source
    useEffect(() => {
        const handleResize = () => {
            setVideoSrc(window.innerWidth < 768
                ? '/TV/tv-hero-mobile.mp4'
                : '/TV/tv-hero.mp4'
            );
        };
        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    // Scroll listener
    useEffect(() => {
        const handleScroll = () => setScrollY(window.scrollY);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Smooth animation for padding & radius
    useEffect(() => {
        let animationFrame: number;

        const animate = () => {
            const effectiveScroll = Math.max(0, scrollY - SCROLL_THRESHOLD);
            const clampedScroll = Math.min(effectiveScroll, 150);

            const screenWidth = window.innerWidth;
            const maxPadding = screenWidth < 768 ? 30 : 80;
            const maxRadius = screenWidth < 768 ? 20 : 20; // 🔑 Rounded corner size

            const targetPadding = (clampedScroll / 150) * maxPadding;
            const targetRadius = (clampedScroll / 150) * maxRadius;

            currentRef.current.padding = lerp(currentRef.current.padding, targetPadding, 0.05);
            currentRef.current.borderRadius = lerp(currentRef.current.borderRadius, targetRadius, 0.05);

            const container = containerRef.current;
            if (container) {
                container.style.padding = `${currentRef.current.padding}px`;
                container.style.borderRadius = `${currentRef.current.borderRadius}px`;
            }

            const video = videoRef.current;
            if (video) {
                video.style.borderRadius = `${currentRef.current.borderRadius}px`;
            }

            animationFrame = requestAnimationFrame(animate);
        };

        animate();
        return () => cancelAnimationFrame(animationFrame);
    }, [scrollY]);

    return (
        <div
            ref={containerRef}
            className="w-full h-full overflow-hidden relative cursor-pointer"
            style={{ boxSizing: 'border-box' }}
        >
            <video
                ref={videoRef}
                muted
                autoPlay
                playsInline
                preload="auto"
                src={videoSrc}
                style={{
                    width: '100%',
                    height: '100%',
                    objectFit: 'cover',
                    borderRadius: `${currentRef.current.borderRadius}px`,
                }}
                onClick={() => {
                    const video = videoRef.current;
                    if (video?.paused) video.play();
                    else video?.pause();
                }}
            />
        </div>
    );
};

export default InteractiveVideo;
