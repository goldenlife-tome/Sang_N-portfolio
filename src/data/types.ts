export interface AssetRef {
  path: string
  alt: string
  caption: string
}

export interface ProjectEvidence {
  type: 'company-or-product-reported' | 'employment-experience' | 'user-reported-achievement'
  label: string
  reviewStatus: string
  reviewRequirement: string
}

export interface ProjectDemo {
  name: string
  kind: string
}

export interface Project {
  id: string
  title: string
  subtitle: string
  category: string
  secondaryCategories: string[]
  route: string
  contentFile: string
  summary: string
  accent: string
  technologies: string[]
  capabilityTags: string[]
  company: string | null
  client: string | null
  role: string | null
  evidence: ProjectEvidence
  reportedOutcome: string
  sourceLinks: string[]
  hero: AssetRef
  architecture: AssetRef
  demo: ProjectDemo | null
  featuredOrder: number | null
}

export interface Foundation {
  id: string
  name: string
  color: string
  skills: string[]
}

export interface ConnectingCapability {
  id: string
  name: string
  color: string
  skills: string[]
}

export interface ExpertiseData {
  heading: string
  title: string
  description: string
  scope: string
  foundations: Foundation[]
  connectingCapabilities: ConnectingCapability[]
}

export interface SiteMapPage {
  title: string
  path: string
  description: string
  projectId?: string
  reviewStatus?: string
}

export interface SiteMap {
  pageCount: number
  status: string
  pages: SiteMapPage[]
}

export interface CaseSection {
  heading: string
  paragraphs: string[]
  bullets: string[]
  numbered: string[]
}

export interface CaseStudy {
  id: string
  title: string
  subtitle: string
  evidenceLine: string
  category: string
  company: string | null
  client: string | null
  sections: CaseSection[]
  sourceLinks: { url: string; context: string | null }[]
}

export type CaseBlock =
  | { kind: 'paragraph'; text: string }
  | { kind: 'bullets'; items: string[] }
  | { kind: 'numbered'; items: string[] }

export interface EmploymentRole {
  title: string
  org: string
  dates: string
  description: string[]
}

export interface Achievement {
  metric: string
  label: string
  detail: string
}
