"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { Eye, X } from "lucide-react";
import { certificationsData } from "@/data/experience";
import type { CertificationEntry } from "@/types/portfolio";

export function Certifications() {
  const [selectedCert, setSelectedCert] = useState<CertificationEntry | null>(
    null
  );
  const dialogRef = useRef<HTMLDialogElement>(null);

  const openCert = (cert: CertificationEntry) => {
    setSelectedCert(cert);
    window.requestAnimationFrame(() => {
      if (dialogRef.current && !dialogRef.current.open) {
        dialogRef.current.showModal();
      }
    });
  };

  const closeCert = () => {
    dialogRef.current?.close();
    setSelectedCert(null);
  };

  return (
    <div className="mt-20 border-t border-hairline pt-14">
      <div className="mb-10 flex flex-wrap items-baseline justify-between gap-4">
        <span className="editorial-label">CERTIFICACIONES</span>
        <span className="font-mono text-xs tracking-widest text-ink-muted uppercase">
          CISCO NETWORKING ACADEMY (04)
        </span>
      </div>

      <div className="cert-grid grid grid-cols-1 gap-4 sm:grid-cols-2">
        {certificationsData.map((cert) => (
          <article
            key={cert.id}
            className="cert-card group flex flex-col justify-between border border-hairline bg-surface/40 p-6 transition-colors hover:border-signal/50"
          >
            <div>
              <div className="flex items-center justify-between gap-3 font-mono text-[11px] tracking-[0.14em] text-ink-muted uppercase">
                <span className="text-signal tabular-nums">
                  CERT // {cert.index}
                </span>
                <span>{cert.issuer}</span>
              </div>

              <h3 className="mt-3 text-lg font-medium tracking-tight text-ink sm:text-xl">
                {cert.title}
              </h3>

              <p className="mt-2 text-xs leading-relaxed text-ink-secondary sm:text-sm">
                {cert.focus}
              </p>
            </div>

            <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
              <span className="font-mono text-[10px] tracking-widest text-ink-muted uppercase">
                {cert.imageSrc
                  ? "Certificado verificado disponible"
                  : "Credencial documentada · Imagen pendiente"}
              </span>

              <button
                type="button"
                onClick={() => openCert(cert)}
                className="inline-flex min-h-8 items-center gap-1.5 font-mono text-xs tracking-wider text-ink-secondary uppercase transition-colors hover:text-signal"
              >
                <Eye className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Detalle</span>
              </button>
            </div>
          </article>
        ))}
      </div>

      {/* Native Accessible Certificate Modal */}
      <dialog
        ref={dialogRef}
        onClose={() => setSelectedCert(null)}
        aria-labelledby="cert-dialog-title"
        className="editorial-dialog m-auto w-[min(92vw,680px)] border border-hairline-strong bg-surface p-0 text-ink shadow-2xl"
      >
        {selectedCert && (
          <div className="p-6 sm:p-8">
            <div className="flex items-start justify-between gap-4 border-b border-hairline pb-4">
              <div>
                <span className="font-mono text-[11px] tracking-[0.14em] text-signal uppercase">
                  {selectedCert.issuer} · CERT {selectedCert.index}
                </span>
                <h2
                  id="cert-dialog-title"
                  className="mt-1 text-2xl font-medium tracking-tight text-ink"
                >
                  {selectedCert.title}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeCert}
                aria-label="Cerrar detalle de certificación"
                className="inline-flex min-h-9 min-w-9 items-center justify-center border border-hairline text-ink-secondary hover:border-signal hover:text-ink"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-6">
              {selectedCert.imageSrc ? (
                <div className="relative aspect-[4/3] w-full overflow-hidden border border-hairline bg-canvas">
                  <Image
                    src={selectedCert.imageSrc}
                    alt={`Certificado ${selectedCert.title} — ${selectedCert.issuer}`}
                    fill
                    sizes="(max-width: 768px) 90vw, 620px"
                    className="object-contain"
                  />
                </div>
              ) : (
                <div className="border border-hairline bg-canvas p-6 editorial-grain">
                  <p className="font-mono text-xs tracking-widest text-signal uppercase">
                    Slot preparado para imagen oficial del certificado
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-ink-secondary">
                    {selectedCert.focus}
                  </p>
                  <p className="mt-5 border-t border-hairline pt-3 font-mono text-[11px] text-ink-muted">
                    Coloca la imagen real en:{" "}
                    <code className="text-ink">
                      public{selectedCert.expectedPath}
                    </code>
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </dialog>
    </div>
  );
}
