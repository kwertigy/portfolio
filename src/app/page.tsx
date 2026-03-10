import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Logo from "@/components/ui/Logo";
import VideoTrailer from "@/components/ui/VideoTrailer";
import EditFramesCarousel from "@/components/ui/EditFramesCarousel";
import SmoothBackground from "@/components/providers/SmoothBackground";
import ParallaxHeroImages from "@/components/ui/ParallaxHeroImages";
import AutoPlayVideo from "@/components/ui/AutoPlayVideo";
import { FloatingDock } from "@/components/ui/FloatingDock";
import {
  IconHome,
  IconBriefcase,
  IconFlask,
  IconBrandGithub,
  IconBrandLinkedin,
  IconMail,
} from "@tabler/icons-react";

const dockLinks = [
  {
    title: "Home",
    icon: <IconHome className="h-full w-full text-neutral-400" />,
    href: "/",
  },
  {
    title: "Work",
    icon: <IconBriefcase className="h-full w-full text-neutral-400" />,
    href: "/work",
  },
  {
    title: "Lab",
    icon: <IconFlask className="h-full w-full text-neutral-400" />,
    href: "/lab",
  },
  {
    title: "GitHub",
    icon: <IconBrandGithub className="h-full w-full text-neutral-400" />,
    href: "https://github.com",
  },
  {
    title: "LinkedIn",
    icon: <IconBrandLinkedin className="h-full w-full text-neutral-400" />,
    href: "https://linkedin.com",
  },
  {
    title: "Contact",
    icon: <IconMail className="h-full w-full text-neutral-400" />,
    href: "mailto:hello@example.com",
  },
];

const heroImages = [
  { src: "/hero/img-1.jpg", alt: "Work 1" },
  { src: "/hero/img-2.jpg", alt: "Work 2" },
  { src: "/hero/img-3.jpg", alt: "Work 3" },
  { src: "/hero/img-4.jpg", alt: "Work 4" },
  { src: "/hero/img-5.jpg", alt: "Work 5" },
];

export default function Home() {
  return (
    <>
      {/* Seamless background gradient logic */}
      <SmoothBackground />

      {/* Hero Section - White */}
      <section className="relative min-h-screen bg-white text-black flex">
        {/* Left: Logo */}
        <div className="absolute top-8 left-8 z-10">
          <Logo />
        </div>

        {/* Center: Parallax Hero Images */}
        <div className="flex-1 flex items-center justify-center relative">
          <div className="relative w-[450px] h-[350px]">
            <ParallaxHeroImages images={heroImages} />
          </div>
        </div>

        {/* Right: Bold Typography Element */}
        <div className="flex-1 flex items-center justify-center">
          <div className="text-[80px] md:text-[120px] font-black leading-[0.85] tracking-tightest select-none">
            <div>KAL</div>
            <div>YAN</div>
          </div>
        </div>
      </section>

      {/* Intro Section */}
      <section className="relative min-h-screen bg-black text-white flex items-center px-6 md:px-12 lg:px-24 py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-16 items-center w-full max-w-6xl mx-auto">
          {/* Left: Intro Text - Minimalist sizing */}
          <div>
            <p className="text-2xl md:text-3xl lg:text-4xl font-normal leading-snug tracking-tight">
              I'm{" "}
              <span className="font-semibold">Kalyan</span>
              <span className="text-muted"> — a 20-year-old</span>
              <br />
              <span className="font-semibold">Motion / Graphic Designer</span>
              <br />
              <span className="text-muted">&</span>{" "}
              <span className="font-semibold">Computer Science student</span>
              <br />
              <span className="text-muted">based in</span>{" "}
              <span className="font-semibold">Bangalore.</span>
            </p>
          </div>

          {/* Right: Video/Image */}
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-charcoal">
            <AutoPlayVideo
              src="/video.mp4"
              posterSrc="/poster.jpg"
              className="h-full w-full"
            />
            <div className="absolute bottom-3 left-3 text-[10px] text-white/40 font-mono uppercase tracking-wider">
              ikaro replay wraps
            </div>
          </div>
        </div>
      </section>

      {/* Edit Frames Carousel */}
      <EditFramesCarousel />

      {/* Full-screen Video Trailer Section */}
      <VideoTrailer />

      {/* Work Section - Triggers background gradient */}
      <section
        id="work-section"
        className="min-h-screen flex flex-col justify-center px-6 md:px-12 lg:px-24 py-24"
      >
        <div className="max-w-3xl">
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tightest text-white leading-[1]">
            Selected
            <br />
            <span className="text-muted">Work</span>
          </h2>

          <p className="mt-6 text-base md:text-lg text-muted max-w-md leading-relaxed">
            Bridging the gap between design and engineering. Building
            performant, accessible, and visually compelling interfaces.
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/work"
              className="group inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white text-background text-sm font-medium transition-all duration-300 hover:gap-3"
            >
              View All Work
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>

            <Link
              href="/lab"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-white/15 text-white text-sm font-medium transition-colors duration-300 hover:bg-white/5"
            >
              Explore Lab
            </Link>
          </div>
        </div>
      </section>

      {/* Status indicator */}
      <div className="fixed bottom-8 left-6 md:left-12 lg:left-24 flex items-center gap-2.5 z-50">
        <span className="relative flex h-1.5 w-1.5">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-green-500"></span>
        </span>
        <span className="text-xs text-muted">Available for work</span>
      </div>

      {/* Floating Dock Navigation */}
      <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50">
        <FloatingDock items={dockLinks} />
      </div>
    </>
  );
}
