"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import "./styles.css";

const RADIUS = 22;
const CIRCUMFERENCE = 2 * Math.PI * RADIUS;

export default function BackToTop({
  scrollContainer,          // optional: ref or element to track instead of window
  showAfter = 0.15,         // fraction of scrollable height before it appears
  hideAtBottom = 0.02,      // fraction from bottom to hide it (near page end)
}) {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);
  const rafRef = useRef(null);

  useEffect(() => {
    const getTarget = () => {
      if (scrollContainer?.current) return scrollContainer.current;
      if (scrollContainer) return scrollContainer;
      return null;
    };

    const compute = () => {
      const el = getTarget();

      let scrollTop, scrollHeight, clientHeight;

      if (el) {
        scrollTop = el.scrollTop;
        scrollHeight = el.scrollHeight;
        clientHeight = el.clientHeight;
      } else {
        scrollTop = window.scrollY || document.documentElement.scrollTop;
        scrollHeight = document.documentElement.scrollHeight;
        clientHeight = window.innerHeight;
      }

      const max = Math.max(1, scrollHeight - clientHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / max));

      setProgress(ratio);

      // Show after `showAfter`, hide near the very bottom
      const shouldShow = ratio >= showAfter;

      setVisible(shouldShow);
    };

    const onScroll = () => {
      if (rafRef.current) return;
      rafRef.current = requestAnimationFrame(() => {
        compute();
        rafRef.current = null;
      });
    };

    compute();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    const el = getTarget();
    if (el) el.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (el) el.removeEventListener("scroll", onScroll);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
  }, [scrollContainer, showAfter, hideAtBottom]);

  const handleClick = () => {
    const el = scrollContainer?.current || scrollContainer;
    if (el) {
      el.scrollTo({ top: 0, behavior: "smooth" });
    } else {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const dashOffset = CIRCUMFERENCE * (1 - progress);

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label="Back to top"
      className={`back-to-top ${visible ? "is-visible" : ""}`}
    >
      {/* progress ring */}
      <svg
        className="back-to-top__ring"
        viewBox="0 0 56 56"
        aria-hidden="true"
      >
        <circle
          className="back-to-top__track"
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          strokeWidth="3"
        />
        <circle
          className="back-to-top__progress"
          cx="28"
          cy="28"
          r={RADIUS}
          fill="none"
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray={CIRCUMFERENCE}
          strokeDashoffset={dashOffset}
          transform="rotate(-90 28 28)"
        />
      </svg>

      {/* arrow */}
      <span className="back-to-top__icon">
        <ArrowUp className="h-5 w-5" strokeWidth={2.4} />
      </span>
    </button>
  );
}