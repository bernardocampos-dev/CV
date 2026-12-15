"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import type { ProjectVisualShot } from "@/types/portfolio";
import { useMotion } from "@/context/MotionContext";

interface DeviceStageProps {
  shot: ProjectVisualShot;
  priority?: boolean;
  className?: string;
}

export function DeviceStage({
  shot,
  priority = false,
  className = "",
}: DeviceStageProps) {
  const isMobile = shot.device === "mobile";
  const figureRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set(
          [figureRef.current, ".ds-parallax-inner", ".ds-module-chip"],
          {
            clearProps: "all",
            autoAlpha: 1,
            y: 0,
            yPercent: 0,
            scale: 1,
          }
        );
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 768px)",
          motionOk: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { isDesktop, motionOk } = ctx.conditions as {
            isDesktop: boolean;
            motionOk: boolean;
          };
          if (!motionOk || !figureRef.current) return;

          // Curtain unmask + elevation entrance on scroll
          gsap.fromTo(
            figureRef.current,
            {
              y: 44,
              autoAlpha: 0,
              clipPath: "inset(10% 0% 0% 0%)",
            },
            {
              y: 0,
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.0,
              ease: "power3.out",
              clearProps: "clipPath,transform,opacity,visibility",
              scrollTrigger: {
                trigger: figureRef.current,
                start: "top 88%",
                once: true,
              },
            }
          );

          // Inner image zoom-settle + continuous scroll-scrubbed depth parallax
          const parallaxInner =
            figureRef.current.querySelector(".ds-parallax-inner");
          if (parallaxInner) {
            gsap.fromTo(
              parallaxInner,
              { scale: 1.13 },
              {
                scale: isDesktop ? 1.06 : 1.01,
                duration: 1.35,
                ease: "power3.out",
                scrollTrigger: {
                  trigger: figureRef.current,
                  start: "top 88%",
                  once: true,
                },
              }
            );

            if (isDesktop) {
              gsap.fromTo(
                parallaxInner,
                { yPercent: -4.5 },
                {
                  yPercent: 4.5,
                  ease: "none",
                  scrollTrigger: {
                    trigger: figureRef.current,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.5,
                  },
                }
              );
            }
          }

          // Stagger blueprint module chips if rendering architectural blueprint
          const chips = figureRef.current.querySelectorAll(".ds-module-chip");
          if (chips.length > 0) {
            gsap.fromTo(
              chips,
              { y: 16, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                stagger: 0.07,
                delay: 0.2,
                ease: "power2.out",
                clearProps: "transform,opacity,visibility",
                scrollTrigger: {
                  trigger: figureRef.current,
                  start: "top 86%",
                  once: true,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: figureRef, dependencies: [motionEnabled] }
  );

  if (shot.src) {
    return (
      <figure
        ref={figureRef}
        className={`group relative overflow-hidden border border-hairline bg-surface ${
          isMobile ? "mx-auto max-w-[290px]" : "w-full"
        } ${className}`}
      >
        {/* Minimal architectural device top chrome */}
        <div className="flex items-center justify-between gap-2 border-b border-hairline bg-canvas/85 px-3 py-2.5 sm:px-3.5">
          {isMobile ? (
            <>
              <span
                aria-hidden="true"
                className="h-1.5 w-7 rounded-full bg-ink-muted/35"
              />
              <span className="font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                MOBILE VIEW
              </span>
              <span className="shrink-0 font-mono text-[10px] text-signal uppercase">
                REAL
              </span>
            </>
          ) : (
            <>
              <div
                className="flex shrink-0 items-center gap-1.5"
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-ink-muted/40" />
                <span className="h-2 w-2 rounded-full bg-ink-muted/25" />
                <span className="h-2 w-2 rounded-full bg-signal/80" />
              </div>
              <span className="min-w-0 truncate font-mono text-[10px] tracking-[0.12em] text-ink-muted uppercase">
                {shot.blueprintSpec.headerLabel}
              </span>
              <span className="shrink-0 font-mono text-[10px] text-signal uppercase">
                REAL
              </span>
            </>
          )}
        </div>

        <div
          className={`relative w-full overflow-hidden bg-surface-elevated ${
            isMobile ? "aspect-[9/19.4]" : "aspect-[16/10]"
          }`}
        >
          <div className="ds-parallax-inner relative h-full w-full will-change-transform">
            <Image
              src={shot.src}
              alt={shot.title}
              fill
              sizes={
                isMobile
                  ? "(max-width: 768px) 75vw, 300px"
                  : "(max-width: 1024px) 96vw, 820px"
              }
              priority={priority}
              {...(priority ? { fetchPriority: "high" } : { loading: "lazy" })}
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />
          </div>
        </div>

        <figcaption className="flex items-center justify-between gap-3 border-t border-hairline bg-canvas/70 px-4 py-2.5">
          <span className="text-xs text-ink-secondary">{shot.title}</span>
          <span className="hidden font-mono text-[10px] tracking-wider text-ink-muted uppercase sm:inline">
            {shot.blueprintSpec.telemetry}
          </span>
        </figcaption>
      </figure>
    );
  }

  // Honest architectural system blueprint when real screenshot file has not been dropped yet
  return (
    <figure
      ref={figureRef}
      className={`relative flex flex-col justify-between overflow-hidden border border-hairline bg-surface editorial-grain ${
        isMobile ? "mx-auto max-w-[300px] min-h-[420px]" : "w-full min-h-[340px]"
      } ${className}`}
    >
      <div className="flex items-center justify-between border-b border-hairline bg-canvas/90 px-4 py-2.5">
        <span className="truncate font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
          {shot.blueprintSpec.headerLabel}
        </span>
        <span className="shrink-0 border border-signal/35 bg-signal-dim px-2 py-0.5 font-mono text-[10px] tracking-widest text-signal uppercase">
          Slot Captura Real
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-6 p-5 sm:p-7">
        <div className="space-y-2">
          <p className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
            Esquema verificado de arquitectura · Sin pantallas inventadas
          </p>
          <h4 className="text-lg font-medium tracking-tight text-ink">
            {shot.title}
          </h4>
          <p className="max-w-[52ch] text-xs leading-relaxed text-ink-secondary">
            {shot.caption}
          </p>
        </div>

        <ul role="list" className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {shot.blueprintSpec.modules.map((mod, idx) => (
            <li
              key={mod}
              className="ds-module-chip flex items-start gap-2.5 border border-hairline bg-canvas/75 px-3 py-2.5"
            >
              <span className="font-mono text-[10px] text-signal tabular-nums">
                0{idx + 1}
              </span>
              <span className="text-xs leading-snug text-ink/90">{mod}</span>
            </li>
          ))}
        </ul>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-hairline pt-3 font-mono text-[10px] tracking-wider text-ink-muted">
          <span>{shot.blueprintSpec.telemetry}</span>
          <span className="truncate text-ink-muted/80">
            Ruta preparada: public{shot.expectedPath}
          </span>
        </div>
      </div>
    </figure>
  );
}
