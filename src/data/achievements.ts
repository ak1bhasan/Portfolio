import type { AchievementRecord, TrainingItem } from '../types/portfolio'

export const flagshipHonors: AchievementRecord[] = [
  {
    id: 'ai-builders-hackathon-2026',
    date: 'Dec 2026',
    kind: 'Selection',
    title: 'Metropolitan University Inter-University AI Builders Hackathon 2026',
    organization: 'Team Insomiacs · Metropolitan University, Bangladesh',
    summary:
      'Selected among 50 teams from more than 270 registered teams.',
  },
  {
    id: 'vc-scholarship-2026',
    date: 'May 2026',
    kind: 'Award',
    title: "Vice Chancellor's Scholarship",
    organization: 'Metropolitan University, Bangladesh',
    summary:
      'Awarded for academic performance in Computer Science and Engineering.',
  },
]

export const supportingActivities: AchievementRecord[] = [
  {
    id: 'murs-workshops-2025-2026',
    date: 'Nov 2025 – Feb 2026',
    kind: 'Workshops',
    title: 'Research Methodology & Academic Writing Workshops',
    organization: 'Metropolitan University Research Society (MURS)',
    summary:
      'Attended three workshops covering research methods, literature reviews and graduate study preparation.',
    subItems: [
      {
        title: 'Research 360°: A Complete Guide for Students and Early Researchers',
        date: 'Feb 2026',
      },
      {
        title: 'Innovation Through Research: A Pathway to Higher Education and Scholarships',
        date: 'Jan 2026',
      },
      {
        title: 'Masterclass on Fundamentals of Research',
        date: 'Nov 2025',
      },
    ],
  },
  {
    id: 'mudru-appreciation-2025',
    date: 'Oct 2025',
    kind: 'Appreciation',
    title: 'MUDRU Certificate of Appreciation',
    organization: 'Metropolitan University Disaster Response Unit (MUDRU)',
    summary:
      'Volunteered in flood relief and community support efforts.',
  },
  {
    id: 'imupc-2025',
    date: 'Jun 2025',
    kind: 'Participation',
    title: 'Intra Metropolitan University Programming Contest (IMUPC)',
    organization: 'Metropolitan University, Bangladesh',
    summary:
      'Participated in the university’s algorithmic programming contest.',
  },
]

export const trainingItems: TrainingItem[] = [
  {
    title: 'Intermediate Python',
    issuer: 'DataCamp',
    date: 'Feb 2026',
  },
  {
    title: 'Intermediate SQL',
    issuer: 'DataCamp',
    date: 'Nov 2025',
  },
  {
    title: 'Introduction to Python',
    issuer: 'DataCamp',
    date: 'Nov 2025',
  },
  {
    title: 'Introduction to SQL',
    issuer: 'DataCamp',
    date: 'Nov 2025',
  },
  {
    title: 'Data Structure & Algorithm with C++ and Python Bootcamp',
    issuer: 'bongoDev',
    date: 'Jan 2024',
  },
  {
    title: 'Web Development Bootcamp',
    issuer: 'bongoDev',
    date: 'Jan 2024',
  },
]
