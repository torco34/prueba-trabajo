"use client";

import { Pause } from "lucide-react";
import { useEffect, useState } from "react";

interface StepIndicatorProps {
  steps: number;
  autoPlay?: boolean;
  interval?: number;
}

export default function HeroSteps({
  steps,
  autoPlay = true,
  interval = 3000,
}: StepIndicatorProps) {
  const [current, setCurrent] = useState(1);
  const [isPaused, setIsPaused] = useState(!autoPlay);

  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev === steps ? 1 : prev + 1));
    }, interval);
    return () => clearInterval(timer);
  }, [isPaused, steps, interval]);

  return (
    <div className="flex items-center gap-4 bg-white rounded-full shadow p-4 px-6">
      {Array.from({ length: steps }).map((_, i) => {
        const step = i + 1;
        const isActive = step === current;
        return (
          <div
            key={step}
            onClick={() => setCurrent(step)}
            className={`w-16 h-16 flex items-center justify-center rounded-full border text-lg font-semibold transition-all duration-300 cursor-pointer
              ${
                isActive
                  ? "border-gray-900 text-gray-900"
                  : "border-gray-300 text-gray-400"
              }`}
          >
            <span>{String(step).padStart(2, "0")}</span>
          </div>
        );
      })}

      <button
        onClick={() => setIsPaused(!isPaused)}
        className="w-12 h-12 flex items-center justify-center rounded-full hover:bg-gray-100 transition"
      >
        <Pause className="w-6 h-6 text-black" />
      </button>
    </div>
  );
}
