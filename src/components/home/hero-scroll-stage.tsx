"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import { Hero } from "@/components/home/hero";

export function HeroScrollStage() {
  const ref = useRef<HTMLDivElement | null>(null);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  const yRaw = useTransform(scrollYProgress, [0, 0.3], [360, 0]);
  const y = useSpring(yRaw, {
    stiffness: 100,
    damping: 15,
    mass: 1,
  });

  const scaleRaw = useTransform(scrollYProgress, [0, 0.3], [0.985, 1]);
  const scale = useSpring(scaleRaw, {
    stiffness: 140,
    damping: 24,
  });

  return (
    <section ref={ref} className="relative min-h-[160vh]">
      <div className="sticky top-0 flex items-start">
        <motion.div
          style={{ y, scale }}
          className="w-full pt-[34vh] sm:pt-[30vh] lg:pt-[24vh]"
        >
          <Hero />
        </motion.div>
      </div>
    </section>
  );
}