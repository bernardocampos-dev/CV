"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { useMotion } from "@/context/MotionContext";

interface SectionHeaderProps {
  index: string;
  label: string;
  title: React.ReactNode;
  description?: string;
  rightMeta?: React.ReactNode;
  id?: string;
}

export function SectionHeader({
  index,
  label,
  title,
  description,
  rightMeta,
  id,
}: SectionHeaderProps) {
  const headerRef = useRef<HTMLDivElement>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      const targets = [
        ".sh-label",
        ".sh-meta",
        ".sh-title",
        ".sh-desc",
        ".sh-rule",
      ];

      if (!motionEnabled) {
        gsap.set(targets, {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
          scaleX: 1,
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: headerRef.current,
            start: "top 86%",
            once: true,
          },
        });

        tl.fromTo(
          ".sh-label",
          { x: -18, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.65,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          }
        )
          .fromTo(
            ".sh-title",
            {
              y: 54,
              autoAlpha: 0,
              clipPath: "inset(0% 0% 100% 0%)",
            },
            {
              y: 0,
              autoAlpha: 1,
              clipPath: "inset(0% 0% -15% 0%)",
              duration: 0.95,
              ease: "power4.out",
              clearProps: "clipPath,transform,opacity,visibility",
            },
            "-=0.45"
          )
          .fromTo(
            ".sh-rule",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.05,
              ease: "expo.out",
              clearProps: "transform",
            },
            "-=0.75"
          );

        if (headerRef.current?.querySelector(".sh-meta")) {
          tl.fromTo(
            ".sh-meta",
            { y: 12, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            0.1
          );
        }

        if (headerRef.current?.querySelector(".sh-desc")) {
          tl.fromTo(
            ".sh-desc",
            { y: 26, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            0.22
          );
        }
      });

      return () => mm.revert();
    },
    { scope: headerRef, dependencies: [motionEnabled] }
  );

  return (
    <div ref={headerRef} className="relative mb-14 pb-8 md:mb-20 md:pb-10">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-4">
        <span className="sh-label editorial-label">
          <span>{index}</span>
          <span aria-hidden="true">/</span>
          <span>{label}</span>
        </span>
        {rightMeta && (
          <div className="sh-meta font-mono text-xs tracking-widest text-ink-muted uppercase">
            {rightMeta}
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end">
        <h2
          id={id}
          className="sh-title text-[clamp(2.35rem,5.4vw,5.25rem)] leading-[0.92] font-medium tracking-[-0.035em] text-ink lg:col-span-7"
        >
          {title}
        </h2>
        {description && (
          <p className="sh-desc max-w-[54ch] text-base leading-relaxed text-ink-secondary lg:col-span-5 lg:justify-self-end">
            {description}
          </p>
        )}
      </div>

      {/* Animated architectural bottom rule */}
      <div
        aria-hidden="true"
        className="sh-rule absolute right-0 bottom-0 left-0 h-px origin-left bg-hairline"
      />
    </div>
  );
}
