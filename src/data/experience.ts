import type { ExperienceEntry } from '../types/portfolio'
import { deepnetLabAffiliation } from './research'

export const researchExperience: ExperienceEntry[] = [
  {
    role: 'Undergraduate Research Assistant',
    organization: deepnetLabAffiliation.name,
    organizationUrl: deepnetLabAffiliation.websiteUrl,
    profileUrl: deepnetLabAffiliation.researcherProfileUrl,
    profileLabel: 'View Researcher Profile',
    status: 'Aug 2026 – Present',
    summary:
      'I work on machine learning and deep learning research, focusing on experimental design, model evaluation, and computer vision applications.',
  },
]
