import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getProjectBySlug, projectsData } from "@/data/projects";
import { profileData } from "@/data/profile";
import { Navigation } from "@/components/layout/Navigation";
import { ProjectCaseStudy } from "@/components/sections/ProjectCaseStudy";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return projectsData.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: `Proyecto no encontrado | ${profileData.shortName}`,
    };
  }

  const title = `${project.title} — Caso de Estudio | ${profileData.shortName}`;
  const description = project.description;

  return {
    title,
    description,
    alternates: {
      canonical: `/work/${project.slug}`,
    },
    openGraph: {
      title,
      description,
      type: "article",
      url: `${profileData.seo.siteUrl}/work/${project.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const currentIndex = projectsData.findIndex((p) => p.slug === slug);

  if (currentIndex === -1) {
    notFound();
  }

  const project = projectsData[currentIndex];
  const nextProject = projectsData[(currentIndex + 1) % projectsData.length];

  return (
    <>
      <Navigation />
      <main id="main-content">
        <ProjectCaseStudy
          project={project}
          nextProject={nextProject}
          totalProjects={projectsData.length}
        />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
