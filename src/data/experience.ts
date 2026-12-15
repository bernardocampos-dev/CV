import type {
  CertificationEntry,
  EducationEntry,
  ExperienceEntry,
} from "@/types/portfolio";

export const experienceData: ExperienceEntry[] = [
  {
    id: "utj",
    company: "UNIVERSIDAD TECNOLÓGICA DE JALISCO",
    role: "Jefe de Oficina — Área de Desarrollo Web, Soporte, Redes y Telecomunicaciones",
    period: "Periodo por confirmar",
    isPendingPeriod: true,
    description:
      "Experiencia en soporte de infraestructura tecnológica, administración de redes y desarrollo de soluciones web para procesos institucionales.",
    tags: ["Desarrollo Web", "Infraestructura", "Redes y Telecomunicaciones"],
  },
  {
    id: "antavi",
    company: "CORPORATIVO ANTAVI",
    role: "Desarrollador Web",
    period: "Periodo por confirmar",
    isPendingPeriod: true,
    description:
      "Desarrollo y mantenimiento de WeLovers.mx, implementando funcionalidades y mejoras de rendimiento, seguridad y experiencia de usuario.",
    tags: ["WeLovers.mx", "Rendimiento Web", "Seguridad Aplicada", "UX"],
  },
  {
    id: "nail-factory",
    company: "NAIL FACTORY",
    role: "Técnico de Sistemas, Redes y Seguridad",
    period: "2024 – 2025",
    description:
      "Administración de infraestructura tecnológica, redes y seguridad informática.",
    tags: ["Infraestructura", "Redes", "Seguridad Informática"],
  },
  {
    id: "ahg-nutricional",
    company: "AHG NUTRICIONAL",
    role: "Técnico de Sistemas, Redes y Seguridad",
    period: "2023 – 2024",
    description:
      "Mantenimiento preventivo y correctivo de equipos de cómputo, redes y sistemas.",
    tags: ["Soporte de Sistemas", "Redes", "Mantenimiento"],
  },
];

export const educationData: EducationEntry[] = [
  {
    id: "ing-utj",
    degree: "Ingeniería en Entornos Virtuales y Negocios Digitales",
    institution: "Universidad Tecnológica de Jalisco",
    period: "2025 – 2026",
    status: "Concluida",
  },
  {
    id: "tsu-utj",
    degree: "Técnico Superior Universitario",
    institution: "Universidad Tecnológica de Jalisco",
    period: "2023 – 2025",
  },
];

export const certificationsData: CertificationEntry[] = [
  {
    id: "cisco-endpoint-security",
    index: "01",
    title: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    focus: "Protección de endpoints, monitoreo de amenazas y endurecimiento de sistemas.",
    imageSrc: null,
    expectedPath: "/images/certifications/endpoint-security.webp",
  },
  {
    id: "cisco-intro-cybersecurity",
    index: "02",
    title: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    focus: "Fundamentos de ciberseguridad, superficie de ataque y defensa organizacional.",
    imageSrc: null,
    expectedPath: "/images/certifications/introduction-to-cybersecurity.webp",
  },
  {
    id: "cisco-networking-basics",
    index: "03",
    title: "Networking Basics",
    issuer: "Cisco Networking Academy",
    focus: "Protocolos de red, direccionamiento IP, enrutamiento y comunicación de datos.",
    imageSrc: null,
    expectedPath: "/images/certifications/networking-basics.webp",
  },
  {
    id: "cisco-networking-devices",
    index: "04",
    title: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    focus: "Configuración inicial, operación segura y diagnóstico de dispositivos de red.",
    imageSrc: null,
    expectedPath: "/images/certifications/networking-devices-initial-configuration.webp",
  },
];
