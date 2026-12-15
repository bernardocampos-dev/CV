"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { DeviceStage } from "@/components/ui/DeviceStage";
import { useMotion } from "@/context/MotionContext";

interface ProjectCardProps {
  project: ProjectItem;
  totalCount: number;
  isFirst?: boolean;
}

export function ProjectCard({
  project,
  totalCount,
  isFirst = false,
}: ProjectCardProps) {
  const articleRef = useRef<HTMLElement>(null);
  const { motionEnabled, setCursorLabel } = useMotion();

  const primaryDesktopShot =
    project.visuals.find((v) => v.device === "desktop") ?? project.visuals[0];
  const secondaryShot = project.visuals.find(
    (v) => v.id !== primaryDesktopShot?.id
  );

  useGSAP(
    () => {
      const targets = [
        ".proj-rule",
        ".proj-rail",
        ".proj-title",
        ".proj-copy",
        ".proj-tag",
        ".proj-metric",
        ".proj-cta",
        ".proj-secondary-float",
      ];

      if (!motionEnabled) {
        gsap.set(targets, {
          clearProps: "all",
          autoAlpha: 1,
          y: 0,
          scaleX: 1,
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          motionOk: "(prefers-reduced-motion: no-preference)",
        },
        (context) => {
          const { isDesktop, motionOk } = context.conditions as {
            isDesktop: boolean;
            motionOk: boolean;
          };
          if (!motionOk || !articleRef.current) return;

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: articleRef.current,
              start: "top 85%",
              once: true,
            },
          });

          if (!isFirst) {
            tl.fromTo(
              ".proj-rule",
              { scaleX: 0 },
              {
                scaleX: 1,
                duration: 0.95,
                ease: "expo.out",
                clearProps: "transform",
              }
            );
          }

          tl.fromTo(
            ".proj-rail",
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.6,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            isFirst ? 0 : "-=0.7"
          )
            .fromTo(
              ".proj-title",
              {
                y: 48,
                autoAlpha: 0,
                clipPath: "inset(0% 0% 100% 0%)",
              },
              {
                y: 0,
                autoAlpha: 1,
                clipPath: "inset(0% 0% -15% 0%)",
                duration: 0.9,
                ease: "power4.out",
                clearProps: "clipPath,transform,opacity,visibility",
              },
              "-=0.4"
            )
            .fromTo(
              ".proj-copy",
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.7,
                stagger: 0.08,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.55"
            )
            .fromTo(
              ".proj-tag",
              { y: 14, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.45,
                stagger: 0.04,
                ease: "power2.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.45"
            )
            .fromTo(
              ".proj-metric",
              { y: 20, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                stagger: 0.07,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.35"
            )
            .fromTo(
              ".proj-cta",
              { y: 18, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.55,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.3"
            );

          if (
            isDesktop &&
            articleRef.current.querySelector(".proj-secondary-float")
          ) {
            gsap.fromTo(
              ".proj-secondary-float",
              { y: 40 },
              {
                y: -36,
                ease: "none",
                scrollTrigger: {
                  trigger: articleRef.current,
                  start: "top bottom",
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
    { scope: articleRef, dependencies: [motionEnabled, isFirst] }
  );

  return (
    <article
      ref={articleRef}
      className="relative py-16 first:pt-4 md:py-24"
    >
      {!isFirst && (
        <div
          aria-hidden="true"
          className="proj-rule absolute top-0 right-0 left-0 h-px origin-left bg-hairline"
        />
      )}

      {/* Top Project Index & Status Rail */}
      <div className="proj-rail mb-8 flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.14em] uppercase">
          <span className="text-signal tabular-nums">
            [{project.index} / 0{totalCount}]
          </span>
          <span className="text-ink-muted">{project.category}</span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="font-mono text-xs tracking-wider text-ink-secondary">
            {project.role}
          </span>
          <span className="inline-flex items-center gap-2 border border-hairline bg-surface px-3 py-1 font-mono text-[11px] tracking-[0.12em] text-ink uppercase">
            {project.isLive ? (
              <span
                aria-hidden="true"
                className="live-dot h-2 w-2 rounded-full"
              />
            ) : (
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-ink-muted"
              />
            )}
            <span>{project.status}</span>
          </span>
        </div>
      </div>

      {/* Asymmetric 12-Column Spread */}
      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
        {/* Left Editorial Narrative & Verifiable Telemetry */}
        <div className="flex flex-col justify-between space-y-8 lg:col-span-5">
          <div className="space-y-5">
            <h3 className="proj-title text-[clamp(2.25rem,4.6vw,4.35rem)] leading-[0.94] font-medium tracking-[-0.035em] text-ink uppercase">
              <TransitionLink
                href={`/work/${project.slug}`}
                cursorHint="VER CASO ↗"
                className="transition-colors hover:text-signal"
              >
                {project.title}
              </TransitionLink>
            </h3>

            <p className="proj-copy text-base leading-relaxed text-ink sm:text-lg">
              {project.description}
            </p>

            {project.isCollaborative && project.collaborationNotice && (
              <div className="proj-copy border-l-2 border-signal bg-surface/80 p-4 text-xs leading-relaxed text-ink-secondary">
                {project.collaborationNotice}
              </div>
            )}

            {/* Core Stack Tags */}
            <ul role="list" className="flex flex-wrap gap-2 pt-1">
              {project.highlightTags.map((tag) => (
                <li
                  key={tag}
                  className="proj-tag border border-hairline bg-surface px-2.5 py-1 font-mono text-[11px] tracking-wider text-ink-secondary"
                >
                  {tag}
                </li>
              ))}
            </ul>
          </div>

          {/* Verifiable Engineering Results (2x2 Hairline Matrix) */}
          <dl className="grid grid-cols-2 gap-px border border-hairline bg-hairline">
            {project.results.map((metric) => (
              <div key={metric.label} className="proj-metric bg-canvas p-4">
                <dt className="font-mono text-[11px] tracking-wider text-ink-muted uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-1 font-mono text-2xl font-medium tracking-tight text-ink tabular-nums sm:text-3xl">
                  {metric.value}
                </dd>
              </div>
            ))}
          </dl>

          {/* Actions */}
          <div className="proj-cta flex flex-wrap items-center gap-4 pt-1">
            <TransitionLink
              href={`/work/${project.slug}`}
              cursorHint="ABRIR CASO"
              className="signal-pill inline-flex min-h-11 items-center gap-2.5 border border-ink/40 bg-surface px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase"
            >
              <span>Ver Caso de Estudio</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </TransitionLink>

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={() => setCursorLabel("SITIO REAL ↗")}
                onMouseLeave={() => setCursorLabel(null)}
                className="inline-flex min-h-11 items-center gap-1.5 border border-hairline px-4 py-2.5 font-mono text-xs tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:border-signal hover:text-signal"
              >
                <span>Sitio en producción</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>

        {/* Right Visual Presentation Stage (Desktop + Mobile / Document Composition) */}
        <div className="relative lg:col-span-7">
          {primaryDesktopShot && (
            <TransitionLink
              href={`/work/${project.slug}`}
              cursorHint="EXPLORAR ↗"
              aria-label={`Abrir caso de estudio de ${project.title}`}
              className="block"
            >
              <DeviceStage shot={primaryDesktopShot} priority={isFirst} />
            </TransitionLink>
          )}

          {secondaryShot && (
            <div
              className={`mt-6 will-change-transform ${
                secondaryShot.device === "mobile"
                  ? "proj-secondary-float lg:absolute lg:-right-4 lg:-bottom-10 lg:mt-0 lg:w-[235px] lg:shadow-2xl"
                  : "proj-secondary-float lg:ml-auto lg:-mt-14 lg:w-[78%] lg:shadow-2xl"
              }`}
            >
              <DeviceStage shot={secondaryShot} />
            </div>
          )}
        </div>
      </div>
    </article>
  );
}
