"use client";

import React, { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import type { ProjectItem } from "@/types/portfolio";
import { TransitionLink } from "@/components/ui/TransitionLink";
import { DeviceStage } from "@/components/ui/DeviceStage";
import { useMotion } from "@/context/MotionContext";

interface ProjectCaseStudyProps {
  project: ProjectItem;
  nextProject: ProjectItem;
  totalProjects: number;
}

export function ProjectCaseStudy({
  project,
  nextProject,
  totalProjects,
}: ProjectCaseStudyProps) {
  const rootRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useMotion();

  const heroVisual = project.visuals[0];
  const galleryVisuals = project.visuals.slice(1);

  useGSAP(
    () => {
      const targets = [
        ".cs-hero-top",
        ".cs-hero-title",
        ".cs-hero-lead",
        ".cs-meta-cell",
        ".cs-result-card",
        ".cs-rail-head",
        ".cs-rail-item",
        ".cs-next-block",
      ];

      if (!motionEnabled) {
        gsap.set(targets, {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Case study hero entrance
        const heroTl = gsap.timeline({ defaults: { ease: "power3.out" } });
        heroTl
          .fromTo(
            ".cs-hero-top",
            { y: 14, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              clearProps: "transform,opacity,visibility",
            }
          )
          .fromTo(
            ".cs-hero-title",
            {
              y: 52,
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
            "-=0.35"
          )
          .fromTo(
            ".cs-hero-lead",
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              stagger: 0.08,
              clearProps: "transform,opacity,visibility",
            },
            "-=0.5"
          )
          .fromTo(
            ".cs-meta-cell",
            { y: 18, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.55,
              stagger: 0.06,
              clearProps: "transform,opacity,visibility",
            },
            "-=0.4"
          );

        // Verifiable results cards on scroll
        gsap.fromTo(
          ".cs-result-card",
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".cs-results-band",
              start: "top 85%",
              once: true,
            },
          }
        );

        // Each editorial rail section animates individually on scroll
        const sections = gsap.utils.toArray<HTMLElement>(".cs-rail-section");
        sections.forEach((sec) => {
          const head = sec.querySelector(".cs-rail-head");
          const items = sec.querySelectorAll(".cs-rail-item");

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: sec,
              start: "top 86%",
              once: true,
            },
          });

          if (head) {
            tl.fromTo(
              head,
              { x: -20, autoAlpha: 0 },
              {
                x: 0,
                autoAlpha: 1,
                duration: 0.65,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              }
            );
          }

          if (items.length > 0) {
            tl.fromTo(
              items,
              { y: 24, autoAlpha: 0 },
              {
                y: 0,
                autoAlpha: 1,
                duration: 0.6,
                stagger: 0.06,
                ease: "power3.out",
                clearProps: "transform,opacity,visibility",
              },
              "-=0.45"
            );
          }
        });

        // Next project footer block
        gsap.fromTo(
          ".cs-next-block",
          { y: 32, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.8,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".cs-next-nav",
              start: "top 88%",
              once: true,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: rootRef, dependencies: [motionEnabled, project.slug] }
  );

  return (
    <article ref={rootRef} className="bg-canvas">
      {/* Case Study Editorial Hero */}
      <header className="border-b border-hairline pt-10 pb-16 md:pt-16 md:pb-24">
        <div className="editorial-container">
          <div className="cs-hero-top mb-10 flex flex-wrap items-center justify-between gap-4">
            <TransitionLink
              href="/#work"
              cursorHint="VOLVER"
              className="inline-flex min-h-10 items-center gap-2 border border-hairline bg-surface px-4 py-2 font-mono text-xs tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:border-signal hover:text-signal"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Todos los proyectos</span>
            </TransitionLink>

            <span className="font-mono text-xs tracking-[0.16em] text-signal uppercase tabular-nums">
              CASO DE ESTUDIO [{project.index} / 0{totalProjects}]
            </span>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <p className="cs-hero-top mb-3 font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
                {project.category}
              </p>
              <h1
                id="page-primary-heading"
                tabIndex={-1}
                className="cs-hero-title font-sans text-[clamp(2.85rem,8.4vw,7.5rem)] leading-[0.88] font-medium tracking-[-0.04em] text-ink uppercase outline-none"
              >
                {project.title}
                <span className="text-signal">.</span>
              </h1>
            </div>

            <div className="cs-hero-lead flex flex-col items-start gap-4 lg:col-span-4 lg:items-end">
              <span className="inline-flex items-center gap-2 border border-hairline bg-surface px-3.5 py-1.5 font-mono text-xs tracking-[0.14em] text-ink uppercase">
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

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="signal-pill inline-flex min-h-11 items-center gap-2 border border-ink/40 bg-surface px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase"
                >
                  <span>Visitar sitio en vivo</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>

          <p className="cs-hero-lead mt-8 max-w-[65ch] text-lg leading-relaxed text-ink-secondary sm:text-xl">
            {project.editorialLead}
          </p>

          {project.isCollaborative && project.collaborationNotice && (
            <div className="cs-hero-lead mt-8 max-w-[75ch] border-l-2 border-signal bg-surface p-5 text-sm leading-relaxed text-ink-secondary">
              {project.collaborationNotice}
            </div>
          )}

          {/* 4-Column Architectural Metadata Strip */}
          <dl className="mt-12 grid grid-cols-1 gap-px border border-hairline bg-hairline sm:grid-cols-2 lg:grid-cols-4">
            <div className="cs-meta-cell bg-canvas p-5">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                Rol
              </dt>
              <dd className="mt-2 text-sm font-medium text-ink">
                {project.role}
              </dd>
            </div>
            <div className="cs-meta-cell bg-canvas p-5">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                Categoría
              </dt>
              <dd className="mt-2 text-sm font-medium text-ink">
                {project.shortCategory}
              </dd>
            </div>
            <div className="cs-meta-cell bg-canvas p-5">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                Estado Operativo
              </dt>
              <dd className="mt-2 text-sm font-medium text-ink">
                {project.status}
              </dd>
            </div>
            <div className="cs-meta-cell bg-canvas p-5">
              <dt className="font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                Stack Base
              </dt>
              <dd className="mt-2 font-mono text-xs text-signal">
                {project.highlightTags.slice(0, 4).join(" · ")}
              </dd>
            </div>
          </dl>

          {/* Hero Primary Visual Stage */}
          {heroVisual && (
            <div className="mt-12">
              <DeviceStage shot={heroVisual} priority />
            </div>
          )}
        </div>
      </header>

      {/* Verifiable Engineering Results Band */}
      <section
        aria-label="Resultados técnicos verificables"
        className="cs-results-band border-b border-hairline bg-surface/40 py-14 md:py-20"
      >
        <div className="editorial-container">
          <span className="editorial-label mb-8">
            RESULTADOS TÉCNICOS VERIFICABLES
          </span>
          <dl className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {project.results.map((metric) => (
              <div
                key={metric.label}
                className="cs-result-card border border-hairline bg-canvas p-6"
              >
                <dt className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
                  {metric.label}
                </dt>
                <dd className="mt-3 font-mono text-4xl font-medium tracking-tight text-signal tabular-nums sm:text-5xl">
                  {metric.value}
                </dd>
                <p className="mt-3 text-xs leading-relaxed text-ink-secondary">
                  {metric.detail}
                </p>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Asymmetric Editorial Rails: Context, Architecture, Features, Challenges & Stack */}
      <div className="editorial-container divide-y divide-hairline">
        {/* 01 Context */}
        <section className="cs-rail-section grid grid-cols-1 gap-8 py-16 md:py-20 lg:grid-cols-12">
          <div className="cs-rail-head lg:col-span-4">
            <span className="editorial-label">01 / DESCRIPCIÓN GENERAL</span>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">
              Contexto del Producto
            </h2>
          </div>
          <div className="lg:col-span-8">
            <p className="cs-rail-item max-w-[60ch] text-lg leading-relaxed text-ink">
              {project.description}
            </p>
          </div>
        </section>

        {/* 02 Layered Architecture */}
        <section className="cs-rail-section grid grid-cols-1 gap-8 py-16 md:py-20 lg:grid-cols-12">
          <div className="cs-rail-head lg:col-span-4">
            <span className="editorial-label">02 / ARQUITECTURA</span>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">
              Diseño del Sistema
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-8">
            {project.architectureNodes.map((node, idx) => (
              <div
                key={node.layer}
                className="cs-rail-item border border-hairline bg-surface/55 p-6"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-widest text-signal uppercase">
                    CAPA 0{idx + 1} · {node.layer}
                  </span>
                  <span className="font-mono text-xs text-ink-muted">
                    {node.stack}
                  </span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
                  {node.responsibility}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Additional Visual Screens / Responsive Views */}
        {galleryVisuals.length > 0 && (
          <section className="cs-rail-section py-16 md:py-20">
            <div className="cs-rail-head mb-10">
              <span className="editorial-label">03 / VISTAS &amp; MÓDULOS</span>
              <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink sm:text-3xl">
                Presentación Visual &amp; Responsiva
              </h2>
            </div>

            <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:items-start">
              {galleryVisuals.map((shot) => (
                <div
                  key={shot.id}
                  className={
                    galleryVisuals.length === 1
                      ? "md:col-span-2"
                      : shot.device === "mobile"
                        ? "flex items-center justify-center md:col-span-1"
                        : "md:col-span-1"
                  }
                >
                  <DeviceStage shot={shot} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 04 Implemented Features & Technical Characteristics */}
        <section className="cs-rail-section grid grid-cols-1 gap-8 py-16 md:py-20 lg:grid-cols-12">
          <div className="cs-rail-head lg:col-span-4">
            <span className="editorial-label">04 / ALCANCE FUNCIONAL</span>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">
              Funcionalidades Desarrolladas
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ul role="list" className="grid grid-cols-1 gap-3 sm:grid-cols-2">
              {project.features.map((feature, idx) => (
                <li
                  key={feature}
                  className="cs-rail-item flex items-start gap-3 border border-hairline bg-surface/40 p-4"
                >
                  <span className="font-mono text-xs text-signal tabular-nums">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <span className="text-sm leading-snug text-ink">
                    {feature}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 05 Engineering Challenges */}
        <section className="cs-rail-section grid grid-cols-1 gap-8 py-16 md:py-20 lg:grid-cols-12">
          <div className="cs-rail-head lg:col-span-4">
            <span className="editorial-label">05 / INGENIERÍA</span>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">
              Desafíos Técnicos Resueltos
            </h2>
          </div>
          <div className="lg:col-span-8">
            <ol
              role="list"
              className="divide-y divide-hairline border border-hairline"
            >
              {project.challenges.map((challenge, idx) => (
                <li
                  key={challenge}
                  className="cs-rail-item flex items-baseline gap-4 bg-surface/30 px-5 py-4"
                >
                  <span className="font-mono text-xs text-signal tabular-nums">
                    0{idx + 1}
                  </span>
                  <span className="text-sm leading-relaxed text-ink-secondary sm:text-base">
                    {challenge}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* 06 Complete Technology Breakdown */}
        <section className="cs-rail-section grid grid-cols-1 gap-8 py-16 md:py-20 lg:grid-cols-12">
          <div className="cs-rail-head lg:col-span-4">
            <span className="editorial-label">06 / STACK COMPLETO</span>
            <h2 className="mt-3 text-2xl font-medium tracking-tight text-ink">
              Tecnologías e Integraciones
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:col-span-8">
            {project.techGroups.map((group) => (
              <div
                key={group.category}
                className="cs-rail-item border border-hairline bg-surface/40 p-5"
              >
                <h3 className="font-mono text-xs tracking-[0.14em] text-signal uppercase">
                  {group.category}
                </h3>
                <ul role="list" className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <li
                      key={tech}
                      className="border border-hairline bg-canvas px-2.5 py-1 font-mono text-xs text-ink"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      </div>

      {/* Cyclic Next Project Navigation */}
      <nav
        aria-label="Navegación entre casos de estudio"
        className="cs-next-nav border-t border-hairline bg-surface/50 py-16 md:py-24"
      >
        <div className="cs-next-block editorial-container flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
          <div>
            <span className="font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
              Siguiente Caso de Estudio [{nextProject.index} / 0{totalProjects}]
            </span>
            <h2 className="mt-3 text-[clamp(2rem,5vw,4.5rem)] leading-[0.92] font-medium tracking-[-0.035em] text-ink uppercase">
              <TransitionLink
                href={`/work/${nextProject.slug}`}
                cursorHint="SIGUIENTE →"
                className="transition-colors hover:text-signal"
              >
                {nextProject.title}
                <span className="text-signal">.</span>
              </TransitionLink>
            </h2>
            <p className="mt-2 font-mono text-xs text-ink-secondary">
              {nextProject.category}
            </p>
          </div>

          <TransitionLink
            href={`/work/${nextProject.slug}`}
            cursorHint="CONTINUAR →"
            className="signal-pill inline-flex min-h-12 items-center gap-3 self-start border border-ink/40 bg-canvas px-6 py-3 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase sm:self-auto"
          >
            <span>Explorar {nextProject.title}</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </TransitionLink>
        </div>
      </nav>
    </article>
  );
}
