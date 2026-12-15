"use client";

import React, { useEffect, useRef } from "react";
import { useMotion } from "@/context/MotionContext";

interface SignalFieldCanvasProps {
  variant?: "hero" | "footer";
  onFirstInteract?: () => void;
}

interface SignalNode {
  x: number;
  y: number;
  vx: number;
  vy: number;
  baseSpeed: number;
  phase: number;
  radius: number;
  energy: number;
}

interface PulseWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
}

export function SignalFieldCanvas({
  variant = "hero",
  onFirstInteract,
}: SignalFieldCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { motionEnabled } = useMotion();
  const interactedRef = useRef(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let inViewport = true;
    let time = 0;

    const pointer = {
      x: -9999,
      y: -9999,
      vx: 0,
      vy: 0,
      active: false,
    };

    const nodes: SignalNode[] = [];
    const pulses: PulseWave[] = [];

    const initNodes = () => {
      nodes.length = 0;
      const isCompact = width < 768;
      const densityDivisor = variant === "footer" ? 18500 : 14000;
      const targetCount = Math.min(
        isCompact ? 42 : 88,
        Math.max(26, Math.floor((width * height) / densityDivisor))
      );

      for (let i = 0; i < targetCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.45,
          vy: (Math.random() - 0.5) * 0.45,
          baseSpeed: 0.22 + Math.random() * 0.35,
          phase: Math.random() * Math.PI * 2,
          radius: 1.15 + Math.random() * 1.4,
          energy: i % 6 === 0 ? 0.65 : 0.15,
        });
      }
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      width = Math.max(1, rect.width);
      height = Math.max(1, rect.height);
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      initNodes();
      if (!motionEnabled) {
        renderFrame(false);
      }
    };

    const spawnPulse = (x: number, y: number) => {
      pulses.push({
        x,
        y,
        radius: 6,
        maxRadius: Math.min(width, height) * 0.44,
        alpha: 0.85,
      });
      if (pulses.length > 4) pulses.shift();

      for (const node of nodes) {
        const dx = node.x - x;
        const dy = node.y - y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < 260) {
          const force = (1 - dist / 260) * 2.6;
          node.vx += (dx / dist) * force;
          node.vy += (dy / dist) * force;
          node.energy = 1;
        }
      }
    };

    const renderFrame = (advancePhysics: boolean) => {
      ctx.clearRect(0, 0, width, height);

      // Subtle architectural coordinate crosshairs
      ctx.strokeStyle = "rgba(243, 241, 234, 0.045)";
      ctx.lineWidth = 1;
      const gridStep = width < 768 ? 110 : 160;
      for (let gx = gridStep; gx < width; gx += gridStep) {
        for (let gy = gridStep; gy < height; gy += gridStep) {
          ctx.beginPath();
          ctx.moveTo(gx - 3, gy);
          ctx.lineTo(gx + 3, gy);
          ctx.moveTo(gx, gy - 3);
          ctx.lineTo(gx, gy + 3);
          ctx.stroke();
        }
      }

      if (advancePhysics) {
        time += 0.008;
        pointer.vx *= 0.9;
        pointer.vy *= 0.9;

        for (const node of nodes) {
          // Curl-inspired flow field drift
          const angle =
            Math.sin(node.x * 0.0028 + time + node.phase) +
            Math.cos(node.y * 0.0028 - time * 0.8);
          node.vx += Math.cos(angle) * 0.014 * node.baseSpeed;
          node.vy += Math.sin(angle) * 0.014 * node.baseSpeed;

          // Cursor electromagnetic swirl & energy excitation
          if (pointer.active) {
            const dx = node.x - pointer.x;
            const dy = node.y - pointer.y;
            const distSq = dx * dx + dy * dy;
            const influenceRadius = 215;
            if (distSq < influenceRadius * influenceRadius && distSq > 1) {
              const dist = Math.sqrt(distSq);
              const factor = 1 - dist / influenceRadius;
              // Tangential swirl + pointer velocity injection
              node.vx += (-dy / dist) * factor * 0.19 + pointer.vx * factor * 0.035;
              node.vy += (dx / dist) * factor * 0.19 + pointer.vy * factor * 0.035;
              node.energy = Math.min(1, node.energy + factor * 0.16);
            }
          }

          node.vx *= 0.965;
          node.vy *= 0.965;
          node.x += node.vx;
          node.y += node.vy;
          node.energy = Math.max(0.12, node.energy * 0.986);

          // Seamless toroidal wrap
          if (node.x < -20) node.x = width + 20;
          if (node.x > width + 20) node.x = -20;
          if (node.y < -20) node.y = height + 20;
          if (node.y > height + 20) node.y = -20;
        }
      }

      // Draw proximity topology filaments & active signal packets
      const linkDist = width < 768 ? 115 : 152;
      const linkDistSq = linkDist * linkDist;

      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const dSq = dx * dx + dy * dy;

          if (dSq < linkDistSq) {
            const ratio = 1 - Math.sqrt(dSq) / linkDist;
            const pairEnergy = Math.max(a.energy, b.energy);
            const isEnergized = pairEnergy > 0.42;

            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.lineWidth = isEnergized ? 1.05 : 0.7;
            ctx.strokeStyle = isEnergized
              ? `rgba(200, 255, 46, ${(ratio * pairEnergy * 0.48).toFixed(3)})`
              : `rgba(243, 241, 234, ${(ratio * 0.13).toFixed(3)})`;
            ctx.stroke();

            // Data packet traveling along energized edges
            if (isEnergized && (i + j) % 5 === 0) {
              const t = (time * 1.4 + i * 0.17) % 1;
              const px = a.x + dx * t;
              const py = a.y + dy * t;
              ctx.fillStyle = `rgba(200, 255, 46, ${(ratio * 0.85).toFixed(3)})`;
              ctx.beginPath();
              ctx.arc(px, py, 1.4, 0, Math.PI * 2);
              ctx.fill();
            }
          }
        }
      }

      // Draw nodes
      for (const node of nodes) {
        const energized = node.energy > 0.38;
        ctx.beginPath();
        ctx.arc(
          node.x,
          node.y,
          node.radius + (energized ? node.energy * 1.1 : 0),
          0,
          Math.PI * 2
        );
        ctx.fillStyle = energized
          ? `rgba(200, 255, 46, ${(0.35 + node.energy * 0.65).toFixed(3)})`
          : "rgba(243, 241, 234, 0.34)";
        ctx.fill();
      }

      // Draw expanding system ping shockwaves
      for (let p = pulses.length - 1; p >= 0; p--) {
        const wave = pulses[p];
        if (advancePhysics) {
          wave.radius += 4.4;
          wave.alpha = Math.max(0, 1 - wave.radius / wave.maxRadius);
        }

        ctx.beginPath();
        ctx.arc(wave.x, wave.y, wave.radius, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(200, 255, 46, ${(wave.alpha * 0.55).toFixed(3)})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();

        if (wave.radius >= wave.maxRadius) {
          pulses.splice(p, 1);
        }
      }

      // Subtle pointer telemetry ring
      if (pointer.active && advancePhysics) {
        ctx.beginPath();
        ctx.arc(pointer.x, pointer.y, 26, 0, Math.PI * 2);
        ctx.strokeStyle = "rgba(200, 255, 46, 0.18)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const loop = () => {
      if (!motionEnabled || !inViewport || document.hidden) {
        rafId = null;
        return;
      }
      renderFrame(true);
      rafId = window.requestAnimationFrame(loop);
    };

    const startLoop = () => {
      if (rafId === null && motionEnabled && inViewport && !document.hidden) {
        rafId = window.requestAnimationFrame(loop);
      }
    };

    const markInteracted = () => {
      if (!interactedRef.current) {
        interactedRef.current = true;
        onFirstInteract?.();
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx < 0 || ny < 0 || nx > rect.width || ny > rect.height) {
        pointer.active = false;
        return;
      }
      if (pointer.active) {
        pointer.vx = nx - pointer.x;
        pointer.vy = ny - pointer.y;
      }
      pointer.x = nx;
      pointer.y = ny;
      pointer.active = true;
      markInteracted();
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!motionEnabled) return;
      const rect = canvas.getBoundingClientRect();
      const nx = e.clientX - rect.left;
      const ny = e.clientY - rect.top;
      if (nx >= 0 && ny >= 0 && nx <= rect.width && ny <= rect.height) {
        spawnPulse(nx, ny);
        markInteracted();
      }
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inViewport = entry.isIntersecting;
        if (inViewport) {
          startLoop();
        } else if (rafId !== null) {
          window.cancelAnimationFrame(rafId);
          rafId = null;
        }
      },
      { threshold: 0.05 }
    );

    const onVisibility = () => {
      if (document.hidden && rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      } else {
        startLoop();
      }
    };

    resize();
    observer.observe(canvas);
    window.addEventListener("resize", resize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerdown", onPointerDown, { passive: true });
    document.addEventListener("visibilitychange", onVisibility);

    if (motionEnabled) {
      startLoop();
    } else {
      renderFrame(false);
    }

    return () => {
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      observer.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, [motionEnabled, variant, onFirstInteract]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
