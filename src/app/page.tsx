import React from "react";
import { profileData } from "@/data/profile";
import { Navigation } from "@/components/layout/Navigation";
import { Hero } from "@/components/sections/Hero";
import { EditorialIntroBand } from "@/components/sections/EditorialIntroBand";
import { ProjectShowcase } from "@/components/sections/ProjectShowcase";
import { About } from "@/components/sections/About";
import { Expertise } from "@/components/sections/Expertise";
import { ExperienceTimeline } from "@/components/sections/ExperienceTimeline";
import { Playground } from "@/components/sections/Playground";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/layout/Footer";

export default function HomePage() {
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profileData.fullName,
    alternateName: profileData.shortName,
    jobTitle: profileData.profession,
    description: profileData.seo.description,
    url: profileData.seo.siteUrl,
    email: `mailto:${profileData.email}`,
    telephone: profileData.phone,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Guadalajara",
      addressRegion: "Jalisco",
      addressCountry: "MX",
    },
    alumniOf: {
      "@type": "CollegeOrUniversity",
      name: "Universidad Tecnológica de Jalisco",
    },
    knowsLanguage: ["es", "en"],
    knowsAbout: [
      "Full Stack Software Engineering",
      "TypeScript",
      "React",
      "Next.js",
      "Node.js",
      "NestJS",
      "C#",
      "ASP.NET Core",
      "PostgreSQL",
      "SQL Server",
      "AWS Serverless",
      "AI Agent Integration",
      "Model Context Protocol (MCP)",
      "Cybersecurity & Secure Development",
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <Navigation />
      <main id="main-content">
        <Hero />
        <EditorialIntroBand />
        <ProjectShowcase />
        <About />
        <Expertise />
        <ExperienceTimeline />
        <Playground />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
