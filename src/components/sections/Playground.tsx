"use client";

import React, { useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Sliders, Terminal } from "lucide-react";
import {
  playgroundCategories,
  playgroundExperiments,
} from "@/data/playground";
import type { PlaygroundCategory } from "@/types/portfolio";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { useMotion } from "@/context/MotionContext";

const MCP_SAMPLE_SCHEMAS = [
  {
    id: "figma-tokens",
    tool: "mcp.figma.get_variable_defs",
    target: "Design System Tokens",
    payload: `{
  "protocol": "MCP/1.0",
  "tool": "get_variable_defs",
  "scope": ["color.canvas", "color.signal", "font.mono"],
  "permission": "read_only_scoped"
}`,
  },
  {
    id: "meta-insights",
    tool: "mcp.meta_ads.get_insights",
    target: "Campaign Telemetry",
    payload: `{
  "protocol": "MCP/1.0",
  "tool": "get_insights",
  "date_preset": "last_7d",
  "fields": ["spend", "impressions", "actions"],
  "guardrail": "human_confirmed"
}`,
  },
  {
    id: "ollama-structured",
    tool: "local.ollama.generate_json",
    target: "Local Inference Schema",
    payload: `{
  "runtime": "ollama/local",
  "format": "json_schema",
  "privacy": "zero_external_egress",
  "deterministic": true
}`,
  },
] as const;

