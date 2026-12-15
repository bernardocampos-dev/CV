"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { educationData, experienceData } from "@/data/experience";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { Certifications } from "@/components/sections/Certifications";
import { useMotion } from "@/context/MotionContext";

export function ExperienceTimeline() {
  const sectionRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      const targets = [
        ".tl-rule",
        ".tl-left",
        ".tl-right",
        ".edu-card",
        ".cert-card",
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
        // Per-row experience reveals
        const entries = gsap.utils.toArray<HTMLElement>(".timeline-entry");
        entries.forEach((entry) => {
          const rule = entry.querySelector(".tl-rule");
          const left = entry.querySelector(".tl-left");
          const right = entry.querySelector(".tl-right");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: entry,
              start: "top 86%",
              once: true,
            },
          });

          if (rule) {
            tl.fromTo(
              rule,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.85,
                ease: "expo.out",
                clearProps: "transform",
              }
            );
          }

          if (left) {
            tl.fromTo(
              left,
              { x: -18, autoAlpha: 0 },
              {
                x: 0,
                autoAlpha: 1,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.6"
            );
          }

          if (right) {
            tl.fromTo(
              right,
              { y: 22, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.5"
            );
          }
        });

        // Education cards
        gsap.fromTo(
          ".edu-card",
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.14,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".edu-grid",
              start: "top 86%",
              once: true,
            },
          }
        );

        // Cisco certification cards
        gsap.fromTo(
          ".cert-card",
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".cert-grid",
              start: "top 86%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  return (
    <section
      id="experience"
      ref={sectionRef}
      aria-labelledby="experience-heading"
      className="border-b border-hairline bg-canvas py-[var(--section-py)]"
    >
      <div className="editorial-container">
        <SectionHeader
          id="experience-heading"
          index="04"
          label="EXPERIENCE & EDUCATION"
          title={
            <>
              TRAYECTORIA
              <br />
              PROFESIONAL<span className="text-signal">.</span>
            </>
          }
          description="Recorrido profesional combinando desarrollo web, soporte de infraestructura, administración de redes y seguridad informática."
        />

        {/* Work Experience Ledger */}
        <ol role="list">
          {experienceData.map((item, idx) => (
            <li
              key={item.id}
              className="timeline-entry relative grid grid-cols-1 gap-6 py-10 lg:grid-cols-12"
            >
              <div
                aria-hidden="true"
                className="tl-rule absolute top-0 right-0 left-0 h-px origin-left bg-hairline"
              />

              <div className="tl-left flex flex-col justify-between gap-2 lg:col-span-4">
                <div className="flex items-center gap-3">
                  <span className="font-mono text-xs text-signal tabular-nums">
                    0{idx + 1}
                  </span>
                  <span
                    className={`font-mono text-xs tracking-[0.14em] uppercase tabular-nums ${
                      item.isPendingPeriod
                        ? "border border-dashed border-ink-muted/50 px-2 py-0.5 text-ink-muted"
                        : "text-ink-secondary"
                    }`}
                  >
                    {item.isPendingPeriod
                      ? `[Placeholder: ${item.period}]`
                      : item.period}
                  </span>
                </div>
                <h3 className="text-lg font-medium tracking-wide text-ink uppercase">
                  {item.company}
                </h3>
              </div>

              <div className="tl-right space-y-3 lg:col-span-8">
                <p className="text-lg font-medium text-ink sm:text-xl">
                  {item.role}
                </p>
                <p className="max-w-[60ch] text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {item.description}
                </p>
                <ul role="list" className="flex flex-wrap gap-2 pt-1">
                  {item.tags.map((tag) => (
                    <li
                      key={tag}
                      className="border border-hairline px-2.5 py-0.5 font-mono text-[11px] text-ink-muted"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>

        {/* Academic Education Subsection */}
        <div className="mt-20 border-t border-hairline pt-14">
          <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
            <span className="editorial-label">FORMACIÓN ACADÉMICA</span>
            <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
              UNIVERSIDAD TECNOLÓGICA DE JALISCO
            </span>
          </div>

          <div className="edu-grid grid grid-cols-1 gap-6 md:grid-cols-2">
            {educationData.map((edu) => (
              <article
                key={edu.id}
                className="edu-card flex flex-col justify-between border border-hairline bg-surface/50 p-6 sm:p-8"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-xs tracking-[0.14em] text-signal tabular-nums">
                      {edu.period}
                    </span>
                    {edu.status && (
                      <span className="border border-signal/40 bg-signal-dim px-2.5 py-0.5 font-mono text-[10px] tracking-widest text-signal uppercase">
                        Estatus: {edu.status}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-medium tracking-tight text-ink">
                    {edu.degree}
                  </h3>
                </div>
                <p className="mt-6 border-t border-hairline pt-4 font-mono text-xs tracking-wider text-ink-secondary uppercase">
                  {edu.institution}
                </p>
              </article>
            ))}
          </div>
        </div>

        {/* Cisco Networking Academy Certifications */}
        <Certifications />
      </div>
    </section>
  );
}
