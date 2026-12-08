"use client";

import { useEffect, useState } from "react";
import Image from "next/image";

export default function RouteLoadingScreen() {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    let current = 0;

    const interval = setInterval(() => {
      current += Math.random() * 12 + 4;

      if (current >= 90) {
        current = 90;
        clearInterval(interval);
      }

      setProgress(Math.floor(current));
    }, 60);

    const finishTimeout = setTimeout(() => {
      setProgress(100);

      setTimeout(() => {
        setVisible(false);
      }, 250);
    }, 850);

    return () => {
      clearInterval(interval);
      clearTimeout(finishTimeout);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className="fixed inset-0 z-[9999] flex items-center justify-center
        bg-black/70 backdrop-blur-xl transition-opacity duration-300"
      role="status"
      aria-label="Loading page"
    >
      <div className="flex w-[min(320px,80vw)] flex-col items-center">

        {/* Animated GIF - 5:2 ratio */}
        <div className="relative aspect-[5/2] w-full">
          <Image
            src="/3d/neon-ai-brain-signal-load.gif"
            alt="Loading"
            fill
            priority
            unoptimized
            className="object-contain"
          />
        </div>

        {/* Progress bar */}
        <div className="mt-5 h-1.5 w-40 overflow-hidden rounded-full bg-white/15">
          <div
            className="h-full rounded-full bg-gradient-to-r
              from-cyan-400 via-blue-500 to-purple-500
              transition-[width] duration-150 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Loading percentage */}
        <p className="mt-3 text-xs font-medium tracking-[0.25em] text-white/60">
          LOADING {progress}%
        </p>
      </div>
    </div>
  );
}