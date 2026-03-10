"use client";

import { useRef, useEffect, useState, useCallback } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface MarqueeFrame {
  src: string;
  alt: string;
  aspectRatio: "portrait" | "landscape" | "square";
}

const frames: MarqueeFrame[] = [
  { src: "/frames/frame-1.jpg", alt: "Edit Frame 1", aspectRatio: "portrait" },
  { src: "/frames/frame-2.jpg", alt: "Edit Frame 2", aspectRatio: "landscape" },
  { src: "/frames/frame-3.jpg", alt: "Edit Frame 3", aspectRatio: "square" },
  { src: "/frames/frame-4.jpg", alt: "Edit Frame 4", aspectRatio: "portrait" },
  { src: "/frames/frame-5.jpg", alt: "Edit Frame 5", aspectRatio: "landscape" },
  { src: "/frames/frame-6.jpg", alt: "Edit Frame 6", aspectRatio: "portrait" },
  { src: "/frames/frame-7.jpg", alt: "Edit Frame 7", aspectRatio: "landscape" },
];

const aspectClasses = {
  portrait: "aspect-[4/5] w-[280px] md:w-[320px]",
  landscape: "aspect-video w-[400px] md:w-[480px]",
  square: "aspect-square w-[280px] md:w-[320px]",
};

export default function EditFramesCarousel() {
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const velocityRef = useRef(0);
  const lastXRef = useRef(0);
  const lastTimeRef = useRef(0);
  const animationRef = useRef<number | null>(null);
  const autoScrollRef = useRef<gsap.core.Tween | null>(null);

  // Duplicate frames for seamless loop
  const duplicatedFrames = [...frames, ...frames, ...frames];

  // Auto-scroll animation
  useGSAP(
    () => {
      if (!trackRef.current) return;

      const track = trackRef.current;
      const totalWidth = track.scrollWidth / 3;

      // Set initial position
      gsap.set(track, { x: 0 });

      // Create infinite auto-scroll
      autoScrollRef.current = gsap.to(track, {
        x: -totalWidth,
        duration: 40,
        ease: "none",
        repeat: -1,
        modifiers: {
          x: gsap.utils.unitize((x) => parseFloat(x) % totalWidth),
        },
      });
    },
    { scope: containerRef }
  );

  // Pause auto-scroll when dragging
  useEffect(() => {
    if (isDragging && autoScrollRef.current) {
      autoScrollRef.current.pause();
    } else if (!isDragging && autoScrollRef.current) {
      // Resume with slight delay for smooth transition
      setTimeout(() => {
        autoScrollRef.current?.resume();
      }, 100);
    }
  }, [isDragging]);

  // Inertia decay animation
  const applyInertia = useCallback(() => {
    if (!trackRef.current || Math.abs(velocityRef.current) < 0.5) {
      return;
    }

    const friction = 0.95;
    velocityRef.current *= friction;

    const currentX = gsap.getProperty(trackRef.current, "x") as number;
    const newX = currentX + velocityRef.current;
    const totalWidth = trackRef.current.scrollWidth / 3;

    // Wrap around for infinite scroll
    const wrappedX = ((newX % totalWidth) + totalWidth) % totalWidth - totalWidth;

    gsap.set(trackRef.current, { x: wrappedX });

    if (Math.abs(velocityRef.current) > 0.5) {
      animationRef.current = requestAnimationFrame(applyInertia);
    }
  }, []);

  // Mouse/Touch handlers
  const handleDragStart = (clientX: number) => {
    if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    setIsDragging(true);
    setStartX(clientX);
    const currentX = gsap.getProperty(trackRef.current, "x") as number;
    setScrollLeft(currentX);
    lastXRef.current = clientX;
    lastTimeRef.current = Date.now();
    velocityRef.current = 0;
  };

  const handleDragMove = (clientX: number) => {
    if (!isDragging || !trackRef.current) return;

    const x = clientX;
    const walk = (x - startX) * 1.5; // Multiplier for drag sensitivity
    const newX = scrollLeft + walk;
    const totalWidth = trackRef.current.scrollWidth / 3;

    // Wrap around
    const wrappedX = ((newX % totalWidth) + totalWidth) % totalWidth - totalWidth;

    gsap.set(trackRef.current, { x: wrappedX });

    // Calculate velocity for inertia
    const now = Date.now();
    const dt = now - lastTimeRef.current;
    if (dt > 0) {
      velocityRef.current = ((x - lastXRef.current) / dt) * 16; // Normalize to ~60fps
    }
    lastXRef.current = x;
    lastTimeRef.current = now;
  };

  const handleDragEnd = () => {
    setIsDragging(false);
    // Apply inertia
    if (Math.abs(velocityRef.current) > 2) {
      animationRef.current = requestAnimationFrame(applyInertia);
    }
  };

  // Mouse events
  const onMouseDown = (e: React.MouseEvent) => {
    e.preventDefault();
    handleDragStart(e.clientX);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    handleDragMove(e.clientX);
  };

  const onMouseUp = () => {
    handleDragEnd();
  };

  const onMouseLeave = () => {
    if (isDragging) {
      handleDragEnd();
    }
  };

  // Touch events
  const onTouchStart = (e: React.TouchEvent) => {
    handleDragStart(e.touches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleDragMove(e.touches[0].clientX);
  };

  const onTouchEnd = () => {
    handleDragEnd();
  };

  return (
    <section
      ref={containerRef}
      className="relative py-16 md:py-24 overflow-hidden bg-black"
    >
      {/* Section Label */}
      <div className="px-6 md:px-12 lg:px-24 mb-8">
        <span className="text-xs uppercase tracking-widest text-muted">
          Edit Frames
        </span>
        <span className="text-xs text-muted/50 ml-4">— drag to explore</span>
      </div>

      {/* Draggable Marquee Container */}
      <div
        className={cn(
          "relative w-full overflow-hidden",
          isDragging ? "cursor-grabbing" : "cursor-grab"
        )}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseLeave}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        <div
          ref={trackRef}
          className="flex gap-4 md:gap-6 will-change-transform"
          style={{ touchAction: "pan-y" }}
        >
          {duplicatedFrames.map((frame, index) => (
            <div
              key={`${frame.alt}-${index}`}
              className={cn(
                "relative flex-shrink-0 rounded-2xl overflow-hidden",
                "transition-all duration-500 ease-out",
                "grayscale-[30%] hover:grayscale-0",
                "opacity-60 hover:opacity-100",
                "hover:scale-105",
                "group",
                aspectClasses[frame.aspectRatio],
                isDragging && "pointer-events-none"
              )}
            >
              {/* Placeholder background - replace with actual images */}
              <div className="absolute inset-0 bg-charcoal-light" />

              {/* Uncomment when you have actual images */}
              {/* <Image
                src={frame.src}
                alt={frame.alt}
                fill
                className="object-cover transition-transform duration-700 group-hover:scale-110"
                draggable={false}
              /> */}

              {/* Frame number overlay */}
              <div className="absolute bottom-4 left-4 text-xs text-white/60 font-mono">
                {String((index % frames.length) + 1).padStart(2, "0")}
              </div>

              {/* Hover gradient */}
              <div
                className={cn(
                  "absolute inset-0 bg-gradient-to-t from-black/40 to-transparent",
                  "opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                )}
              />
            </div>
          ))}
        </div>
      </div>

      {/* Gradient masks for edge fade */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-black to-transparent pointer-events-none z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-black to-transparent pointer-events-none z-10" />
    </section>
  );
}
