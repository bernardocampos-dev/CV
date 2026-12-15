"use client";

import React, { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { profileData } from "@/data/profile";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMotion } from "@/context/MotionContext";

export function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const { motionEnabled } = useMotion();

  useGSAP(
    () => {
      const targets = [
        ".about-portrait-frame",
        ".about-ledger-row",
        ".about-para",
        ".about-stage-card",
      ];

      if (!motionEnabled) {
        gsap.set(targets, {
          clearProps: "all",
          autoAlpha: 1,
          y: 0,
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add(
        {
          isDesktop: "(min-width: 1024px)",
          motionOk: "(prefers-reduced-motion: no-preference)",
        },
        (ctx) => {
          const { isDesktop, motionOk } = ctx.conditions as {
            isDesktop: boolean;
            motionOk: boolean;
          };
          if (!motionOk || !sectionRef.current) return;

          // Curtain reveal on portrait / monogram frame
          gsap.fromTo(
            ".about-portrait-frame",
            {
              y: 44,
              autoAlpha: 0,
              clipPath: "inset(12% 0% 0% 0%)",
            },
            {
              y: 0,
              autoAlpha: 1,
              clipPath: "inset(0% 0% 0% 0%)",
              duration: 1.0,
              ease: "power3.out",
              clearProps: "clipPath,transform,opacity,visibility",
              scrollTrigger: {
                trigger: ".about-portrait-frame",
                start: "top 86%",
                once: true,
              },
            }
          );

          // Subtle scroll parallax on the left column anchor
          if (isDesktop) {
            gsap.fromTo(
              ".about-left-parallax",
              { y: 20 },
              {
                y: -20,
                ease: "none",
                scrollTrigger: {
                  trigger: sectionRef.current,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 0.5,
                },
              }
            );
          }

          // Personal ledger rows
          gsap.fromTo(
            ".about-ledger-row",
            { x: -16, autoAlpha: 0 },
            {
              x: 0,
              autoAlpha: 1,
              duration: 0.6,
              stagger: 0.08,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: ".about-ledger",
                start: "top 88%",
                once: true,
              },
            }
          );

          // Narrative paragraphs staggered as user scrolls
          gsap.fromTo(
            ".about-para",
            { y: 32, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.78,
              stagger: 0.1,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: ".about-narrative",
                start: "top 84%",
                once: true,
              },
            }
          );

          // Trajectory 3-stage cards
          gsap.fromTo(
            ".about-stage-card",
            { y: 30, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
              scrollTrigger: {
                trigger: ".about-stages",
                start: "top 88%",
                once: true,
              },
            }
          );
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  return (
    <section
      id="about"
      ref={sectionRef}
      aria-labelledby="about-heading"
      className="border-b border-hairline bg-canvas py-[var(--section-py)]"
    >
      <div className="editorial-container">
        <SectionHeader
          id="about-heading"
          index="02"
          label="ABOUT"
          title={
            <>
              ARQUITECTURA,
              <br />
              CRITERIO &amp; CÓDIGO<span className="text-signal">.</span>
            </>
          }
          rightMeta={profileData.shortLocation}
        />

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Portrait or Editorial Monogram Stage */}
          <div className="about-left-parallax will-change-transform lg:col-span-5">
            <figure className="about-portrait-frame relative overflow-hidden border border-hairline bg-surface editorial-grain">
              <div className="flex items-center justify-between border-b border-hairline bg-canvas/85 px-4 py-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                <span>PERFIL // BC-GDL</span>
                <span className="text-signal">ING. SOFTWARE</span>
              </div>

              {profileData.portraitAsset.src ? (
                <div className="relative aspect-[4/5] w-full">
                  <Image
                    src={profileData.portraitAsset.src}
                    alt={profileData.portraitAsset.alt}
                    fill
                    sizes="(max-width: 1024px) 92vw, 480px"
                    loading="lazy"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/4.6] flex-col justify-between p-7 sm:p-9">
                  <div className="flex items-start justify-between">
                    <span className="font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
                      {profileData.coordinates}
                    </span>
                    <span className="border border-hairline px-2 py-0.5 font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                      Retrato opcional
                    </span>
                  </div>

                  <div className="my-auto py-8">
                    <p
                      aria-hidden="true"
                      className="select-none font-sans text-[clamp(4.5rem,9vw,7.5rem)] leading-[0.84] font-medium tracking-[-0.05em] text-ink/90"
                    >
                      BC<span className="text-signal">.</span>
                    </p>
                    <p className="mt-4 max-w-[30ch] text-sm leading-relaxed text-ink-secondary">
                      {profileData.fullName}
                    </p>
                  </div>

                  <div className="border-t border-hairline pt-4 font-mono text-[10px] tracking-wider text-ink-muted">
                    Slot preparado: public{profileData.portraitAsset.expectedPath}
                  </div>
                </div>
              )}
            </figure>

            {/* Quick Personal Professional Ledger */}
            <dl className="about-ledger mt-6 divide-y divide-hairline border border-hairline bg-surface/40">
              <div className="about-ledger-row flex items-baseline justify-between gap-4 px-4 py-3.5">
                <dt className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                  Ubicación
                </dt>
                <dd className="text-right text-sm text-ink">
                  {profileData.location}
                </dd>
              </div>
              <div className="about-ledger-row flex items-baseline justify-between gap-4 px-4 py-3.5">
                <dt className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                  Idiomas
                </dt>
                <dd className="text-right text-sm text-ink">
                  {profileData.languages
                    .map((l) => `${l.language} (${l.level})`)
                    .join(" · ")}
                </dd>
              </div>
              <div className="about-ledger-row flex items-baseline justify-between gap-4 px-4 py-3.5">
                <dt className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                  Formación
                </dt>
                <dd className="text-right text-sm text-ink">
                  Ing. Entornos Virtuales y Negocios Digitales · UTJ
                </dd>
              </div>
            </dl>
          </div>

          {/* Human Narrative & Current Trajectory */}
          <div className="about-narrative space-y-8 lg:col-span-7 lg:pl-6">
            <p className="about-para text-[clamp(1.35rem,2.3vw,2rem)] leading-[1.34] font-normal tracking-[-0.02em] text-ink">
              {profileData.aboutParagraphs[0]}
            </p>

            <div className="space-y-5 text-base leading-relaxed text-ink-secondary sm:text-lg">
              {profileData.aboutParagraphs.slice(1).map((paragraph) => (
                <p key={paragraph} className="about-para max-w-[60ch]">
                  {paragraph}
                </p>
              ))}
            </div>

            {/* Trajectory Mini-Stages */}
            <div className="about-stages border-t border-hairline pt-8">
              <h3 className="mb-5 font-mono text-xs tracking-[0.16em] text-signal uppercase">
                Evolución Técnica
              </h3>
              <ol role="list" className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                <li className="about-stage-card border border-hairline bg-surface/60 p-4">
                  <span className="font-mono text-[11px] text-ink-muted">
                    ETAPA 01
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    Infraestructura, Redes y Seguridad
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    Base operativa sólida administrando sistemas, redes y
                    seguridad informática.
                  </p>
                </li>
                <li className="about-stage-card border border-hairline bg-surface/60 p-4">
                  <span className="font-mono text-[11px] text-ink-muted">
                    ETAPA 02
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    Ingeniería Full Stack &amp; SaaS
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    Diseño y despliegue de plataformas en producción con React,
                    Next.js, NestJS, .NET 10 y AWS.
                  </p>
                </li>
                <li className="about-stage-card border border-signal/35 bg-signal-dim/50 p-4">
                  <span className="font-mono text-[11px] text-signal">
                    ACTUALIDAD
                  </span>
                  <p className="mt-1.5 text-sm font-medium text-ink">
                    Sistemas Inteligentes &amp; MCP
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                    Integración práctica de agentes de IA, conectores MCP, n8n y
                    exploración con LangGraph.
                  </p>
                </li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
