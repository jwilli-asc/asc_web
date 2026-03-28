"use client";

import { useState, useEffect } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  Cog,
  FlaskConical,
  Cpu,
  Atom,
  Rocket,
  Lightbulb,
  Microscope,
  Wrench,
  Binary,
  Zap,
} from "lucide-react";

const icons = [
  { Icon: Cog, x: "10%", y: "15%", size: 32, duration: 8 },
  { Icon: FlaskConical, x: "85%", y: "20%", size: 28, duration: 10 },
  { Icon: Cpu, x: "20%", y: "70%", size: 24, duration: 9 },
  { Icon: Atom, x: "75%", y: "75%", size: 36, duration: 11 },
  { Icon: Rocket, x: "50%", y: "10%", size: 30, duration: 7 },
  { Icon: Lightbulb, x: "90%", y: "55%", size: 26, duration: 12 },
  { Icon: Microscope, x: "5%", y: "45%", size: 28, duration: 9 },
  { Icon: Wrench, x: "65%", y: "85%", size: 24, duration: 10 },
  { Icon: Binary, x: "35%", y: "85%", size: 22, duration: 8 },
  { Icon: Zap, x: "45%", y: "30%", size: 20, duration: 11 },
];

export default function FloatingIcons() {
  const prefersReducedMotion = useReducedMotion();
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 767px)");
    setIsMobile(mql.matches);
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mql.addEventListener("change", handler);
    return () => mql.removeEventListener("change", handler);
  }, []);

  if (prefersReducedMotion) return null;

  const visibleIcons = isMobile ? icons.slice(0, 5) : icons;

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
      {visibleIcons.map(({ Icon, x, y, size, duration }, i) => (
        <motion.div
          key={i}
          className="absolute text-white/[0.07]"
          style={{ left: x, top: y }}
          animate={{
            y: [0, -15, 0, 15, 0],
            rotate: [0, 5, 0, -5, 0],
          }}
          transition={{
            duration,
            repeat: Infinity,
            ease: "easeInOut",
            delay: i * 0.5,
          }}
        >
          <Icon size={size} />
        </motion.div>
      ))}
    </div>
  );
}
