export interface LanguageSkill {
  language: string;
  level: string;
}

export interface SocialLinkSlot {
  id: "linkedin" | "github";
  label: string;
  url: string | null;
  placeholderLabel: string;
}

export interface CvDocumentSlot {
  label: string;
  path: string;
  available: boolean;
  placeholderNote: string;
}

export interface ProfileData {
  fullName: string;
  shortName: string;
  heroFirstName: string;
  heroLastName: string;
  location: string;
  shortLocation: string;
  coordinates: string;
  profession: string;
  heroRoles: string[];
  heroManifesto: [string, string];
  availability: string;
  email: string;
  phone: string;
  languages: LanguageSkill[];
  summaryParagraphs: string[];
  aboutParagraphs: string[];
  portraitAsset: {
    src: string | null;
    alt: string;
    expectedPath: string;
  };
  socials: SocialLinkSlot[];
  cv: CvDocumentSlot;
  seo: {
    title: string;
    description: string;
    siteUrl: string;
  };
}

export interface ProjectMetric {
  value: string;
  label: string;
  detail: string;
}

export interface ProjectTechGroup {
  category: string;
  items: string[];
}

export interface ProjectVisualShot {
  id: string;
  title: string;
  caption: string;
  device: "desktop" | "mobile" | "document";
  src: string | null;
  expectedPath: string;
  blueprintSpec: {
    headerLabel: string;
    modules: string[];
    telemetry: string;
  };
}

export interface ProjectItem {
  index: string;
  slug: "zynvit" | "plus-perfume" | "utyp-2026";
  title: string;
  category: string;
  shortCategory: string;
  role: string;
  status: string;
  isLive: boolean;
  liveUrl?: string;
  isCollaborative: boolean;
  collaborationNotice?: string;
  description: string;
  editorialLead: string;
  features: string[];
  techGroups: ProjectTechGroup[];
  highlightTags: string[];
  challenges: string[];
  results: ProjectMetric[];
  architectureNodes: {
    layer: string;
    stack: string;
    responsibility: string;
  }[];
  visuals: ProjectVisualShot[];
}

export interface ExpertiseSubgroup {
  heading: string;
  badge: string;
  items: string[];
}

export interface ExpertiseArea {
  index: string;
  id: string;
  title: string;
  subtitle: string;
  description: string;
  editorialNote?: string;
  technologies: string[];
  subgroups?: ExpertiseSubgroup[];
}

export interface ExperienceEntry {
  id: string;
  company: string;
  role: string;
  period: string;
  isPendingPeriod?: boolean;
  description: string;
  tags: string[];
}

export interface EducationEntry {
  id: string;
  degree: string;
  institution: string;
  period: string;
  status?: string;
}

export interface CertificationEntry {
  id: string;
  index: string;
  title: string;
  issuer: string;
  focus: string;
  imageSrc: string | null;
  expectedPath: string;
}

export type PlaygroundCategory =
  | "Todos"
  | "AI Agents & MCP"
  | "Multi-Agent & Automation"
  | "Local AI"
  | "Creative & Interactive UI";

export interface PlaygroundExperiment {
  id: string;
  index: string;
  title: string;
  category: Exclude<PlaygroundCategory, "Todos">;
  status: "Coming soon";
  summary: string;
  stack: string[];
  span?: "wide" | "standard";
}
