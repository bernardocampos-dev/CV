import type { ProjectItem } from "@/types/portfolio";

export const projectsData: ProjectItem[] = [
  {
    index: "01",
    slug: "zynvit",
    title: "ZYNVIT",
    category: "SaaS / Digital Product / Full Stack Development",
    shortCategory: "SaaS Platform · Full Stack",
    role: "Founder & Full Stack Developer",
    status: "En producción",
    isLive: true,
    liveUrl: "https://zynvit.com.mx/",
    isCollaborative: false,
    description:
      "ZYNVIT es una plataforma SaaS para la creación de invitaciones digitales y la gestión integral de eventos. El proyecto abarca desde la arquitectura del producto hasta su desarrollo, infraestructura y operación.",
    editorialLead:
      "Arquitectura, desarrollo end-to-end, infraestructura serverless y operación en producción de un SaaS multi-tenant impulsado por un motor Server-Driven UI basado en esquemas JSON.",
    features: [
      "Creación y personalización de invitaciones digitales",
      "Sistema de plantillas dinámicas",
      "Motor Server-Driven UI basado en esquemas JSON",
      "Gestión de eventos e invitados",
      "Confirmación de asistencia",
      "Distribución de mesas",
      "Visualización de espacios en 2D y 3D",
      "Códigos QR y check-in",
      "Galerías colaborativas de fotografías",
      "Administración de usuarios y planes",
      "Panel de administración",
    ],
    techGroups: [
      {
        category: "Frontend",
        items: [
          "React 19",
          "TypeScript",
          "Vite",
          "Tailwind CSS 4",
          "React Router",
          "TanStack Query",
        ],
      },
      {
        category: "Backend",
        items: ["NestJS 11", "Node.js 24", "TypeScript"],
      },
      {
        category: "Base de datos",
        items: ["PostgreSQL", "Prisma ORM", "Supabase"],
      },
      {
        category: "Infraestructura",
        items: [
          "AWS Lambda",
          "Docker",
          "Amazon ECR",
          "API Gateway",
          "AWS Amplify",
        ],
      },
      {
        category: "Integraciones",
        items: [
          "Supabase Auth, Storage y Realtime",
          "Resend",
          "Stripe",
          "Meta Pixel",
        ],
      },
    ],
    highlightTags: [
      "React 19",
      "NestJS 11",
      "Server-Driven UI",
      "PostgreSQL + Prisma",
      "AWS Lambda",
      "Stripe",
    ],
    challenges: [
      "Diseño de arquitectura multi-tenant",
      "Desarrollo de motor Server-Driven UI",
      "Gestión de concurrencia y transacciones",
      "Implementación de almacenamiento mediante URLs firmadas",
      "Integración de servicios cloud",
      "Configuración de infraestructura serverless",
      "Construcción de pipelines CI/CD",
    ],
    results: [
      {
        value: "22",
        label: "Modelos de datos",
        detail: "Persistencia relacional modelada en PostgreSQL y Prisma ORM",
      },
      {
        value: "21",
        label: "Migraciones",
        detail: "Historial versionado de evolución de base de datos",
      },
      {
        value: "532",
        label: "Pruebas backend aprobadas",
        detail: "Validación automatizada de reglas de negocio, multi-tenancy y APIs",
      },
      {
        value: "LIVE",
        label: "Desplegada en producción",
        detail: "Operando sobre AWS Amplify, API Gateway, ECR y AWS Lambda",
      },
    ],
    architectureNodes: [
      {
        layer: "Client & Server-Driven UI",
        stack: "React 19 · TypeScript · Tailwind CSS 4 · TanStack Query",
        responsibility:
          "Renderizado dinámico de plantillas mediante esquemas JSON, gestión de mesas 2D/3D, check-in QR y panel administrativo.",
      },
      {
        layer: "API & Core Domain",
        stack: "NestJS 11 · Node.js 24 · Docker · AWS Lambda + API Gateway",
        responsibility:
          "Aislamiento multi-tenant, control transaccional de concurrencia, emisión de URLs firmadas y webhooks de facturación.",
      },
      {
        layer: "Persistence & Cloud Services",
        stack: "PostgreSQL · Prisma ORM · Supabase (Auth/Storage/Realtime) · Stripe · Resend",
        responsibility:
          "22 modelos relacionales, 21 migraciones, sincronización en tiempo real, galerías colaborativas y pagos de planes.",
      },
    ],
    visuals: [
      {
        id: "zynvit-landing",
        title: "Experiencia Principal & Arquitectura de Invitaciones",
        caption:
          "Captura real de ZYNVIT mostrando el posicionamiento del producto, confirmación RSVP, pases QR digitales, itinerario y galería en vivo.",
        device: "desktop",
        src: "/images/work/zynvit/landing-hero.jpg",
        expectedPath: "/images/work/zynvit/landing-hero.jpg",
        blueprintSpec: {
          headerLabel: "ZYNVIT.COM.MX // LANDING & PRODUCT ARCHITECTURE",
          modules: [
            "Confirmación RSVP en tiempo real",
            "Pases Digitales & Código QR",
            "Itinerario y Galería en Vivo",
          ],
          telemetry: "EN PRODUCCIÓN · REACT 19 + NESTJS 11",
        },
      },
      {
        id: "zynvit-dashboard",
        title: "Dashboard SaaS Multi-Tenant & Gestión de Eventos",
        caption:
          "Captura real del panel de administración SaaS de ZYNVIT: creación de eventos, estado de publicación, plan premium Stripe y panel administrativo.",
        device: "desktop",
        src: "/images/work/zynvit/dashboard-saas.png",
        expectedPath: "/images/work/zynvit/dashboard-saas.png",
        blueprintSpec: {
          headerLabel: "ZYNVIT // SAAS DASHBOARD & ADMIN PANEL",
          modules: [
            "Gestión de Eventos (Borrador / Publicado)",
            "Control de Planes y Suscripciones Stripe",
            "Panel Admin Multi-Tenant",
          ],
          telemetry: "22 MODELOS · 21 MIGRACIONES · 532 TESTS",
        },
      },
      {
        id: "zynvit-templates",
        title: "Catálogo de Plantillas Dinámicas (Server-Driven UI)",
        caption:
          "Captura real del selector editorial de plantillas configuradas dinámicamente mediante esquemas JSON.",
        device: "desktop",
        src: "/images/work/zynvit/templates-catalog.jpg",
        expectedPath: "/images/work/zynvit/templates-catalog.jpg",
        blueprintSpec: {
          headerLabel: "ZYNVIT // DYNAMIC TEMPLATE ENGINE",
          modules: [
            "Motor Server-Driven UI (JSON)",
            "Previsualización en vivo por evento",
            "Colecciones Boda, XV Años y Aniversario",
          ],
          telemetry: "SERVER-DRIVEN UI · JSON SCHEMAS",
        },
      },
      {
        id: "zynvit-event-creation",
        title: "Flujo Guiado de Configuración de Evento",
        caption:
          "Captura real de la experiencia conversacional para iniciar eventos o resolver dudas sobre planes y funciones.",
        device: "desktop",
        src: "/images/work/zynvit/event-creation.jpg",
        expectedPath: "/images/work/zynvit/event-creation.jpg",
        blueprintSpec: {
          headerLabel: "ZYNVIT // GUIDED EVENT ONBOARDING",
          modules: [
            "Flujo Interactivo de Inicio",
            "Orientación de Planes y Plantillas",
            "Integración con Resend & Supabase",
          ],
          telemetry: "AWS LAMBDA · API GATEWAY",
        },
      },
      {
        id: "zynvit-auth",
        title: "Autenticación & Acceso con Supabase Auth / Google",
        caption:
          "Captura real del módulo de acceso seguro con correo y OAuth de Google sobre arquitectura multi-tenant.",
        device: "desktop",
        src: "/images/work/zynvit/auth-login.png",
        expectedPath: "/images/work/zynvit/auth-login.png",
        blueprintSpec: {
          headerLabel: "ZYNVIT // AUTHENTICATION & OAUTH",
          modules: [
            "Supabase Auth + OAuth Google",
            "Validación de Sesiones JWT / JWKS",
            "Recuperación Segura de Contraseña",
          ],
          telemetry: "SUPABASE AUTH · RBAC",
        },
      },
    ],
  },
  {
    index: "02",
    slug: "plus-perfume",
    title: "PLUS PERFUME",
    category: "E-commerce / Full Stack Development",
    shortCategory: "E-commerce · Full Stack",
    role: "Full Stack Developer",
    status: "En producción",
    isLive: true,
    liveUrl: "https://plusperfume.com.mx/",
    isCollaborative: false,
    description:
      "Desarrollo de una plataforma de comercio electrónico, participando en la construcción del frontend, backend, persistencia de datos e integración de servicios de pago.",
    editorialLead:
      "Ingeniería Full Stack para comercio electrónico en producción: tienda en Next.js, API REST modular con 24 controladores en NestJS, seguridad RLS en base de datos e integración de pagos con Stripe.",
    features: [
      "Desarrollo de frontend y backend",
      "Diseño e implementación de APIs REST",
      "Modelado de datos relacionales",
      "Integración de pasarela de pagos",
      "Autenticación y autorización",
      "Políticas de acceso RLS",
      "Pruebas automatizadas",
      "Despliegue de servicios",
    ],
    techGroups: [
      {
        category: "Frontend",
        items: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
      },
      {
        category: "Backend",
        items: ["Node.js", "NestJS"],
      },
      {
        category: "Base de datos",
        items: ["PostgreSQL", "Supabase", "Prisma ORM"],
      },
      {
        category: "Integraciones",
        items: ["Stripe", "Servicios externos"],
      },
    ],
    highlightTags: [
      "Next.js",
      "NestJS",
      "PostgreSQL + RLS",
      "Prisma ORM",
      "Stripe",
    ],
    challenges: [
      "Diseño y orquestación de 24 controladores REST desacoplados entre frontend Next.js y backend NestJS",
      "Modelado relacional de 18 entidades de negocio para catálogo, pedidos, usuarios y pagos",
      "Implementación estricta de Row-Level Security (RLS) en 17 tablas dentro de PostgreSQL / Supabase",
      "Integración segura de flujos de cobro con Stripe y verificación con pruebas automatizadas",
    ],
    results: [
      {
        value: "18",
        label: "Modelos de datos",
        detail: "Estructura relacional para catálogo, órdenes, clientes y pagos",
      },
      {
        value: "24",
        label: "Controladores REST",
        detail: "Superficie API modular implementada en NestJS",
      },
      {
        value: "40",
        label: "Pruebas backend aprobadas",
        detail: "Validación automatizada sobre endpoints y lógica crítica",
      },
      {
        value: "17",
        label: "Tablas con políticas RLS",
        detail: "Seguridad de acceso a nivel de fila directamente en base de datos",
      },
    ],
    architectureNodes: [
      {
        layer: "Storefront & UX de Compra",
        stack: "Next.js · React · TypeScript · Tailwind CSS",
        responsibility:
          "Interfaz principal de la tienda, exploración de catálogo, fichas de fragancias y experiencia responsiva de compra.",
      },
      {
        layer: "REST API & Dominio Comercial",
        stack: "NestJS · Node.js · 24 Controladores REST",
        responsibility:
          "Autenticación, autorización, lógica de carrito/órdenes, integración con Stripe y 40 pruebas backend aprobadas.",
      },
      {
        layer: "Persistencia Segura",
        stack: "PostgreSQL · Supabase · Prisma ORM · 17 Tablas RLS",
        responsibility:
          "18 modelos de datos con políticas Row-Level Security para resguardar transacciones e información de clientes.",
      },
    ],
    visuals: [
      {
        id: "plus-perfume-storefront",
        title: "Interfaz de la Tienda & Hero Principal (Desktop)",
        caption:
          "Vista en producción de plusperfume.com.mx mostrando la interfaz editorial de la tienda y navegación de fragancias.",
        device: "desktop",
        src: "/images/work/plus-perfume/storefront-desktop.png",
        expectedPath: "/images/work/plus-perfume/storefront-desktop.png",
        blueprintSpec: {
          headerLabel: "PLUSPERFUME.COM.MX // STOREFRONT DESKTOP",
          modules: [
            "Storefront Next.js + Tailwind CSS",
            "Catálogo de Fragancias & Filtros",
            "Experiencia de Compra Conectada a Stripe",
          ],
          telemetry: "18 MODELOS · 24 REST CONTROLLERS · 17 RLS TABLES",
        },
      },
      {
        id: "plus-perfume-mobile",
        title: "Experiencia Responsiva & Catálogo Móvil",
        caption:
          "Vista móvil responsiva de la tienda en producción optimizada para exploración y compra táctil.",
        device: "mobile",
        src: "/images/work/plus-perfume/storefront-mobile.jpg",
        expectedPath: "/images/work/plus-perfume/storefront-mobile.jpg",
        blueprintSpec: {
          headerLabel: "PLUS PERFUME // MOBILE",
          modules: [
            "Navegación Móvil",
            "Catálogo & Detalle",
            "Checkout Stripe",
          ],
          telemetry: "LIVE · HTTPS",
        },
      },
      {
        id: "plus-perfume-catalog-men",
        title: "Catálogo de Colección & Filtros Olfativos",
        caption:
          "Captura real de la colección Hombres en plusperfume.com.mx con 40 productos, filtros por familia olfativa y precios por formato.",
        device: "desktop",
        src: "/images/work/plus-perfume/catalog-men.jpg",
        expectedPath: "/images/work/plus-perfume/catalog-men.jpg",
        blueprintSpec: {
          headerLabel: "PLUSPERFUME.COM.MX // PRODUCT CATALOG",
          modules: [
            "Filtros por Familia Olfativa",
            "Ordenamiento Dinámico de Catálogo",
            "Etiquetas de Descuento y Formatos",
          ],
          telemetry: "24 CONTROLADORES REST · PRISMA ORM",
        },
      },
      {
        id: "plus-perfume-decants",
        title: "Catálogo Especializado de Decants (5 ml / 10 ml)",
        caption:
          "Captura real de la vista de decants con filtros combinados por género y tamaño de atomizador.",
        device: "desktop",
        src: "/images/work/plus-perfume/catalog-decants.png",
        expectedPath: "/images/work/plus-perfume/catalog-decants.png",
        blueprintSpec: {
          headerLabel: "PLUSPERFUME.COM.MX // DECANTS FILTERING",
          modules: [
            "Filtro por Género y Tamaño",
            "Selector Rápido 5 ml / 10 ml",
            "Agregar Directo al Carrito",
          ],
          telemetry: "POSTGRESQL · SUPABASE",
        },
      },
      {
        id: "plus-perfume-product-cloud",
        title: "Ficha de Producto & Variantes de Presentación",
        caption:
          "Captura real de ficha de producto con selector de botella completa vs. decants, control de inventario y notas olfativas.",
        device: "desktop",
        src: "/images/work/plus-perfume/product-cloud.jpg",
        expectedPath: "/images/work/plus-perfume/product-cloud.jpg",
        blueprintSpec: {
          headerLabel: "PLUSPERFUME.COM.MX // PRODUCT DETAIL",
          modules: [
            "Selector Botellas vs. Decants",
            "Control de Stock en Tiempo Real",
            "Cálculo Dinámico de Precio",
          ],
          telemetry: "40 BACKEND TESTS PASSING",
        },
      },
      {
        id: "plus-perfume-cart",
        title: "Carrito de Compras & Progreso de Envío",
        caption:
          "Captura real del carrito con ajuste de cantidades, cálculo de envío gratuito y resumen transparente de orden.",
        device: "desktop",
        src: "/images/work/plus-perfume/cart-desktop.png",
        expectedPath: "/images/work/plus-perfume/cart-desktop.png",
        blueprintSpec: {
          headerLabel: "PLUSPERFUME.COM.MX // SHOPPING CART",
          modules: [
            "Control de Cantidad y Artículos",
            "Progreso para Envío Gratuito",
            "Métodos de Pago: Tarjeta, OXXO y SPEI",
          ],
          telemetry: "17 RLS TABLES · STRIPE",
        },
      },
      {
        id: "plus-perfume-checkout",
        title: "Flujo de Checkout & Opciones de Entrega",
        caption:
          "Captura real de finalización de compra con datos de contacto, modalidades de entrega, cupones y resumen de pedido.",
        device: "desktop",
        src: "/images/work/plus-perfume/checkout-desktop.png",
        expectedPath: "/images/work/plus-perfume/checkout-desktop.png",
        blueprintSpec: {
          headerLabel: "PLUSPERFUME.COM.MX // CHECKOUT FLOW",
          modules: [
            "Envío a Domicilio / Recoger en Tienda",
            "Validación de Cupón de Descuento",
            "Confirmación Segura de Pedido",
          ],
          telemetry: "NESTJS + STRIPE CHECKOUT",
        },
      },
    ],
  },
  {
    index: "03",
    slug: "utyp-2026",
    title: "SISTEMA UTyP 2026",
    category:
      "Institutional Software / Backend Engineering / Document Automation",
    shortCategory: "Institutional · .NET 10 & Document Engine",
    role: "Full Stack Developer — Proyecto colaborativo",
    status: "Proyecto colaborativo",
    isLive: false,
    isCollaborative: true,
    collaborationNotice:
      "Nota de autoría: Este sistema fue desarrollado en equipo para el Primer Encuentro Nacional Cultural y Deportivo de las Universidades del Subsistema Tecnológico 2026. Mi participación directa (21 commits atribuibles) se enfocó específicamente en el diseño e implementación del módulo de Fichas Técnicas y la generación automatizada de formatos oficiales.",
    description:
      "Participación en el desarrollo de una plataforma web para el Primer Encuentro Nacional Cultural y Deportivo de las Universidades del Subsistema Tecnológico 2026. Mi principal contribución fue el diseño e implementación del módulo de Fichas Técnicas.",
    editorialLead:
      "Ingeniería backend en .NET 10 y C# para el módulo institucional de Fichas Técnicas: modelado flexible con patrón EAV, persistencia dual Dapper + EF Core y automatización documental en Excel, Word y PDF.",
    features: [
      "Consulta y gestión de fichas técnicas",
      "Información de universidades y participantes",
      "Relación de disciplinas y ramas",
      "Campos dinámicos mediante patrón EAV",
      "Generación de documentos deportivos",
      "Generación de documentos culturales",
      "Gestión de archivos adjuntos",
      "Impresión y generación de PDF",
    ],
    techGroups: [
      {
        category: "Plataforma & Backend",
        items: ["C#", ".NET 10", "ASP.NET Core MVC"],
      },
      {
        category: "Persistencia Dual",
        items: ["SQL Server", "Dapper", "Entity Framework Core"],
      },
      {
        category: "Automatización Documental",
        items: ["ClosedXML", "OpenXML SDK", "Playwright", "LibreOffice"],
      },
    ],
    highlightTags: [
      "C# / .NET 10",
      "ASP.NET Core MVC",
      "SQL Server",
      "Dapper + EF Core",
      "ClosedXML & OpenXML",
      "PDF Pipeline",
    ],
    challenges: [
      "Arquitectura de persistencia dual combinando Entity Framework Core y consultas optimizadas con Dapper",
      "Consultas SQL multi-tabla para cruzar universidades, participantes, disciplinas, ramas y atributos EAV",
      "Generación automatizada de documentos oficiales a partir de datos dinámicos",
      "Procesamiento programático de plantillas Excel (ClosedXML) y Word (OpenXML SDK)",
      "Conversión PDF en backend mediante ejecución controlada de procesos externos (Playwright / LibreOffice)",
      "Aislamiento estricto de datos por universidad participante",
      "Compatibilidad operativa con entornos de despliegue en IIS",
    ],
    results: [
      {
        value: "7",
        label: "Formatos deportivos en Excel",
        detail: "Plantillas oficiales generadas dinámicamente con ClosedXML",
      },
      {
        value: "8",
        label: "Formatos culturales en Word",
        detail: "Documentos institucionales ensamblados con OpenXML SDK",
      },
      {
        value: "PDF",
        label: "Generación documental backend",
        detail: "Conversión automatizada mediante procesos externos e impresión",
      },
      {
        value: "21",
        label: "Commits directos atribuibles",
        detail: "Contribución verificable en el repositorio colaborativo",
      },
    ],
    architectureNodes: [
      {
        layer: "Módulo MVC de Fichas Técnicas",
        stack: "ASP.NET Core MVC · .NET 10 · C# · Compatibilidad IIS",
        responsibility:
          "Gestión de fichas técnicas por disciplina y rama, adjuntos, aislamiento por universidad y controles de exportación.",
      },
      {
        layer: "Persistencia Dual & Modelo EAV",
        stack: "SQL Server · Entity Framework Core · Dapper",
        responsibility:
          "Consultas multi-tabla de alto rendimiento y esquema Entity-Attribute-Value para campos dinámicos según disciplina.",
      },
      {
        layer: "Pipeline de Generación Documental",
        stack: "ClosedXML (7 Excel) · OpenXML SDK (8 Word) · LibreOffice / Playwright",
        responsibility:
          "Inyección sobre plantillas institucionales deportivas y culturales y conversión automatizada a PDF en servidor.",
      },
    ],
    visuals: [
      {
        id: "utyp-fichas-desktop",
        title: "Módulo de Fichas Técnicas & Campos Dinámicos EAV",
        caption:
          "Espacio reservado para captura real del módulo de Fichas Técnicas en el Sistema UTyP 2026.",
        device: "desktop",
        src: null,
        expectedPath: "/images/work/utyp-2026/fichas-tecnicas.webp",
        blueprintSpec: {
          headerLabel: "UTyP 2026 // MÓDULO DE FICHAS TÉCNICAS (.NET 10 MVC)",
          modules: [
            "Filtro por Universidad, Disciplina y Rama",
            "Motor de Campos Dinámicos (Patrón EAV)",
            "Persistencia Dual: EF Core + Dapper SQL Server",
            "Gestión de Archivos Adjuntos & Aislamiento Multi-Universidad",
          ],
          telemetry: "21 COMMITS DIRECTOS · COMPATIBLE CON IIS",
        },
      },
      {
        id: "utyp-document-engine",
        title: "Motor Documental: 7 Formatos Excel, 8 Word & Conversión PDF",
        caption:
          "Espacio reservado para muestra real de los formatos deportivos (Excel), culturales (Word) y PDFs generados en backend.",
        device: "document",
        src: null,
        expectedPath: "/images/work/utyp-2026/documentos-generados.webp",
        blueprintSpec: {
          headerLabel: "DOCUMENT AUTOMATION PIPELINE // BACKEND EXPORT",
          modules: [
            "ClosedXML → 7 Formatos Deportivos (.xlsx)",
            "OpenXML SDK → 8 Formatos Culturales (.docx)",
            "Procesos Externos (LibreOffice / Playwright) → PDF Final",
          ],
          telemetry: "15 PLANTILLAS OFICIALES AUTOMATIZADAS",
        },
      },
    ],
  },
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return projectsData.find((project) => project.slug === slug);
}
