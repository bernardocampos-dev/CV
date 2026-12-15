import type {
  PlaygroundCategory,
  PlaygroundExperiment,
} from "@/types/portfolio";

export const playgroundCategories: PlaygroundCategory[] = [
  "Todos",
  "AI Agents & MCP",
  "Multi-Agent & Automation",
  "Local AI",
  "Creative & Interactive UI",
];

/**
 * Sistema extensible de Playground:
 * Para publicar un nuevo experimento basta con añadir un objeto a este arreglo
 * sin modificar el layout ni los componentes visuales de la sección.
 */
export const playgroundExperiments: PlaygroundExperiment[] = [
  {
    id: "mcp-tooling-bridge",
    index: "EXP-01",
    title: "Integración de Agentes vía Model Context Protocol (MCP)",
    category: "AI Agents & MCP",
    status: "Coming soon",
    summary:
      "Exploración de conectores MCP para que agentes de IA consulten y operen herramientas externas (como flujos de diseño e insights operativos) bajo permisos acotados.",
    stack: ["MCP", "TypeScript", "Claude / Gemini", "Tool Calling"],
    span: "wide",
  },
  {
    id: "langgraph-multiagent-lab",
    index: "EXP-02",
    title: "Orquestación Multiagente con Estado en LangGraph",
    category: "Multi-Agent & Automation",
    status: "Coming soon",
    summary:
      "Laboratorio de grafos de ejecución con memoria, enrutamiento condicional y supervisión humana para coordinar agentes especializados.",
    stack: ["LangGraph", "OpenAI / Claude", "State Graphs"],
    span: "standard",
  },
  {
    id: "n8n-event-automations",
    index: "EXP-03",
    title: "Pipelines de Automatización Técnica con n8n",
    category: "Multi-Agent & Automation",
    status: "Coming soon",
    summary:
      "Prototipos de flujos automatizados que combinan webhooks, validación de datos, llamadas a APIs y nodos asistidos por LLM.",
    stack: ["n8n", "Webhooks", "REST APIs", "AI Workflows"],
    span: "standard",
  },
  {
    id: "ollama-local-inference",
    index: "EXP-04",
    title: "Inferencia Privada y Modelos Locales con Ollama",
    category: "Local AI",
    status: "Coming soon",
    summary:
      "Pruebas de latencia, prompts estructurados y ejecución local de modelos abiertos orientadas a privacidad de datos y desarrollo offline.",
    stack: ["Ollama", "Local LLMs", "JSON Outputs"],
    span: "standard",
  },
  {
    id: "interactive-interfaces-creative-code",
    index: "EXP-05",
    title: "Interfaces Interactivas, Visualizaciones & Creative Coding",
    category: "Creative & Interactive UI",
    status: "Coming soon",
    summary:
      "Estudios visuales en Canvas 2D, microinteracciones tipográficas, visualizaciones de topologías de datos y prototipos de interfaz.",
    stack: ["Canvas API", "GSAP", "TypeScript", "UI Prototyping"],
    span: "wide",
  },
];
