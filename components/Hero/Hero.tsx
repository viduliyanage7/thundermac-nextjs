'use client';

import { useEffect, useRef, useState } from 'react';

const Hero: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoSrc, setVideoSrc] = useState('/Home/Home-trailer-large.mp4');
  const [posterSrc, setPosterSrc] = useState('/Home/Home-hero-large.jpg');
  const [ready, setReady] = useState(false);

  // Pick sources by viewport
  useEffect(() => {
    const setSources = () => {
      const isMobile = window.innerWidth < 768;
      setVideoSrc(isMobile ? '/Home/Home-trailer-small.mp4' : '/Home/Home-trailer-large.mp4');
      setPosterSrc(isMobile ? '/Home/Home-hero-small.jpg' : '/Home/Home-hero-large.jpg');
    };
    setSources();
    window.addEventListener('resize', setSources);
    return () => window.removeEventListener('resize', setSources);
  }, []);

  // Consider it ready when we can actually render frames
  const markReady = () => setReady(true);
  useEffect(() => {
    // If the video is already sufficiently loaded (e.g., fast cache), mark ready
    const v = videoRef.current;
    if (v && v.readyState >= 3) setReady(true); // HAVE_FUTURE_DATA
  }, [videoSrc]);

  return (
    <div className="relative w-full h-[700px] overflow-hidden">
      <video
        ref={videoRef}
        muted
        playsInline
        autoPlay
        preload="auto"
        src={videoSrc}
        poster={posterSrc}
        // Fire on the earliest reliable events across browsers
        onCanPlay={markReady}
        onPlaying={markReady}
        onLoadedData={markReady}
        className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={() => {
          const v = videoRef.current;
          if (!v) return;
          if(v.paused) {
            v.play();
          } else {
            v.pause();
          }
        }}
      />
      {/* Optional solid fallback background while video fades in */}
      <div
        className={`absolute inset-0 transition-opacity duration-500 ${
          ready ? 'opacity-0 pointer-events-none' : 'opacity-100'
        }`}
        style={{
          backgroundImage: `url(${posterSrc})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
        aria-hidden
      />
    </div>
  );
};

export default Hero;
