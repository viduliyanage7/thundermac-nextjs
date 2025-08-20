'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';

const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

const InteractiveVideo: React.FC = () => {
    const containerRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement>(null);
    const scrollRef = useRef(0);
    const currentRef = useRef({ padding: 0, borderRadius: 0 });

    const [videoSrc, setVideoSrc] = useState('/iPhone/iphone_trailer_large.mp4');
    const [imgSrc, setImgSrc] = useState('/iPhone/iphone_hero_large.jpg');
    const [videoLoaded, setVideoLoaded] = useState(false);

    const SCROLL_THRESHOLD = 220;

    // Set video source and detect screen size
    useEffect(() => {
        const handleResize = () => {
            const isMobileView = window.innerWidth < 768;
            setVideoSrc(
                isMobileView
                    ? '/iPhone/iphone_trailer_small.mp4'
                    : '/iPhone/iphone_trailer_large.mp4'
            );
            setImgSrc(
                isMobileView
                    ? '/iPhone/iphone_hero_small.jpg'
                    : '/iPhone/iphone_hero_large.jpg'
            );
        };

        handleResize();
        window.addEventListener('resize', handleResize);
        return () => window.removeEventListener('resize', handleResize);
    }, []);

    useEffect(() => {
        const handleScroll = () => {
            scrollRef.current = window.scrollY;
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        let animationFrame: number;

        const animate = () => {
            const effectiveScroll = Math.max(0, scrollRef.current - SCROLL_THRESHOLD);
            const clampedScroll = Math.min(effectiveScroll, 150);

            const screenWidth = window.innerWidth;
            const maxPadding = screenWidth < 768 ? 30 : 80;
            const maxRadius = screenWidth < 768 ? 20 : 20;

            const targetPadding = (clampedScroll / 150) * maxPadding;
            const targetRadius = (clampedScroll / 150) * maxRadius;

            currentRef.current.padding = lerp(currentRef.current.padding, targetPadding, 0.1);
            currentRef.current.borderRadius = lerp(currentRef.current.borderRadius, targetRadius, 0.1);

            const container = containerRef.current;
            const video = videoRef.current;

            if (container) {
                container.style.padding = `${currentRef.current.padding}px`;
                container.style.borderRadius = `${currentRef.current.borderRadius}px`;
            }
            if (video) {
                video.style.borderRadius = `${currentRef.current.borderRadius}px`;
            }

            animationFrame = requestAnimationFrame(animate);
        };

        animate();
        return () => cancelAnimationFrame(animationFrame);
    }, []);

    return (
        <div
            ref={containerRef}
            className="w-full h-full overflow-hidden relative cursor-pointer"
            style={{ boxSizing: 'border-box' }}
        >
            {/* Placeholder Image based on screen size */}
            {!videoLoaded && (
                <div className="relative w-full h-[700px]">
                    <Image
                        src={imgSrc}
                        alt="Mac Banner"
                        fill
                        priority
                        sizes="100vw"
                        style={{
                            borderRadius: `${currentRef.current.borderRadius}px`,
                            objectFit: 'cover'
                        }}
                    />
                </div>
            )}

            <video
                ref={videoRef}
                muted
                autoPlay
                playsInline
                preload="auto"
                loop
                src={videoSrc}
                onLoadedData={() => setVideoLoaded(true)}
                className="w-full h-full object-cover relative z-20"
                style={{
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
