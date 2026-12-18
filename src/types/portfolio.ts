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

export type ProjectCategory = 'ml-dl' | 'systems-web' | 'algorithms'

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
  description: string
  technologies: string[]
  githubUrl: string
  liveDemoUrl?: string
  screenshot?: ProjectScreenshot
}

export interface FeaturedProject extends Project {
  contribution: string
  gallery: ProjectScreenshot[]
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
