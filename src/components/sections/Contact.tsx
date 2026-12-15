"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Check, Copy, FileText, Mail } from "lucide-react";
import { profileData } from "@/data/profile";
import { SignalFieldCanvas } from "@/components/canvas/SignalFieldCanvas";
import { useMotion } from "@/context/MotionContext";

export function Contact() {
  const sectionRef = useRef<HTMLElement>(null);
  const [copied, setCopied] = useState(false);
  const [cvFeedback, setCvFeedback] = useState(false);
  const { motionEnabled, setCursorLabel } = useMotion();

  useGSAP(
    () => {
      const targets = [
        ".ct-label",
        ".ct-word-line",
        ".ct-lead",
        ".ct-rule",
        ".ct-left",
        ".ct-right",
      ];

      if (!motionEnabled) {
        gsap.set(targets, {
          clearProps: "all",
          autoAlpha: 1,
          x: 0,
          y: 0,
          yPercent: 0,
          scaleX: 1,
        });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });

        tl.fromTo(
          ".ct-label",
          { x: -16, autoAlpha: 0 },
          {
            x: 0,
            autoAlpha: 1,
            duration: 0.6,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
          }
        )
          .fromTo(
            ".ct-word-line",
            { yPercent: 108 },
            {
              yPercent: 0,
              duration: 0.95,
              stagger: 0.12,
              ease: "power4.out",
              clearProps: "transform",
            },
            "-=0.35"
          )
          .fromTo(
            ".ct-lead",
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.7,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            "-=0.45"
          )
          .fromTo(
            ".ct-rule",
            { scaleX: 0 },
            {
              scaleX: 1,
              duration: 1.0,
              ease: "expo.out",
              clearProps: "transform",
            },
            "-=0.5"
          )
          .fromTo(
            [".ct-left", ".ct-right"],
            { y: 28, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: "power3.out",
              clearProps: "transform,opacity,visibility",
            },
            "-=0.55"
          );
      });

      return () => mm.revert();
    },
    { scope: sectionRef, dependencies: [motionEnabled] }
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profileData.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 3200);
    } catch {
      window.location.href = `mailto:${profileData.email}`;
    }
  };

  const handleUnavailableCvClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    setCvFeedback(true);
    window.setTimeout(() => setCvFeedback(false), 3800);
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      aria-labelledby="contact-heading"
      className="relative flex min-h-[86svh] flex-col justify-between overflow-hidden bg-canvas py-20 md:py-28"
    >
      {/* Closing interactive signal topology bookend */}
      <SignalFieldCanvas variant="footer" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(10,10,12,0.32)_0%,rgba(10,10,12,0.88)_82%)]"
      />

      <div className="editorial-container relative z-10 my-auto">
        <span className="ct-label editorial-label">
          <span>06</span>
          <span aria-hidden="true">/</span>
          <span>CONTACT</span>
        </span>

        {/* Monumental Closing Headline */}
        <h2
          id="contact-heading"
          className="mt-6 font-sans text-[clamp(2.85rem,9.2vw,9.25rem)] leading-[0.88] font-medium tracking-[-0.04em] text-ink uppercase"
        >
          <span className="block overflow-hidden">
            <span className="ct-word-line block">LET&apos;S BUILD</span>
          </span>
          <span className="block overflow-hidden sm:pl-[8vw]">
            <span className="ct-word-line block">
              SOMETHING GREAT<span className="text-signal">.</span>
            </span>
          </span>
        </h2>

        <p className="ct-lead mt-8 max-w-[52ch] text-lg leading-relaxed text-ink-secondary sm:text-xl">
          ¿Tienes un proyecto interesante, una oportunidad profesional o una
          idea que quieras llevar a producción?{" "}
          <span className="font-medium text-ink">Hablemos.</span>
        </p>

        {/* Contact Ledger & Actions */}
        <div className="relative mt-14 grid grid-cols-1 gap-8 pt-10 lg:grid-cols-12">
          <div
            aria-hidden="true"
            className="ct-rule absolute top-0 right-0 left-0 h-px origin-left bg-hairline"
          />

          {/* Primary Email & Phone Actions */}
          <div className="ct-left space-y-6 lg:col-span-7">
            <div>
              <span className="font-mono text-xs tracking-[0.14em] text-ink-muted uppercase">
                Correo directo
              </span>
              <p className="mt-2 break-all font-mono text-lg text-ink sm:text-2xl">
                {profileData.email}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={handleCopyEmail}
                onMouseEnter={() => setCursorLabel("COPIAR")}
                onMouseLeave={() => setCursorLabel(null)}
                className="signal-pill inline-flex min-h-11 items-center gap-2.5 border border-ink/40 bg-surface px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    <span>Correo copiado</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4" aria-hidden="true" />
                    <span>Copiar correo</span>
                  </>
                )}
              </button>

              <a
                href={`mailto:${profileData.email}`}
                onMouseEnter={() => setCursorLabel("ESCRIBIR ↗")}
                onMouseLeave={() => setCursorLabel(null)}
                className="inline-flex min-h-11 items-center gap-2 border border-hairline bg-canvas/80 px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:border-signal hover:text-signal"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Abrir Mailto</span>
              </a>

              {profileData.cv.available ? (
                <a
                  href={profileData.cv.path}
                  download
                  className="inline-flex min-h-11 items-center gap-2 border border-hairline bg-canvas/80 px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-ink-secondary uppercase transition-colors hover:border-signal hover:text-signal"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>{profileData.cv.label}</span>
                </a>
              ) : (
                <button
                  type="button"
                  aria-disabled="true"
                  onClick={handleUnavailableCvClick}
                  className="inline-flex min-h-11 items-center gap-2 border border-dashed border-hairline-strong bg-surface/50 px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-ink-muted uppercase"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>CV PDF (Pendiente de archivo)</span>
                </button>
              )}
            </div>

            {/* Polite screen reader & visual announcement for clipboard / CV status */}
            <div aria-live="polite" className="min-h-5 font-mono text-xs text-signal">
              {copied &&
                "Dirección bernardo.camposag@gmail.com copiada al portapapeles."}
              {!copied && cvFeedback && profileData.cv.placeholderNote}
            </div>
          </div>

          {/* Right Rail: Location, Phone & Social Placeholders */}
          <div className="ct-right divide-y divide-hairline border border-hairline bg-surface/70 backdrop-blur-sm lg:col-span-5">
            <div className="flex items-baseline justify-between gap-4 px-5 py-4">
              <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                Ubicación
              </span>
              <span className="text-right text-sm text-ink">
                {profileData.location}
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-4 px-5 py-4">
              <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                Teléfono
              </span>
              <a
                href={`tel:${profileData.phone.replace(/\s+/g, "")}`}
                className="font-mono text-sm text-ink transition-colors hover:text-signal tabular-nums"
              >
                {profileData.phone}
              </a>
            </div>

            {profileData.socials.map((social) => (
              <div
                key={social.id}
                className="flex items-center justify-between gap-4 px-5 py-4"
              >
                <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
                  {social.label}
                </span>
                {social.url ? (
                  <a
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs tracking-wider text-ink uppercase transition-colors hover:text-signal"
                  >
                    <span>Abrir perfil</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="border border-dashed border-hairline-strong px-2.5 py-0.5 font-mono text-[11px] text-ink-muted">
                    [{social.placeholderLabel}]
                  </span>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
