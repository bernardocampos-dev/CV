import React from "react";
import { ArrowUp } from "lucide-react";
import { profileData } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-t border-hairline bg-canvas py-8">
      <div className="editorial-container flex flex-col items-start justify-between gap-4 font-mono text-xs tracking-[0.12em] text-ink-muted uppercase sm:flex-row sm:items-center">
        <div>
          <span className="text-ink-secondary">{profileData.fullName}</span>
          <span className="mx-2" aria-hidden="true">
            ·
          </span>
          <span>Portafolio Personal</span>
        </div>

        <div className="flex flex-wrap items-center gap-6">
          <span>{profileData.shortLocation}</span>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 text-ink-secondary transition-colors hover:text-signal"
          >
            <span>Volver arriba</span>
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
