"use client";

import { useRef } from "react";
import Image from "next/image";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

export interface ProjectData {
  image: string;
  title: string;
  category: string;
  year: string;
  tags: string[];
}

interface WorkCardProps {
  project: ProjectData;
  className?: string;
}

export default function WorkCard({ project, className }: WorkCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (!cardRef.current || !imageRef.current) return;

      // Parallax effect on scroll
      gsap.fromTo(
        imageRef.current,
        { y: -30 },
        {
          y: 30,
          ease: "none",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        }
      );

      // Fade in animation
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 60 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: "power3.out",
          scrollTrigger: {
            trigger: cardRef.current,
            start: "top 85%",
            toggleActions: "play none none reverse",
          },
        }
      );
    },
    { scope: cardRef }
  );

  return (
    <div ref={cardRef} className={cn("group cursor-pointer", className)}>
      {/* Image Container */}
      <div className="relative aspect-video rounded-2xl overflow-hidden bg-charcoal-light">
        <div ref={imageRef} className="absolute inset-[-30px]">
          <Image
            src={project.image}
            alt={project.title}
            fill
            className={cn(
              "object-cover",
              "transition-transform duration-700 ease-out",
              "group-hover:scale-105"
            )}
          />
        </div>
        {/* Overlay on hover */}
        <div
          className={cn(
            "absolute inset-0 bg-black/0",
            "transition-colors duration-500",
            "group-hover:bg-black/20"
          )}
        />
      </div>

      {/* Metadata Grid */}
      <div className="mt-3 space-y-1.5">
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-base font-medium text-white tracking-tight">
            {project.title}
          </h3>
          <span className="text-xs text-muted/60 shrink-0">{project.year}</span>
        </div>

        <p className="text-xs text-muted">{project.category}</p>

        {/* Stack Tags */}
        <div className="flex flex-wrap gap-1.5 pt-0.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className={cn(
                "px-2 py-0.5 text-[10px] rounded-full",
                "bg-white/5 text-muted/80",
                "border border-white/5"
              )}
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
}