export function Playground() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] =
    useState<PlaygroundCategory>("Todos");
  const [selectedSchemaIdx, setSelectedSchemaIdx] = useState(0);
  const { motionEnabled } = useMotion();

  const counts = useMemo(() => {
    const map: Record<PlaygroundCategory, number> = {
      Todos: playgroundExperiments.length,
      "AI Agents & MCP": 0,
      "Multi-Agent & Automation": 0,
      "Local AI": 0,
      "Creative & Interactive UI": 0,
    };
    for (const exp of playgroundExperiments) {
      map[exp.category] += 1;
    }
    return map;
  }, []);

  const filtered = useMemo(() => {
    if (activeCategory === "Todos") return playgroundExperiments;
    return playgroundExperiments.filter(
      (item) => item.category === activeCategory
    );
  }, [activeCategory]);

  useGSAP(
    () => {
      const targets = [".pg-inspector", ".pg-filter-pill", ".pg-card"];

      if (!motionEnabled) {
        gsap.set(targets, { clearProps: "all", autoAlpha: 1, y: 0 });
        return;
      }

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".pg-inspector",
          {
            y: 40,
            autoAlpha: 0,
            clipPath: "inset(8% 0% 0% 0%)",
          },
          {
            y: 0,
            autoAlpha: 1,
            clipPath: "inset(0% 0% 0% 0%)",
            duration: 0.95,
            ease: "power3.out",
            clearProps: "clipPath,transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".pg-inspector",
              start: "top 86%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".pg-filter-pill",
          { y: 16, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.5,
            stagger: 0.05,
            ease: "power2.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".pg-toolbar",
              start: "top 88%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".pg-card",
          { y: 34, autoAlpha: 0 },
          {
            y: 0,
            autoAlpha: 1,
            duration: 0.75,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform,opacity,visibility",
            scrollTrigger: {
              trigger: ".pg-bento",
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

  const handleCategoryChange = (category: PlaygroundCategory) => {
    const doc = document as Document & {
      startViewTransition?: (cb: () => void) => void;
    };
    if (motionEnabled && typeof doc.startViewTransition === "function") {
      doc.startViewTransition(() => {
        setActiveCategory(category);
      });
    } else {
      setActiveCategory(category);
    }
  };

  const activeSchema = MCP_SAMPLE_SCHEMAS[selectedSchemaIdx];

  return (
    <section
      id="playground"
      ref={sectionRef}
      aria-labelledby="playground-heading"
      className="border-b border-hairline bg-canvas py-[var(--section-py)]"
    >
      <div className="editorial-container">
        <SectionHeader
          id="playground-heading"
          index="05"
          label="PLAYGROUND"
          title={
            <>
              LABORATORIO &amp;
              <br />
              EXPERIMENTOS<span className="text-signal">.</span>
            </>
          }
          description="Espacio vivo para documentar exploraciones técnicas con agentes de IA, protocolo MCP, automatizaciones con n8n, grafos en LangGraph, inferencia local con Ollama e interfaces interactivas."
          rightMeta="ARQUITECTURA EXTENSIBLE"
        />

        {/* Interactive Portfolio Micro-Console */}
        <div className="pg-inspector mb-12 border border-hairline bg-surface editorial-grain">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-hairline bg-canvas/90 px-5 py-3">
            <div className="flex items-center gap-2.5 font-mono text-xs tracking-[0.14em] text-signal uppercase">
              <Terminal className="h-3.5 w-3.5" aria-hidden="true" />
              <span>INTERACTIVE INSPECTOR // MCP &amp; LOCAL AI PAYLOADS</span>
            </div>
            <span className="font-mono text-[10px] tracking-widest text-ink-muted uppercase">
              Widget interactivo del portafolio
            </span>
          </div>

          <div className="grid grid-cols-1 gap-6 p-5 sm:p-7 lg:grid-cols-12 lg:items-center">
            <div className="space-y-4 lg:col-span-5">
              <div className="inline-flex items-center gap-2 font-mono text-[11px] tracking-widest text-ink-muted uppercase">
                <Sliders className="h-3.5 w-3.5 text-signal" aria-hidden="true" />
                <span>Selecciona un conector de referencia</span>
              </div>
              <p className="text-sm leading-relaxed text-ink-secondary">
                Representación esquemática de cómo estructuro contratos
                tipados y permisos acotados al integrar agentes con herramientas
                externas (MCP) o inferencia local.
              </p>
              <div className="flex flex-wrap gap-2 pt-1">
                {MCP_SAMPLE_SCHEMAS.map((schema, idx) => (
                  <button
                    key={schema.id}
                    type="button"
                    onClick={() => setSelectedSchemaIdx(idx)}
                    aria-pressed={selectedSchemaIdx === idx}
                    className={`min-h-9 border px-3 py-1.5 font-mono text-xs transition-colors ${
                      selectedSchemaIdx === idx
                        ? "border-signal bg-signal text-canvas font-semibold"
                        : "border-hairline bg-canvas text-ink-secondary hover:border-signal/50 hover:text-ink"
                    }`}
                  >
                    {schema.target}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="border border-hairline bg-canvas p-4 sm:p-5">
                <div className="mb-2.5 flex items-center justify-between border-b border-hairline pb-2 font-mono text-[11px] text-ink-muted">
                  <span>{activeSchema.tool}</span>
                  <span className="text-signal">SCHEMA PREVIEW</span>
                </div>
                <pre className="overflow-x-auto font-mono text-xs leading-relaxed text-ink/90">
                  <code>{activeSchema.payload}</code>
                </pre>
              </div>
            </div>
          </div>
        </div>

        {/* Category Filter Pills with Tabular Counts */}
        <div
          role="toolbar"
          aria-label="Filtrar experimentos por categoría"
          className="pg-toolbar mb-10 flex flex-wrap gap-2"
        >
          {playgroundCategories.map((cat) => {
            const active = activeCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryChange(cat)}
                aria-pressed={active}
                className={`pg-filter-pill inline-flex min-h-9 items-center gap-2 border px-3.5 py-1.5 font-mono text-xs tracking-wider uppercase transition-colors ${
                  active
                    ? "border-signal bg-signal text-canvas font-semibold"
                    : "border-hairline bg-surface/60 text-ink-secondary hover:border-signal/60 hover:text-ink"
                }`}
              >
                <span>{cat}</span>
                <span
                  className={`tabular-nums ${
                    active ? "text-canvas/80" : "text-ink-muted"
                  }`}
                >
                  {counts[cat]}
                </span>
              </button>
            );
          })}
        </div>

        {/* Extensible Bento Grid of Upcoming / Ongoing Experiments */}
        <div className="pg-bento grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((exp) => (
            <article
              key={exp.id}
              className={`pg-card flex flex-col justify-between border border-hairline bg-surface/45 p-6 transition-colors hover:border-hairline-strong sm:p-7 ${
                exp.span === "wide" ? "lg:col-span-2" : "lg:col-span-1"
              }`}
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs tracking-[0.14em] text-signal tabular-nums">
                    {exp.index} · {exp.category}
                  </span>
                  <span className="border border-hairline bg-canvas px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] text-ink-muted uppercase">
                    {exp.status}
                  </span>
                </div>

                <h3 className="mt-4 text-xl font-medium tracking-tight text-ink sm:text-2xl">
                  {exp.title}
                </h3>

                <p className="mt-3 max-w-[58ch] text-sm leading-relaxed text-ink-secondary">
                  {exp.summary}
                </p>
              </div>

              <ul
                role="list"
                className="mt-8 flex flex-wrap gap-2 border-t border-hairline pt-4"
              >
                {exp.stack.map((tech) => (
                  <li
                    key={tech}
                    className="font-mono text-[11px] tracking-wider text-ink-muted"
                  >
                    #{tech}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
