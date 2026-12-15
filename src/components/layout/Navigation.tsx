"use client";

import React, { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { ArrowLeft, Menu, X } from "lucide-react";
import { useMotion } from "@/context/MotionContext";
import { TransitionLink } from "@/components/ui/TransitionLink";

const NAV_ITEMS = [
  { index: "01", label: "Work", href: "/#work" },
  { index: "02", label: "About", href: "/#about" },
  { index: "03", label: "Expertise", href: "/#expertise" },
  { index: "04", label: "Experience", href: "/#experience" },
  { index: "05", label: "Playground", href: "/#playground" },
  { index: "06", label: "Contact", href: "/#contact" },
] as const;

export function Navigation() {
  const pathname = usePathname();
  const isCaseStudy = pathname?.startsWith("/work/");
  const { motionEnabled, toggleMotion } = useMotion();

  const [scrolledPastHero, setScrolledPastHero] = useState(false);
  const [dockExpanded, setDockExpanded] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const mobileDialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    const onScroll = () => {
      const threshold = window.innerHeight * 0.55;
      const past = window.scrollY > threshold;
      setScrolledPastHero(past);
      if (!past) setDockExpanded(false);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const dialog = mobileDialogRef.current;
    if (!dialog) return;

    if (mobileOpen && !dialog.open) {
      dialog.showModal();
    } else if (!mobileOpen && dialog.open) {
      dialog.close();
    }
  }, [mobileOpen]);

  return (
    <>
      <a href="#main-content" className="skip-link visually-hidden">
        Saltar al contenido principal
      </a>

      {/* Primary Top Editorial Bar */}
      <header className="relative z-40 w-full border-b border-hairline bg-canvas/75 backdrop-blur-md">
        <div className="editorial-container flex h-20 items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-4 sm:gap-6">
            <TransitionLink
              href="/"
              className="group flex min-w-0 flex-col leading-none"
              aria-label="Bernardo Campos — Inicio"
            >
              <span className="font-sans text-xs font-semibold tracking-[0.14em] whitespace-nowrap text-ink uppercase sm:text-sm">
                BERNARDO CAMPOS<span className="text-signal">.</span>
              </span>
              <span className="mt-1 hidden font-mono text-[10px] tracking-[0.16em] whitespace-nowrap text-ink-muted uppercase min-[400px]:block">
                GDL, MX · ING. SOFTWARE
              </span>
            </TransitionLink>

            {isCaseStudy && (
              <TransitionLink
                href="/#work"
                cursorHint="VOLVER"
                className="hidden items-center gap-1.5 border-l border-hairline pl-6 font-mono text-xs tracking-widest text-ink-secondary uppercase transition-colors hover:text-signal sm:inline-flex"
              >
                <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Proyectos</span>
              </TransitionLink>
            )}
          </div>

          {/* Desktop Section Links */}
          <nav
            aria-label="Principal"
            className="hidden items-center gap-7 lg:flex"
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="group flex items-baseline gap-1.5 text-xs tracking-[0.12em] text-ink-secondary uppercase transition-colors hover:text-ink"
              >
                <span className="font-mono text-[10px] text-ink-muted transition-colors group-hover:text-signal tabular-nums">
                  {item.index}
                </span>
                <span className="roll-text">
                  <span className="roll-text-inner">{item.label}</span>
                </span>
              </a>
            ))}
          </nav>

          {/* Controls: Accessible Motion Pause/Enable Button (WCAG 2.2.2) + Mobile Trigger */}
          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={toggleMotion}
              className="inline-flex min-h-9 shrink-0 items-center gap-2 border border-hairline bg-surface px-2.5 py-1.5 font-mono text-[10px] tracking-[0.12em] whitespace-nowrap text-ink-secondary uppercase transition-colors hover:border-signal/60 hover:text-ink sm:px-3 sm:text-[11px] sm:tracking-[0.14em]"
            >
              <span
                aria-hidden="true"
                className={`h-2 w-2 shrink-0 rounded-full ${
                  motionEnabled ? "bg-signal" : "bg-ink-muted/50"
                }`}
              />
              <span>{motionEnabled ? "Motion: On" : "Motion: Off"}</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menú de navegación"
              className="inline-flex min-h-9 min-w-9 items-center justify-center border border-hairline bg-surface px-2.5 text-ink transition-colors hover:border-signal lg:hidden"
            >
              <Menu className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Folded Floating Editorial Dock (Desktop, appears after scrolling past Hero) */}
      <div
        className={`fixed top-5 right-6 z-50 hidden transition-all duration-300 lg:block ${
          scrolledPastHero
            ? "translate-y-0 opacity-100"
            : "pointer-events-none -translate-y-8 opacity-0"
        }`}
      >
        <nav
          aria-label="Acceso rápido en scroll"
          className="flex items-center gap-1 border border-hairline-strong bg-canvas/90 p-1.5 shadow-2xl backdrop-blur-md"
        >
          {dockExpanded && (
            <div className="flex items-center gap-1 px-2">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setDockExpanded(false)}
                  className="px-2.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-ink-secondary uppercase transition-colors hover:text-signal"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={toggleMotion}
                className="ml-1 border-l border-hairline pl-3 font-mono text-[11px] tracking-[0.12em] text-ink-muted uppercase hover:text-ink"
              >
                {motionEnabled ? "Pause Motion" : "Play Motion"}
              </button>
            </div>
          )}

          <button
            type="button"
            onClick={() => setDockExpanded((prev) => !prev)}
            aria-expanded={dockExpanded}
            className="signal-pill inline-flex min-h-9 items-center gap-2 border border-hairline px-3.5 py-1.5 font-mono text-[11px] font-medium tracking-[0.14em] text-ink uppercase"
          >
            <span>{dockExpanded ? "Cerrar" : "Menú"}</span>
            {dockExpanded ? (
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <Menu className="h-3.5 w-3.5" aria-hidden="true" />
            )}
          </button>
        </nav>
      </div>

      {/* Mobile Floating Dock Trigger on Scroll */}
      <div
        className={`fixed right-4 bottom-5 z-50 transition-all duration-300 lg:hidden ${
          scrolledPastHero && !mobileOpen
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-6 opacity-0"
        }`}
      >
        <button
          type="button"
          onClick={() => setMobileOpen(true)}
          className="inline-flex min-h-11 items-center gap-2 border border-signal bg-canvas/95 px-4 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-signal uppercase shadow-2xl"
        >
          <Menu className="h-4 w-4" aria-hidden="true" />
          <span>Menú</span>
        </button>
      </div>

      {/* Native Top-Layer Accessible Mobile Editorial Sheet */}
      <dialog
        ref={mobileDialogRef}
        onClose={() => setMobileOpen(false)}
        aria-label="Índice de secciones"
        className="editorial-dialog fixed inset-0 m-0 h-full max-h-none w-full max-w-none bg-canvas text-ink lg:hidden"
      >
        <div className="flex h-full flex-col justify-between p-6 sm:p-10">
          <div className="flex items-center justify-between border-b border-hairline pb-5">
            <span className="font-mono text-xs tracking-[0.16em] text-ink-muted uppercase">
              Índice Editorial · Bernardo Campos
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="inline-flex min-h-10 items-center gap-2 border border-hairline px-3.5 py-2 font-mono text-xs tracking-widest text-ink uppercase hover:border-signal"
            >
              <span>Cerrar</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <nav aria-label="Móvil" className="my-auto py-8">
            <ul role="list" className="divide-y divide-hairline border-y border-hairline">
              {isCaseStudy && (
                <li>
                  <TransitionLink
                    href="/"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between py-4 text-2xl font-medium tracking-tight text-signal"
                  >
                    <span>← Inicio</span>
                    <span className="font-mono text-xs text-ink-muted">00</span>
                  </TransitionLink>
                </li>
              )}
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="flex items-baseline justify-between py-4 text-3xl font-medium tracking-tight text-ink transition-colors hover:text-signal"
                  >
                    <span>{item.label}</span>
                    <span className="font-mono text-xs text-ink-muted tabular-nums">
                      {item.index}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline pt-5 font-mono text-xs text-ink-muted">
            <span>Guadalajara, Jalisco, México</span>
            <button
              type="button"
              onClick={toggleMotion}
              className="border border-hairline px-3 py-1.5 text-ink uppercase"
            >
              {motionEnabled ? "Desactivar Animaciones" : "Activar Animaciones"}
            </button>
          </div>
        </div>
      </dialog>
    </>
  );
}
