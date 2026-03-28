"use client";

import { useRef, useState, useEffect, useCallback } from "react";
import { motion, useSpring } from "motion/react";

export default function EyesSVG() {
  const containerRef = useRef<SVGSVGElement>(null);
  const [leftOffset, setLeftOffset] = useState({ x: 0, y: 0 });
  const [rightOffset, setRightOffset] = useState({ x: 0, y: 0 });

  const maxRadius = 12;

  const calcOffset = useCallback(
    (eyeCx: number, eyeCy: number, mouseX: number, mouseY: number) => {
      const el = containerRef.current;
      if (!el) return { x: 0, y: 0 };
      const rect = el.getBoundingClientRect();
      const eyeScreenX = rect.left + (eyeCx / 200) * rect.width;
      const eyeScreenY = rect.top + (eyeCy / 120) * rect.height;

      const dx = mouseX - eyeScreenX;
      const dy = mouseY - eyeScreenY;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist === 0) return { x: 0, y: 0 };

      const ratio = (Math.min(dist, 200) / 200) * maxRadius;
      return { x: (dx / dist) * ratio, y: (dy / dist) * ratio };
    },
    []
  );

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      setLeftOffset(calcOffset(70, 60, e.clientX, e.clientY));
      setRightOffset(calcOffset(130, 60, e.clientX, e.clientY));
    };
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, [calcOffset]);

  return (
    <svg
      ref={containerRef}
      viewBox="0 0 200 120"
      className="w-48 h-28 md:w-64 md:h-36 lg:w-80 lg:h-44"
      aria-hidden="true"
    >
      <ellipse cx="70" cy="60" rx="35" ry="40" fill="white" />
      <Pupil cx={70 + leftOffset.x} cy={60 + leftOffset.y} />

      <ellipse cx="130" cy="60" rx="35" ry="40" fill="white" />
      <Pupil cx={130 + rightOffset.x} cy={60 + rightOffset.y} />
    </svg>
  );
}

function Pupil({ cx, cy }: { cx: number; cy: number }) {
  const springConfig = { stiffness: 200, damping: 20 };
  const x = useSpring(cx, springConfig);
  const y = useSpring(cy, springConfig);

  useEffect(() => {
    x.set(cx);
    y.set(cy);
  }, [cx, cy, x, y]);

  return (
    <>
      <motion.circle cx={x} cy={y} r="14" fill="#1a1a2e" />
      <motion.circle
        cx={x}
        cy={y}
        r="5"
        fill="white"
        style={{ translateX: -4, translateY: -4 }}
      />
    </>
  );
}
