"use client";

import Link from "next/link";
import { cn } from "@/lib/utils";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/lab", label: "Lab" },
];

export default function Nav() {
  return (
    <header className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <nav
        className={cn(
          "flex items-center gap-1 px-2 py-2 rounded-full",
          "bg-charcoal/70 backdrop-blur-xl",
          "border border-white/10"
        )}
      >
        {navLinks.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            className={cn(
              "px-4 py-2 text-sm font-medium rounded-full",
              "text-white/70 hover:text-white",
              "transition-colors duration-300 ease-out",
              "hover:bg-white/5"
            )}
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
