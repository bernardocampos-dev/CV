"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profileData } from "@/data/profile";
import { useMotion } from "@/context/MotionContext";

const DISCIPLINE_TICKER = [
  "FULL STACK ENGINEERING",
  "SERVER-DRIVEN UI",
  "AI AGENTS & MCP INTEGRATION",
  "CYBERSECURITY & MULTI-TENANT RLS",
  "CLOUD & SERVERLESS ARCHITECTURE",
  "TYPESCRIPT · REACT · NESTJS · .NET 10",
];

export function EditorialIntroBand() {
  const containerRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      if (!motionEnabled) {
        gsap.set([".intro-meta", ".intro-line", ".intro-ticker-track"], {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
          xPercent: 0,
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".intro-meta",
          { x: -18, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.7,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 84%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".intro-line",
          { y: 36, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.85,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top 80%",
              once: true,
            },
          }
        );

        // Scroll-linked horizontal kinetic drift on the discipline ticker
        gsap.fromTo(
          ".intro-ticker-track",
          { xPercent: 0 },
          {
            xPercent: -10,
            ease: "none",
            scrollTrigger: {
              trigger: containerRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.4,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: containerRef, dependencies: [motionEnabled] }
  );

  const repeatedTicker = [...DISCIPLINE_TICKER, ...DISCIPLINE_TICKER];

  return (
    <section
      ref={containerRef}
      aria-label="Presentación profesional"
      className="border-b border-hairline bg-canvas"
    >
      {/* Kinetic scroll-linked architectural discipline ribbon */}
      <div className="overflow-hidden border-b border-hairline bg-surface/50 py-3.5">
        <div className="intro-ticker-track flex w-max items-center gap-8 px-6 font-mono text-[11px] tracking-[0.16em] whitespace-nowrap text-ink-muted uppercase will-change-transform">
          {repeatedTicker.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8">
              <span>{item}</span>
              <span aria-hidden="true" className="text-signal">
                ·
              </span>
            </span>
          ))}
        </div>
      </div>

      {/* Editorial Manifesto & Summary */}
      <div className="editorial-container py-20 md:py-28">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <div className="intro-meta lg:col-span-4">
            <span className="editorial-label">PERFIL PROFESIONAL</span>
            <p className="mt-4 font-mono text-xs leading-relaxed text-ink-muted">
              {profileData.fullName}
              <br />
              {profileData.location}
            </p>
          </div>

          <div className="space-y-6 lg:col-span-8">
            <p className="intro-line text-[clamp(1.4rem,2.5vw,2.2rem)] leading-[1.3] font-normal tracking-[-0.02em] text-ink">
              {profileData.summaryParagraphs[0]}
            </p>
            <div className="grid grid-cols-1 gap-6 border-t border-hairline pt-6 sm:grid-cols-2">
              <p className="intro-line text-sm leading-relaxed text-ink-secondary sm:text-base">
                {profileData.summaryParagraphs[1]}{" "}
                {profileData.summaryParagraphs[2]}
              </p>
              <p className="intro-line text-sm leading-relaxed text-ink-secondary sm:text-base">
                {profileData.summaryParagraphs[3]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
