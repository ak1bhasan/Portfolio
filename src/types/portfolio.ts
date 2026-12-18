export interface Profile {
  name: string
  shortName: string
  email: string
  githubUrl: string
  linkedinUrl: string
  location: string
  resumeUrl: string
  resumeIsPlaceholder: boolean
  avatarUrl: string
}

export type ProjectCategory = 'ml-dl' | 'software' | 'algorithms'

export interface ProjectScreenshot {
  src: string
  alt: string
  width: number
  height: number
  label?: string
  caption: string
}

export interface Project {
  id: string
  name: string
  category: ProjectCategory
  label: string
  resultHighlight?: string
  description: string
  technologies: string[]
  githubUrl: string
  liveDemoUrl?: string
  caseStudyPath?: string
  screenshot?: ProjectScreenshot
}

export interface FeaturedProject extends Project {
  caseStudySlug: string
  caseStudyPath: string
  gallery: ProjectScreenshot[]
  galleryTone?: 'light' | 'dark'
}

export interface CaseStudyTechGroup {
  layer: string
  items: string[]
}

export interface CaseStudyChallenge {
  title: string
  challenge: string
  solution: string
}

export interface CaseStudyDecision {
  title: string
  detail: string
}

export interface CaseStudy {
  slug: string
  path: string
  name: string
  subtitle: string
  label: string
  projectType: string
  role: string
  overview: string
  metaDescription: string
  problem: string[]
  gallery: ProjectScreenshot[]
  galleryTone?: 'light' | 'dark'
  keyFeatures: { group: string; items: string[] }[]
  architecture: {
    summary: string
    diagram: string
    layers: { name: string; detail: string }[]
  }
  techStack: CaseStudyTechGroup[]
  contributions: {
    intro: string
    teamScope?: string[]
    personal: string[]
  }
  challenges: CaseStudyChallenge[]
  decisions: CaseStudyDecision[]
  limitations: string[]
  futureImprovements: string[]
  githubUrl: string
  liveDemoUrl?: string
}

export type CourseworkRepo = Pick<Project, 'name' | 'description' | 'technologies' | 'githubUrl'>

export interface CpPlatform {
  name: string
  handle: string
  url: string
  note: string
}

export interface ExperienceEntry {
  role: string
  organization: string
  organizationUrl?: string
  profileUrl?: string
  profileLabel?: string
  status: string
  summary: string
}

export interface EducationEntry {
  degree: string
  institution: string
  institutionUrl: string
  location: string
  status: string
}

export interface AchievementRecord {
  id: string
  date: string
  kind: 'Award' | 'Selection' | 'Workshops' | 'Appreciation' | 'Participation'
  title: string
  organization: string
  summary: string
  subItems?: { title: string; date: string }[]
}

export interface TrainingItem {
  title: string
  issuer: string
  date: string
}

export type ResearchStageStatus =
  | 'Initial preparation completed'
  | 'Initial experiments completed'
  | 'Initial evaluation completed'
  | 'Ongoing'
  | 'Planned'

export interface ResearchStage {
  name: string
  status: ResearchStageStatus
  phase: 'completed-initial' | 'ongoing' | 'planned'
  summary: string
}

export interface ResearchArchitectureFamily {
  name: string
  role: string
}

export interface ResearchEvaluationCriterion {
  name: string
  purpose: string
}

export interface ResearchOutput {
  id: string
  type: 'Paper' | 'Preprint' | 'Conference' | 'Poster' | 'Repository'
  title: string
  venue?: string
  year?: string
  url?: string
  doi?: string
}

export interface ResearchAffiliation {
  name: string
  websiteUrl: string
  researcherProfileUrl: string
}

export interface ResearchStudy {
  slug: string
  path: string
  eyebrow: string
  title: string
  statusLabel: string
  affiliation: ResearchAffiliation
  role: string
  domains: string[]
  homepageDescription: string
  homepageSupporting: string
  metaDescription: string
  summary: string
  motivation: string[]
  questions: string[]
  methodologyIntro: string
  methodologyStages: ResearchStage[]
  architecturesIntro: string
  architectures: ResearchArchitectureFamily[]
  fusionIntro: string
  fusionPoints: { title: string; detail: string }[]
  evaluationIntro: string
  evaluationValidationNote: string
  evaluationCriteria: ResearchEvaluationCriterion[]
  interpretability: {
    summary: string[]
    diagram: ProjectScreenshot
  }
  contributionsIntro: string
  contributions: string[]
  statusDisclosure: string
  currentActivities: string[]
  futureObjectives: string[]
  outputs: ResearchOutput[]
}
