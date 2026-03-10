"use client";

import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Image from "next/image";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

interface ParallaxImage {
  src: string;
  alt: string;
  className?: string;
}

interface ParallaxHeroImagesProps {
  images: ParallaxImage[];
  className?: string;
}

export default function ParallaxHeroImages({
  images,
  className,
}: ParallaxHeroImagesProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const imageRefs = useRef<(HTMLDivElement | null)[]>([]);

  useGSAP(
    () => {
      if (!containerRef.current) return;

      imageRefs.current.forEach((imageEl, index) => {
        if (!imageEl) return;

        // Different parallax speeds for each image
        const speed = 0.3 + (index % 3) * 0.2;
        const direction = index % 2 === 0 ? 1 : -1;

        gsap.fromTo(
          imageEl,
          {
            y: 50 * direction * speed,
            rotate: -2 + index * 0.5,
          },
          {
            y: -50 * direction * speed,
            rotate: 2 - index * 0.5,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );

        // Hover animation
        imageEl.addEventListener("mouseenter", () => {
          gsap.to(imageEl, {
            scale: 1.05,
            zIndex: 20,
            duration: 0.3,
            ease: "power2.out",
          });
        });

        imageEl.addEventListener("mouseleave", () => {
          gsap.to(imageEl, {
            scale: 1,
            zIndex: 10,
            duration: 0.3,
            ease: "power2.out",
          });
        });
      });
    },
    { scope: containerRef }
  );

  // Predefined positions for scattered layout
  const positions = [
    { top: "5%", left: "10%", width: "140px", height: "180px" },
    { top: "15%", left: "35%", width: "120px", height: "150px" },
    { top: "40%", left: "20%", width: "100px", height: "130px" },
    { top: "25%", left: "55%", width: "90px", height: "120px" },
    { top: "50%", left: "45%", width: "110px", height: "140px" },
    { top: "60%", left: "15%", width: "80px", height: "100px" },
  ];

  return (
    <div
      ref={containerRef}
      className={cn("relative w-full h-full", className)}
    >
      {images.slice(0, 6).map((image, index) => (
        <div
          key={index}
          ref={(el) => {
            imageRefs.current[index] = el;
          }}
          className={cn(
            "absolute rounded-lg overflow-hidden shadow-2xl cursor-pointer",
            "transition-shadow duration-300 hover:shadow-3xl",
            "z-10",
            image.className
          )}
          style={{
            top: positions[index]?.top || `${10 + index * 15}%`,
            left: positions[index]?.left || `${10 + index * 12}%`,
            width: positions[index]?.width || "120px",
            height: positions[index]?.height || "150px",
          }}
        >
          {/* Placeholder if no image */}
          <div className="absolute inset-0 bg-gradient-to-br from-charcoal-light to-charcoal" />
          
          {/* Actual image - uncomment when you have images */}
          {/* <Image
            src={image.src}
            alt={image.alt}
            fill
            className="object-cover"
          /> */}
          
          {/* Number overlay */}
          <div className="absolute bottom-2 right-2 text-[10px] text-white/40 font-mono">
            {String(index + 1).padStart(2, "0")}
          </div>
        </div>
      ))}
    </div>
  );
}
