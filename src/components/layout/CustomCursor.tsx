"use client";

import React, { useEffect, useRef, useState } from "react";
import { useMotion } from "@/context/MotionContext";

export function CustomCursor() {
  const { motionEnabled, cursorLabel } = useMotion();
  const [finePointer, setFinePointer] = useState(false);
  const [isHoveringInteractive, setIsHoveringInteractive] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);
  const dotPosRef = useRef<HTMLDivElement>(null);
  const ringPosRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const mq = window.matchMedia("(pointer: fine)");
    setFinePointer(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setFinePointer(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useEffect(() => {
    if (!finePointer || !motionEnabled) return;

    const container = containerRef.current;
    const dotEl = dotPosRef.current;
    const ringEl = ringPosRef.current;
    if (!container || !dotEl || !ringEl) return;

    let rafId: number | null = null;
    let initialized = false;
    let isInsideWindow = false;
    let lastTime = performance.now();

    const target = { x: -100, y: -100 };
    const dot = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };

    const setContainerVisible = (show: boolean) => {
      container.style.opacity = show ? "1" : "0";
    };

    const tick = (now: number) => {
      // Frame-rate independent delta time (capped to avoid jumps after tab switch)
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Exponential smoothing: ZERO CSS transition conflict on transform!
      // Dot tracks pointer tightly (lambda = 45), outer circle glides smoothly (lambda = 16)
      const dotAlpha = 1 - Math.exp(-45 * dt);
      const ringAlpha = 1 - Math.exp(-16 * dt);

      dot.x += (target.x - dot.x) * dotAlpha;
      dot.y += (target.y - dot.y) * dotAlpha;

      ring.x += (target.x - ring.x) * ringAlpha;
      ring.y += (target.y - ring.y) * ringAlpha;

      // Subtle velocity-based organic stretch on the trailing ring
      const vx = target.x - ring.x;
      const vy = target.y - ring.y;
      const speed = Math.min(120, Math.hypot(vx, vy));
      const stretch = 1 + (speed / 120) * 0.14;
      const squeeze = 1 / Math.sqrt(stretch);
      const angle = Math.atan2(vy, vx) * (180 / Math.PI);

      dotEl.style.transform = `translate3d(${dot.x.toFixed(2)}px, ${dot.y.toFixed(2)}px, 0) translate(-50%, -50%)`;

      if (speed > 1.5) {
        ringEl.style.transform = `translate3d(${ring.x.toFixed(2)}px, ${ring.y.toFixed(2)}px, 0) translate(-50%, -50%) rotate(${angle.toFixed(1)}deg) scale(${stretch.toFixed(3)}, ${squeeze.toFixed(3)}) rotate(${(-angle).toFixed(1)}deg)`;
      } else {
        ringEl.style.transform = `translate3d(${ring.x.toFixed(2)}px, ${ring.y.toFixed(2)}px, 0) translate(-50%, -50%)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    const onPointerMove = (e: PointerEvent) => {
      target.x = e.clientX;
      target.y = e.clientY;

      if (!initialized) {
        initialized = true;
        dot.x = e.clientX;
        dot.y = e.clientY;
        ring.x = e.clientX;
        ring.y = e.clientY;
      }

      if (!isInsideWindow) {
        isInsideWindow = true;
        setContainerVisible(true);
      }

      const el = e.target as Element | null;
      const interactive = Boolean(
        el?.closest?.('a, button, [role="button"], summary, input, select, textarea')
      );
      setIsHoveringInteractive((prev) =>
        prev !== interactive ? interactive : prev
      );
    };

    const onMouseLeave = () => {
      isInsideWindow = false;
      setContainerVisible(false);
    };

    const onMouseEnter = () => {
      if (initialized) {
        isInsideWindow = true;
        setContainerVisible(true);
      }
    };

    setContainerVisible(false);
    lastTime = performance.now();
    rafId = window.requestAnimationFrame(tick);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("mouseleave", onMouseLeave);
    document.addEventListener("mouseenter", onMouseEnter);

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("mouseleave", onMouseLeave);
      document.removeEventListener("mouseenter", onMouseEnter);
    };
  }, [finePointer, motionEnabled]);

  if (!finePointer || !motionEnabled) return null;

  const hasLabel = Boolean(cursorLabel);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      style={{ opacity: 0 }}
      className="pointer-events-none fixed inset-0 z-[80] transition-opacity duration-200"
    >
      {/* Position wrapper for green dot — NO CSS transitions on this wrapper! */}
      <div
        ref={dotPosRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`h-2 w-2 rounded-full bg-signal shadow-[0_0_10px_rgba(200,255,46,0.75)] transition-[transform,opacity] duration-200 ease-out ${
            hasLabel
              ? "scale-0 opacity-0"
              : isHoveringInteractive
                ? "scale-125 opacity-100"
                : "scale-100 opacity-100"
          }`}
        />
      </div>

      {/* Position wrapper for trailing ring / pill — NO CSS transitions on this wrapper! */}
      <div
        ref={ringPosRef}
        className="fixed top-0 left-0 will-change-transform"
      >
        <div
          className={`flex items-center justify-center transition-[width,height,padding,background-color,border-color,transform] duration-200 ease-out ${
            hasLabel
              ? "h-8 rounded-full border border-signal bg-signal px-3.5 text-canvas shadow-lg"
              : isHoveringInteractive
                ? "h-12 w-12 rounded-full border border-signal/80 bg-signal/10"
                : "h-9 w-9 rounded-full border border-ink/40 mix-blend-difference"
          }`}
        >
          {hasLabel && (
            <span className="font-mono text-[10px] font-semibold tracking-[0.14em] whitespace-nowrap uppercase">
              {cursorLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
}
