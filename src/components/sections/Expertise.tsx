"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { expertiseData } from "@/data/expertise";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMotion } from "@/context/MotionContext";

export function Expertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      const targets = [
        ".exp-rule",
        ".exp-head",
        ".exp-body",
        ".exp-subgroup",
        ".exp-chip",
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
        const rows = gsap.utils.toArray<HTMLElement>(".expertise-row");

        rows.forEach((row) => {
          const rule = row.querySelector(".exp-rule");
          const head = row.querySelector(".exp-head");
          const body = row.querySelectorAll(".exp-body");
          const subgroups = row.querySelectorAll(".exp-subgroup");
          const chips = row.querySelectorAll(".exp-chip");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: row,
              start: "top 85%",
              once: true,
            },
          });

          if (rule) {
            tl.fromTo(
              rule,
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.9,
                ease: "expo.out",
                clearProps: "transform",
              }
            );
          }

          if (head) {
            tl.fromTo(
              head,
              { x: -22, autoAlpha: 0 },
              {
                x: 0,
                autoAlpha: 1,
                duration: 0.7,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.65"
            );
          }

          if (body.length > 0) {
            tl.fromTo(
              body,
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.5"
            );
          }

          if (subgroups.length > 0) {
            tl.fromTo(
              subgroups,
              { y: 26, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.65,
                stagger: 0.1,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.4"
            );
          }

          if (chips.length > 0) {
            tl.fromTo(
              chips,
              { y: 14, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.4,
                stagger: 0.028,
                ease: "power2.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.35"
            );
          }
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  return (
    <section
      id="expertise"
      ref={sectionRef}
      aria-labelledby="expertise-heading"
      className="border-b border-hairline bg-canvas py-[var(--section-py)]"
    >
      <div className="editorial-container">
        <SectionHeader
          id="expertise-heading"
          index="03"
          label="EXPERTISE"
          title={
            <>
              ÁREAS DE
              <br />
              ESPECIALIZACIÓN<span className="text-signal">.</span>
            </>
          }
          description="Cuatro disciplinas que convergen en mi práctica diaria: construcción de producto Full Stack, integración de agentes con herramientas reales, desarrollo seguro y despliegue cloud."
          rightMeta="04 PILARES TÉCNICOS"
        />

        <div>
          {expertiseData.map((area) => (
            <article
              key={area.id}
              className="expertise-row relative grid grid-cols-1 gap-8 py-12 lg:grid-cols-12"
            >
              <div
                aria-hidden="true"
                className="exp-rule absolute top-0 right-0 left-0 h-px origin-left bg-hairline"
              />

              {/* Left Index & Title */}
              <div className="exp-head lg:col-span-4">
                <span className="font-mono text-xs tracking-[0.16em] text-signal tabular-nums">
                  {area.index} — ESPECIALIDAD
                </span>
                <h3 className="mt-2 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                  {area.title}
                </h3>
                <p className="mt-2 text-sm text-ink-muted">{area.subtitle}</p>
              </div>

              {/* Right Description, Subgroups (for AI distinction) & Technologies */}
              <div className="space-y-6 lg:col-span-8">
                <p className="exp-body max-w-[62ch] text-base leading-relaxed text-ink-secondary sm:text-lg">
                  {area.description}
                </p>

                {area.editorialNote && (
                  <p className="exp-body border-l-2 border-signal bg-surface/70 px-4 py-3 text-xs leading-relaxed text-ink-secondary">
                    {area.editorialNote}
                  </p>
                )}

                {area.subgroups && (
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    {area.subgroups.map((subgroup, sIdx) => (
                      <div
                        key={subgroup.heading}
                        className={`exp-subgroup border p-5 ${
                          sIdx === 0
                            ? "border-signal/35 bg-signal-dim/30"
                            : "border-hairline bg-surface/60"
                        }`}
                      >
                        <div className="mb-3 flex items-center justify-between gap-2">
                          <h4 className="text-sm font-medium text-ink">
                            {subgroup.heading}
                          </h4>
                          <span
                            className={`px-2 py-0.5 font-mono text-[10px] tracking-widest uppercase ${
                              sIdx === 0
                                ? "bg-signal text-canvas font-semibold"
                                : "border border-hairline text-ink-muted"
                            }`}
                          >
                            {subgroup.badge}
                          </span>
                        </div>
                        <ul role="list" className="space-y-2">
                          {subgroup.items.map((item) => (
                            <li
                              key={item}
                              className="flex items-start gap-2 text-xs leading-relaxed text-ink-secondary"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-signal"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                )}

                <div>
                  <span className="exp-body mb-3 block font-mono text-[10px] tracking-[0.16em] text-ink-muted uppercase">
                    Tecnologías y Prácticas
                  </span>
                  <ul role="list" className="flex flex-wrap gap-2">
                    {area.technologies.map((tech) => (
                      <li
                        key={tech}
                        className="exp-chip border border-hairline bg-surface px-3 py-1.5 font-mono text-xs text-ink/90 transition-colors hover:border-signal/60"
                      >
                        {tech}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
