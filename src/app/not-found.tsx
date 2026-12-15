import React from "react";
import { ArrowLeft } from "lucide-react";
import { Navigation } from "@/components/layout/Navigation";
import { Footer } from "@/components/layout/Footer";
import { TransitionLink } from "@/components/ui/TransitionLink";

export default function NotFound() {
  return (
    <>
      <Navigation />
      <main
        id="main-content"
        className="flex min-h-[calc(100svh-10rem)] items-center bg-canvas py-20"
      >
        <div className="editorial-container space-y-6">
          <span className="editorial-label">ERROR 404 // RUTA NO ENCONTRADA</span>
          <h1 className="text-[clamp(2.5rem,7vw,6rem)] leading-[0.9] font-medium tracking-[-0.04em] text-ink uppercase">
            PÁGINA NO
            <br />
            DISPONIBLE<span className="text-signal">.</span>
          </h1>
          <p className="max-w-[46ch] text-base text-ink-secondary">
            La dirección solicitada no existe o fue movida dentro del
            portafolio.
          </p>
          <div className="pt-2">
            <TransitionLink
              href="/"
              className="signal-pill inline-flex min-h-11 items-center gap-2.5 border border-ink/40 bg-surface px-5 py-2.5 font-mono text-xs font-medium tracking-[0.14em] text-ink uppercase"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Volver al inicio</span>
            </TransitionLink>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
