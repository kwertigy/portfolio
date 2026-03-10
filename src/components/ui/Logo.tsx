"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Logo() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div
      className="cursor-pointer font-bold text-xl tracking-tighter uppercase"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center gap-2">
        <span className="text-xs font-normal text-muted tracking-normal normal-case">
          PORTFOLIO
        </span>
        <div className="flex gap-1">
          <span className="w-2 h-2 rounded-full bg-red-500" />
          <span className="w-2 h-2 rounded-full bg-red-500" />
        </div>
      </div>
      <AnimatePresence mode="wait">
        {isHovered ? (
          <motion.span
            key="kwertigy"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="block text-red-500"
          >
            KWERTIGY
          </motion.span>
        ) : (
          <motion.span
            key="kalyan"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="block text-foreground"
          >
            KALYAN
          </motion.span>
        )}
      </AnimatePresence>
    </div>
  );
}
