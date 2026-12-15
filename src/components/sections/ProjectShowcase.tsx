import React from "react";
import { projectsData } from "@/data/projects";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { ProjectCard } from "@/components/sections/ProjectCard";

export function ProjectShowcase() {
  return (
    <section
      id="work"
      aria-labelledby="selected-work-heading"
      className="border-b border-hairline bg-canvas py-[var(--section-py)]"
    >
      <div className="editorial-container">
        <SectionHeader
          id="selected-work-heading"
          index="01"
          label="SELECTED WORK"
          title={
            <>
              PROYECTOS
              <br />
              DESTACADOS<span className="text-signal">.</span>
            </>
          }
          description="Sistemas reales construidos desde el modelado de datos y la arquitectura backend hasta la experiencia interactiva y su operación en infraestructura productiva."
          rightMeta={`0${projectsData.length} CASOS DOCUMENTADOS`}
        />

        <div className="space-y-6 lg:space-y-12">
          {projectsData.map((project, idx) => (
            <ProjectCard
              key={project.slug}
              project={project}
              totalCount={projectsData.length}
              isFirst={idx === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
