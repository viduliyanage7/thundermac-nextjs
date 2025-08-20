'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';

const lerp = (start: number, end: number, t: number) => start + (end - start) * t;

const InteractiveVideo: React.FC = () => {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [scrollY, setScrollY] = useState(0);
    const currentRef = useRef({ padding: 0, borderRadius: 0 });

    const SCROLL_THRESHOLD = 220;

    useEffect(() => {
        const handleScroll = () => {
            setScrollY(window.scrollY);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        const animate = () => {
            const effectiveScroll = Math.max(0, scrollY - SCROLL_THRESHOLD);
            const clampedScroll = Math.min(effectiveScroll, 150); // Now animation starts from scrollY=50

            const screenWidth = window.innerWidth;

            // Adjust these max values based on screen size
            const maxPadding = screenWidth < 768 ? 30 : 80;      // Less padding on small screens
            const maxRadius = screenWidth < 768 ? 40 : 100;      // Less border-radius on small screens

            const targetPadding = (clampedScroll / 150) * maxPadding;
            const targetRadius = (clampedScroll / 150) * maxRadius;


            // Smoothly interpolate values
            currentRef.current.padding = lerp(currentRef.current.padding, targetPadding, 0.1);
            currentRef.current.borderRadius = lerp(currentRef.current.borderRadius, targetRadius, 0.1);

            const video = videoRef.current;
            if (video) {
                video.style.padding = `${currentRef.current.padding}px`;
                video.style.borderRadius = `${currentRef.current.borderRadius}px`;
            }

            requestAnimationFrame(animate);
        };

        animate();
    }, [scrollY]);

    return (
        <div className="w-full h-full overflow-hidden relative cursor-pointer">

            <Image
                src="/AirPods/airpod-banner.jpg"
                alt="Hero Image"
                width={1054}
                height={680}
                priority
                className="object-contain mt-[100px] w-full"
            />
        </div>
    );
};

export default InteractiveVideo;
