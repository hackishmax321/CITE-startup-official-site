"use client";

import { useEffect, useRef } from "react";
import "./styles.css";

/**
 * Animated GIF version of the brain visual.
 *
 * Keeps the same API as the previous react-three-fiber component:
 *   <BrainCanvas mouseX={mouseX} mouseY={mouseY} />
 *
 * mouseX / mouseY are in [-1, 1] and drive a subtle 3D parallax tilt
 * and a soft glow that follows the cursor — so the whole left panel
 * still feels alive without a WebGL canvas.
 */
export default function BrainAnimateCanvas({
  mouseX = 0,
  mouseY = 0,
  src = "/3d/neon-ai-brain-signal.gif",
  alt = "Neon AI brain signal animation",
}) {
  const wrapRef = useRef(null);
  const glowRef = useRef(null);

  // Parallax tilt + cursor-following glow, smoothed via rAF
  useEffect(() => {
    const wrap = wrapRef.current;
    const glow = glowRef.current;
    if (!wrap || !glow) return;

    let rafId;
    let curX = 0;
    let curY = 0;
    const target = { x: 0, y: 0 };

    const onMove = () => {
      target.x = mouseX;
      target.y = mouseY;
    };

    // Prime the target on first run
    onMove();

    const tick = () => {
      // Ease toward target for that buttery damped feel
      curX += (target.x - curX) * 0.06;
      curY += (target.y - curY) * 0.06;

      const rotY = curX * 12;      // deg
      const rotX = -curY * 10;     // deg
      const translateX = curX * 10; // px
      const translateY = curY * 8;  // px

      wrap.style.transform =
        `perspective(900px) rotateX(${rotX}deg) rotateY(${rotY}deg) translate3d(${translateX}px, ${translateY}px, 0)`;

      // Cursor-following glow position, centered around 50%
      glow.style.left = `${50 + curX * 22}%`;
      glow.style.top = `${50 + curY * 22}%`;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => cancelAnimationFrame(rafId);
  }, [mouseX, mouseY]);

  return (
    <div className="brain-canvas" aria-hidden="true">
      {/* Ambient glows behind the GIF */}
      <div className="brain-canvas__ambient brain-canvas__ambient--teal" />
      <div className="brain-canvas__ambient brain-canvas__ambient--blue" />

      {/* Cursor-following soft light */}
      <div ref={glowRef} className="brain-canvas__cursor-glow" />

      {/* The GIF itself, with parallax tilt */}
      <div ref={wrapRef} className="brain-canvas__gif-wrap">
        <img
          src={src}
          alt={alt}
          className="brain-canvas__gif"
          draggable={false}
          loading="eager"
        />
      </div>

      {/* Scanline / vignette overlay for the "signal" feel */}
      <div className="brain-canvas__scanlines" />
      <div className="brain-canvas__vignette" />
    </div>
  );
}