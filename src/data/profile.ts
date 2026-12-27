/**
 * All site copy lives in this file.
 * Edit the values below, then save. The page reads only from here.
 *
 * Placeholders are marked with `placeholder: true` or a comment that starts
 * with PLACEHOLDER. Replace those before you share the site widely.
 */

export type SocialLink = {
  label: string
  href: string
}

export type ExperienceItem = {
  role: string
  org: string
  location?: string
  period?: string
  summary: string
  highlights: string[]
  placeholder?: boolean
}

export type ProjectItem = {
  name: string
  kind: 'product' | 'opensource'
  summary: string
  tags: string[]
  href?: string
  note?: string
  placeholder?: boolean
}

export type EducationItem = {
  school: string
  credential: string
  period: string
  detail?: string
}

export type SkillGroup = {
  label: string
  items: string[]
}

export const profile = {
  name: 'Krishna Pal Deora',
  shortName: 'Krishna',
  role: 'AI Engineer',
  headline:
    'AI Engineer building production Voice AI and enterprise AI for India',
  location: 'Mumbai',
  origin: 'Sirohi, Rajasthan',
  yearsExperience: '3.5+',
  availability: 'Building production AI at Reliance Intelligence',

  links: {
    github: 'https://github.com/krishnapalS',
    linkedin: 'https://www.linkedin.com/in/krishna-pal-deora-b4542b171',
    x: 'https://x.com/deorakp1',
  } satisfies Record<string, string>,

  /**
   * PLACEHOLDER: add a public email if you want it on the Contact section.
   * Leave as null to hide the email link. Contact is links only; there is no form.
   */
  email: null as string | null,

  /**
   * PLACEHOLDER: add a resume URL (PDF or hosted page) to show a Resume link.
   * Leave as null to hide it.
   */
  resumeUrl: null as string | null,

  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Work' },
    { id: 'education', label: 'Education' },
    { id: 'skills', label: 'Skills' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About',
    title: 'Production AI, shipped for Indian languages and Indian businesses.',
    paragraphs: [
      'I am an AI Engineer at Reliance Intelligence / Reliance Enterprise Intelligence (Jio Platforms) in Mumbai. I build production AI systems: Indic-language Voice AI on the Voice Stack, and the enterprise products Vyapar Sarthak and GST Sarthak.',
      'Vyapar Sarthak and GST Sarthak were showcased at India Mobile Congress (IMC) 2026. I also lead the AI roadmap for JioSign.',
      'I have 3.5+ years of experience, including an internship at Microsoft. I studied Integrated M.Tech in Mathematics & Computing at IIT (ISM) Dhanbad, and I am from Sirohi, Rajasthan.',
    ],
    interests: [
      'LLMs',
      'Agentic AI',
      'Voice AI',
      'AI research and new models',
      'AI tools for productivity',
    ],
  },

  experience: [
    {
      role: 'AI Engineer',
      org: 'Reliance Intelligence / Reliance Enterprise Intelligence (Jio Platforms)',
      location: 'Mumbai',
      period: 'Current',
      summary:
        'Building production AI systems for voice and enterprise use in India.',
      highlights: [
        'Indic-language Voice AI on the Voice Stack.',
        'Enterprise AI products Vyapar Sarthak and GST Sarthak, showcased at India Mobile Congress (IMC) 2026.',
        'Leads the AI roadmap for JioSign.',
      ],
    },
    {
      role: 'Intern',
      org: 'Microsoft',
      summary: 'Previously interned at Microsoft.',
      highlights: [
        // PLACEHOLDER: add the team, dates, and internship work as separate lines.
      ],
      placeholder: true,
    },
  ] satisfies ExperienceItem[],

  projectsIntro: {
    eyebrow: 'Work',
    title: 'What I build',
    lead: 'Production systems first, then selected public GitHub repositories.',
  },

  projects: [
    {
      name: 'Voice Stack',
      kind: 'product',
      summary:
        'Indic-language Voice AI built as a production system at Reliance Intelligence.',
      tags: ['Voice AI', 'Indic languages', 'Production'],
      note: 'Reliance Intelligence',
    },
    {
      name: 'Vyapar Sarthak',
      kind: 'product',
      summary:
        'Enterprise AI product, showcased at India Mobile Congress (IMC) 2026.',
      tags: ['Enterprise AI', 'IMC 2026'],
      note: 'Reliance Intelligence',
    },
    {
      name: 'GST Sarthak',
      kind: 'product',
      summary:
        'Enterprise AI product, showcased at India Mobile Congress (IMC) 2026.',
      tags: ['Enterprise AI', 'IMC 2026'],
      note: 'Reliance Intelligence',
    },
    {
      name: 'JioSign',
      kind: 'product',
      summary: 'I lead the AI roadmap for JioSign.',
      tags: ['AI roadmap', 'Enterprise'],
      note: 'Jio Platforms',
    },
    {
      name: 'GIFT City Ops Assistant',
      kind: 'opensource',
      summary:
        'Local tool-using assistant for GIFT City facility operations. The model runs on CPU through Ollama.',
      tags: ['Agentic AI', 'Python', 'Ollama'],
      href: 'https://github.com/krishnapalS/gift-ops-assistant',
    },
    {
      name: 'Multimodal Integrity Engine',
      kind: 'opensource',
      summary:
        'Multimodal submission integrity and plagiarism detection across PDF, DOCX, and MP4, with explainable audit reports.',
      tags: ['Python', 'Embeddings', 'Audit'],
      href: 'https://github.com/krishnapalS/multimodal-integrity-engine',
    },
    {
      name: 'Flink Migration Workbench',
      kind: 'opensource',
      summary:
        'Compiler-style design for moving ETL jobs to Apache Flink, with a deterministic proof of concept and a local Flink runtime check.',
      tags: ['Python', 'Apache Flink', 'Design'],
      href: 'https://github.com/krishnapalS/flink-migration-workbench',
    },
    {
      name: 'AI News from X',
      kind: 'opensource',
      summary:
        'Automation that fetches recent AI posts from X and emails a digest with short summaries and links to the original posts.',
      tags: ['Python', 'Automation', 'X API'],
      href: 'https://github.com/krishnapalS/AI-News-from-X',
    },
    {
      name: 'Pathology image analysis',
      kind: 'opensource',
      summary:
        'Analysis of lung cancer pathology images to discover tumor shape and boundary features that predict survival outcome.',
      tags: ['Python', 'CNN', 'Medical imaging'],
      href: 'https://github.com/krishnapalS/pathology-images-analysis-using-CNN',
    },
    {
      name: 'Human pose estimation with ShelfNet',
      kind: 'opensource',
      summary:
        'Study of ShelfNet for human pose estimation, reporting 74.6 mAP and 127 FPS on MS COCO Keypoints.',
      tags: ['Python', 'Computer vision'],
      href: 'https://github.com/krishnapalS/Human-Pose-Estimation-using-ShelfNet',
    },
    /**
     * PLACEHOLDER: add more projects here, or replace any open-source card.
     * Keep `kind: 'product'` for work systems and `kind: 'opensource'` for GitHub.
     */
  ] satisfies ProjectItem[],

  education: [
    {
      school: 'IIT (ISM) Dhanbad',
      credential: 'Integrated M.Tech, Mathematics & Computing',
      period: '2018 – 2023',
    },
  ] satisfies EducationItem[],

  skillsIntro: {
    eyebrow: 'Skills',
    title: 'What I work with.',
    lead: 'Current focus, plus languages and tools that show up in public GitHub work.',
  },

  skills: [
    {
      label: 'Focus',
      items: [
        'LLMs',
        'Agentic AI',
        'Voice AI',
        'Indic languages',
        'Enterprise AI',
        'AI research and new models',
        'AI tools for productivity',
      ],
    },
    {
      label: 'Languages',
      items: ['Python', 'TypeScript', 'Java'],
    },
    {
      label: 'From public repositories',
      items: [
        'PyTorch',
        'Computer vision',
        'Ollama',
        'Embeddings',
        'Apache Flink',
      ],
    },
    /**
     * PLACEHOLDER: add a group, for example frameworks you use at work,
     * once you want those listed on the site.
     */
  ] satisfies SkillGroup[],

  contact: {
    eyebrow: 'Contact',
    title: 'Find me on GitHub, LinkedIn, and X.',
    lead: 'No form here. These links go straight to the profiles.',
  },

  footerNote: 'AI Engineer · Mumbai',
} as const

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'X', href: profile.links.x },
]
