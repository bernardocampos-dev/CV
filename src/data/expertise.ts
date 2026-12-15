import type { ExpertiseArea } from "@/types/portfolio";

export const expertiseData: ExpertiseArea[] = [
  {
    index: "01",
    id: "full-stack",
    title: "Full Stack Engineering",
    subtitle: "Arquitectura de producto, APIs y plataformas SaaS",
    description:
      "Desarrollo de aplicaciones web, APIs, arquitectura backend, sistemas SaaS, bases de datos e integraciones de extremo a extremo con tipado estricto y enfoque en mantenibilidad.",
    technologies: [
      "React",
      "Next.js",
      "TypeScript",
      "Node.js",
      "NestJS",
      "C#",
      "ASP.NET Core",
      "PostgreSQL",
      "SQL Server",
      "Supabase",
      "Prisma",
    ],
  },
  {
    index: "02",
    id: "ai-engineering",
    title: "AI Engineering & Agent Integration",
    subtitle: "Integración práctica de agentes, MCP y automatización",
    description:
      "Uso e integración de agentes de inteligencia artificial para ejecutar tareas reales, conectar modelos con herramientas externas y automatizar flujos técnicos.",
    editorialNote:
      "Distinción transparente: separo mi experiencia práctica aplicando agentes, MCP y automatizaciones en flujos reales de trabajo, de las arquitecturas multiagente autónomas que actualmente continúo desarrollando y experimentando en laboratorio.",
    technologies: [
      "OpenAI",
      "Claude",
      "Gemini",
      "Model Context Protocol (MCP)",
      "n8n",
      "Ollama",
      "LangGraph",
    ],
    subgroups: [
      {
        heading: "Experiencia práctica aplicada",
        badge: "Uso activo",
        items: [
          "Integración de agentes con herramientas externas (OpenAI, Claude y Gemini)",
          "Uso de Model Context Protocol (MCP) para interactuar con plataformas como Meta y Figma",
          "Automatización de flujos de trabajo técnicos y operativos con n8n",
          "Ejecución y pruebas con modelos locales mediante Ollama",
        ],
      },
      {
        heading: "Investigación y desarrollo en curso",
        badge: "En experimentación",
        items: [
          "Diseño y orquestación de sistemas multiagente con estado mediante LangGraph",
          "Exploración de flujos compuestos entre agentes especializados (sin afirmar su despliegue autónomo en productos en producción como ZYNVIT)",
        ],
      },
    ],
  },
  {
    index: "03",
    id: "cybersecurity",
    title: "Cybersecurity & Secure Development",
    subtitle: "Seguridad transversal en el ciclo de ingeniería de software",
    description:
      "Aplicación de principios de seguridad durante el diseño, desarrollo y despliegue de software como disciplina transversal de ingeniería en cada capa del sistema.",
    technologies: [
      "Autenticación y autorización",
      "JWT y validación JWKS",
      "RBAC",
      "Protección de APIs",
      "Gestión segura de sesiones",
      "Protección de datos",
      "Aislamiento multi-tenant",
      "Row-Level Security (RLS)",
      "Validación de entradas",
      "Seguridad de infraestructura",
      "Control de acceso",
      "Análisis y auditoría de código",
    ],
  },
  {
    index: "04",
    id: "cloud-devops",
    title: "Cloud & DevOps",
    subtitle: "Infraestructura serverless, contenedores y entrega continua",
    description:
      "Diseño, despliegue y mantenimiento de infraestructura para aplicaciones web en producción, automatizando compilación, contenedorización y pipelines de despliegue.",
    technologies: [
      "AWS Lambda",
      "API Gateway",
      "Amazon ECR",
      "AWS Amplify",
      "Docker",
      "Git",
      "GitHub Actions",
      "CI/CD",
    ],
  },
];
