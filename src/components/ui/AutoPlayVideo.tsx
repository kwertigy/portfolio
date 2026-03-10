"use client";

import { useRef, useEffect, VideoHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

interface AutoPlayVideoProps extends VideoHTMLAttributes<HTMLVideoElement> {
  src: string;
  fallbackSrc?: string;
  posterSrc?: string;
  className?: string;
  overlay?: boolean;
}

export default function AutoPlayVideo({
  src,
  fallbackSrc,
  posterSrc,
  className,
  overlay = false,
  ...props
}: AutoPlayVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    // Force muted for autoplay (browser requirement)
    video.muted = true;
    video.playsInline = true;

    const playVideo = async () => {
      try {
        await video.play();
      } catch (err) {
        // Autoplay blocked - wait for user interaction
        const handleInteraction = () => {
          video.play().catch(() => {});
          document.removeEventListener("click", handleInteraction);
          document.removeEventListener("touchstart", handleInteraction);
          document.removeEventListener("scroll", handleInteraction);
        };
        document.addEventListener("click", handleInteraction, { once: true });
        document.addEventListener("touchstart", handleInteraction, { once: true });
        document.addEventListener("scroll", handleInteraction, { once: true });
      }
    };

    // Play when video is ready
    if (video.readyState >= 3) {
      playVideo();
    } else {
      video.addEventListener("canplay", playVideo, { once: true });
    }

    // Also try to play when video becomes visible
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            playVideo();
          }
        });
      },
      { threshold: 0.25 }
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="relative w-full h-full">
      <video
        ref={videoRef}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        poster={posterSrc}
        className={cn("w-full h-full object-cover", className)}
        {...props}
      >
        <source src={src} type="video/mp4" />
        {fallbackSrc && <source src={fallbackSrc} type="video/webm" />}
        Your browser does not support the video tag.
      </video>
      {overlay && (
        <div className="absolute inset-0 bg-black/10 pointer-events-none" />
      )}
    </div>
  );
}
