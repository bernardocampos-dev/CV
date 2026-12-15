import type { ProfileData } from "@/types/portfolio";

export const profileData: ProfileData = {
  fullName: "Bernardo Etzael Campos Aguirre",
  shortName: "Bernardo Campos",
  heroFirstName: "BERNARDO",
  heroLastName: "CAMPOS.",
  location: "Guadalajara, Jalisco, México",
  shortLocation: "Guadalajara, México",
  coordinates: "20.6597° N, 103.3496° W · GDL / MX",
  profession: "Full Stack Developer | AI Integration | Cybersecurity",
  heroRoles: [
    "FULL STACK DEVELOPER",
    "AI INTEGRATION / CYBERSECURITY",
  ],
  heroManifesto: [
    "Building digital products.",
    "Engineering intelligent systems.",
  ],
  availability: "Disponible para oportunidades profesionales.",
  email: "bernardo.camposag@gmail.com",
  phone: "+52 33 1932 3833",
  languages: [
    { language: "Español", level: "Nativo" },
    { language: "Inglés", level: "Avanzado" },
  ],
  summaryParagraphs: [
    "Desarrollador Full Stack con experiencia en el diseño, desarrollo y despliegue de aplicaciones web y plataformas SaaS en producción.",
    "Especializado en JavaScript, TypeScript, React, Node.js, NestJS, C# y bases de datos relacionales.",
    "Experiencia en arquitectura de software, integración de APIs, infraestructura cloud, ciberseguridad aplicada e integración de agentes de inteligencia artificial con herramientas externas.",
    "Me interesa construir productos digitales, resolver problemas técnicos complejos y explorar nuevas formas de desarrollar software mediante inteligencia artificial y automatización.",
  ],
  aboutParagraphs: [
    "Soy Bernardo Campos, desarrollador de software enfocado en construir productos digitales y resolver problemas mediante tecnología.",
    "Mi experiencia combina desarrollo Full Stack, arquitectura backend, infraestructura cloud, ciberseguridad y experimentación con inteligencia artificial.",
    "Me gusta entender los sistemas desde su arquitectura hasta su implementación, investigar nuevas tecnologías y convertir ideas en productos funcionales.",
    "Actualmente estoy profundizando en el desarrollo de sistemas inteligentes, agentes de IA y automatización de procesos mediante herramientas como MCP, LangGraph y n8n.",
    "Soy egresado de Ingeniería en Entornos Virtuales y Negocios Digitales de la Universidad Tecnológica de Jalisco.",
  ],
  portraitAsset: {
    src: null,
    alt: "Retrato profesional de Bernardo Campos",
    expectedPath: "/images/about/bernardo-campos.webp",
  },
  socials: [
    {
      id: "linkedin",
      label: "LinkedIn",
      url: null,
      placeholderLabel: "Placeholder · Próximamente",
    },
    {
      id: "github",
      label: "GitHub",
      url: null,
      placeholderLabel: "Placeholder · Próximamente",
    },
  ],
  cv: {
    label: "Descargar CV (PDF)",
    path: "/docs/bernardo-campos-cv.pdf",
    available: false,
    placeholderNote: "CV PDF pendiente de carga en /public/docs/bernardo-campos-cv.pdf",
  },
  seo: {
    title: "Bernardo Campos | Full Stack Developer & AI Integration",
    description:
      "Full Stack Developer especializado en desarrollo de productos digitales, arquitectura de software, integración de agentes de IA y ciberseguridad aplicada.",
    siteUrl: "https://bernardocampos.dev",
  },
};
