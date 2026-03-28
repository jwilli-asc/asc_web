"use client";

import { useState, useEffect, useSyncExternalStore } from "react";
import { GRAND_OPENING_DATE } from "@/lib/constants";

function getTimeLeft(target: string) {
  const diff = new Date(target).getTime() - Date.now();
  if (diff <= 0) return null;
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

function useIsMounted() {
  return useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );
}

export default function CountdownBanner() {
  const mounted = useIsMounted();
  const [timeLeft, setTimeLeft] = useState<ReturnType<typeof getTimeLeft>>(
    null
  );

  useEffect(() => {
    const tick = () => setTimeLeft(getTimeLeft(GRAND_OPENING_DATE));
    tick();
    const interval = setInterval(tick, 1000);
    return () => clearInterval(interval);
  }, []);

  if (!mounted || !timeLeft) return null;

  const units = [
    { label: "Days", value: timeLeft.days },
    { label: "Hours", value: timeLeft.hours },
    { label: "Minutes", value: timeLeft.minutes },
    { label: "Seconds", value: timeLeft.seconds },
  ];

  return (
    <div className="bg-gradient-to-r from-secondary to-accent py-6 px-4">
      <div className="max-w-7xl mx-auto text-center">
        <h3 className="text-lg md:text-xl font-heading font-bold text-white mb-4">
          Austin STEM Center Grand Opening
        </h3>
        <div className="flex justify-center gap-4 md:gap-8">
          {units.map((unit) => (
            <div key={unit.label} className="flex flex-col items-center">
              <span className="text-2xl md:text-4xl font-heading font-bold text-white">
                {String(unit.value).padStart(2, "0")}
              </span>
              <span className="text-xs md:text-sm text-white/80 uppercase tracking-wider">
                {unit.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
