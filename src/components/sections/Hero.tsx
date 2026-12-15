"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { profileData } from "@/data/profile";
import { SignalFieldCanvas } from "@/components/canvas/SignalFieldCanvas";
import { useMotion } from "@/context/MotionContext";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasPlayedEntranceRef = useRef(false);
  const [hintDismissed, setHintDismissed] = useState(false);
  const { motionEnabled, setCursorLabel } = useMotion();

  useGSAP(
    () => {
      const allTargets = [
        ".hero-meta-top",
        ".hero-word-line",
        ".hero-sub-item",
        ".hero-drift-left",
        ".hero-drift-right",
      ];

      if (!motionEnabled) {
        gsap.set(allTargets, {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
          xPercent: 0,
          yPercent: 0,
        });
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
          if (!motionOk) return;

          if (!hasPlayedEntranceRef.current) {
            hasPlayedEntranceRef.current = true;

            const tl = gsap.timeline({
              defaults: { ease: "power3.out" },
            });

            tl.fromTo(
              ".hero-meta-top",
              { y: 14, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                clearProps: "transform,opacity,visibility",
              }
            )
              .fromTo(
                ".hero-word-line",
                { yPercent: 108 },
                {
                  yPercent: 0,
                  duration: 0.95,
                  stagger: 0.11,
                  clearProps: "transform",
                },
                "-=0.35"
              )
              .fromTo(
                ".hero-sub-item",
                { y: 18, autoAlpha: 0 },
                {
                  y: 0,
                  autoAlpha: 1,
                  duration: 0.7,
                  stagger: 0.08,
                  clearProps: "transform,opacity,visibility",
                },
                "-=0.45"
              );
          } else {
            gsap.set([".hero-meta-top", ".hero-word-line", ".hero-sub-item"], {
              clearProps: "all",
              autoAlpha: 1,
              y: 0,
              yPercent: 0,
            });
          }

          // Kinetic split drift linked to scroll as user leaves Hero
          if (isDesktop && sectionRef.current) {
            gsap.fromTo(
              ".hero-drift-left",
              { xPercent: 0 },
              {
                xPercent: -4,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.5,
                },
              }
            );

            gsap.fromTo(
              ".hero-drift-right",
              { xPercent: 0 },
              {
                xPercent: 4,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top top",
                  end: "bottom top",
                  scrub: 0.5,
                },
              }
            );
          }
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  return (
    <section
      id="top"
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-5rem)] flex-col justify-between overflow-hidden border-b border-hairline bg-canvas py-8 sm:py-12"
    >
      {/* Interactive Signal & Node Topology Canvas */}
      <SignalFieldCanvas
        variant="hero"
        onFirstInteract={() => setHintDismissed(true)}
      />

      {/* Editorial vignette preserving crisp contrast over kinetic nodes */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,12,0.25)_0%,rgba(10,10,12,0.82)_80%)]"
      />

      {/* Upper technical strip */}
      <div className="editorial-container hero-meta-top relative z-10 flex flex-wrap items-center justify-between gap-4">
        <span className="editorial-label">
          <span>SYS.01</span>
          <span aria-hidden="true">//</span>
          <span>PORTAFOLIO &amp; ARQUITECTURA DE SOFTWARE</span>
        </span>

        <div className="inline-flex items-center gap-2.5 border border-hairline bg-surface/85 px-3.5 py-1.5 backdrop-blur-sm">
          <span aria-hidden="true" className="live-dot h-2 w-2 rounded-full" />
          <span className="font-mono text-[11px] tracking-[0.12em] text-ink uppercase">
            {profileData.availability}
          </span>
        </div>
      </div>

      {/* Monumental Editorial Display Typography */}
      <div className="editorial-container relative z-10 my-auto py-10 md:py-14">
        <h1
          id="page-primary-heading"
          tabIndex={-1}
          className="select-none font-sans text-[clamp(3.35rem,11.2vw,11.25rem)] leading-[0.86] font-medium tracking-[-0.04em] text-ink uppercase outline-none"
        >
          <span className="hero-drift-left block will-change-transform">
            <span className="block overflow-hidden">
              <span className="hero-word-line block">
                {profileData.heroFirstName}
              </span>
            </span>
          </span>
          <span className="hero-drift-right mt-1 block will-change-transform sm:pl-[10vw] md:pl-[16vw]">
            <span className="block overflow-hidden">
              <span className="hero-word-line block">
                CAMPOS<span className="text-signal">.</span>
              </span>
            </span>
          </span>
        </h1>

        {/* Asymmetric editorial grid below display name */}
        <div className="mt-10 grid grid-cols-1 gap-8 border-t border-hairline pt-8 md:mt-14 md:grid-cols-12 md:items-end">
          {/* Technical Role Stack */}
          <div className="hero-sub-item space-y-1.5 md:col-span-5">
            {profileData.heroRoles.map((role, idx) => (
              <p
                key={role}
                className={`font-mono text-xs tracking-[0.16em] uppercase sm:text-sm ${
                  idx === 0 ? "font-medium text-ink" : "text-signal"
                }`}
              >
                {role}
              </p>
            ))}
          </div>

          {/* Core Statement & CTAs */}
          <div className="hero-sub-item flex flex-col justify-between gap-7 sm:flex-row sm:items-end md:col-span-7">
            <div className="space-y-1">
              <p className="text-xl leading-snug font-normal tracking-tight text-ink sm:text-2xl">
                {profileData.heroManifesto[0]}
              </p>
              <p className="text-xl leading-snug font-normal tracking-tight text-ink-secondary sm:text-2xl">
                {profileData.heroManifesto[1]}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href="#work"
                onMouseEnter={() => setCursorLabel("VER OBRA")}
                onMouseLeave={() => setCursorLabel(null)}
                className="signal-pill inline-flex min-h-11 items-center gap-2.5 border border-ink/40 bg-surface/80 px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase"
              >
                <span>Proyectos</span>
                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
              </a>

              <a
                href="#contact"
                onMouseEnter={() => setCursorLabel("HABLEMOS")}
                onMouseLeave={() => setCursorLabel(null)}
                className="inline-flex min-h-11 items-center gap-1.5 border border-hairline px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:border-signal hover:text-signal"
              >
                <span>Contacto</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom editorial baseline */}
      <div className="editorial-container hero-sub-item relative z-10 flex flex-wrap items-center justify-between gap-4 pt-2 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
        <div>
          <span className="text-ink-secondary">{profileData.shortLocation}</span>
          <span className="mx-2.5 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <span className="hidden tabular-nums sm:inline">
            {profileData.coordinates}
          </span>
        </div>

        <p
          aria-hidden="true"
          className={`hidden text-[11px] tracking-[0.1em] text-ink-muted transition-opacity duration-700 md:block ${
            hintDismissed ? "opacity-30" : "opacity-85"
          }`}
        >
          Mueve el cursor o haz clic para perturbar la red de nodos
        </p>

        <a
          href="#work"
          className="group inline-flex items-center gap-2 text-ink-secondary transition-colors hover:text-signal"
        >
          <span>Scroll</span>
          <ArrowDown
            className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-1"
            aria-hidden="true"
          />
        </a>
      </div>
    </section>
  );
}
