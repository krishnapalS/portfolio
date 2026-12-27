/**
 * All site copy lives in this file.
 * Edit the values below, then save. The page reads only from here.
 *
 * Facts come from the 1 Dec 2026 AI Engineer one-pager and the GitHub profile
 * README, with education, achievements, and resume projects checked against
 * the other resumes. Do not add claims that those sources do not support.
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
}

export type ProjectItem = {
  name: string
  kind: 'product' | 'opensource'
  summary: string
  tags: string[]
  href?: string
  note?: string
}

export type EducationItem = {
  school: string
  credential: string
  period: string
  detail?: string
  note?: string
}

export type SkillGroup = {
  label: string
  items: string[]
}

export type AchievementItem = {
  title: string
  detail: string
}

export const profile = {
  name: 'Krishna Pal Deora',
  shortName: 'Krishna',
  role: 'Agentic AI Engineer',
  headline:
    'Agentic AI Engineer building production AI products at Reliance Intelligence',
  location: 'Mumbai, India',
  yearsExperience: '3.5+',
  availability: 'Building JioMemo at Reliance Intelligence',
  educationHighlight: 'IIT Dhanbad · B.Tech + M.Tech, Mathematics & Computing',

  links: {
    github: 'https://github.com/krishnapalS',
    linkedin: 'https://www.linkedin.com/in/krishna-pal-deora-b4542b171',
    x: 'https://x.com/deorakp1',
    whatsapp: 'https://wa.me/919102791121',
    phone: 'tel:+919102791121',
  } satisfies Record<string, string>,

  email: 'krishna.pal.deora.sde@gmail.com',
  phoneDisplay: '+91 91027 91121',

  resumeUrl: 'https://drive.google.com/file/d/1ie6yME5-QobmsoJOK08_ew1cDTmS4Gey/view?usp=drivesdk',

  nav: [
    { id: 'about', label: 'About' },
    { id: 'experience', label: 'Experience' },
    { id: 'projects', label: 'Projects' },
    { id: 'skills', label: 'Skills' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'contact', label: 'Contact' },
  ],

  about: {
    eyebrow: 'About',
    title: 'Production AI products, from agentic systems to Indic voice.',
    paragraphs: [
      'I am an Agentic AI Engineer at Reliance Intelligence in Mumbai, India, part of Jio Platforms. I have 3.5+ years of experience building production AI products. I am currently building JioMemo, an on-prem enterprise AI meeting companion on a sovereign Indic STT, LLM, and MCP stack, showcased at India Mobile Congress 2026.',
      'Before this role I was a Software Development Engineer, from SDE-I to SDE-III, at Jio Platforms from August 2023 to June 2026, working on JioVCIP and JioSign. I previously interned at Microsoft on Azure Cloud + AI.',
      'I studied B.Tech + M.Tech (Dual Degree, 5 years), Mathematics & Computing at IIT Dhanbad, 2018–2023, with 8.12 CGPA, and a background in applied machine learning and computer vision research. I am based in Mumbai, India.',
    ],
    interests: [
      'Agentic AI',
      'LLM products',
      'Indic voice interfaces',
      'Data science',
      'AI research',
    ],
  },

  experience: [
    {
      role: 'Agentic AI Engineer',
      org: 'Reliance Intelligence',
      location: 'Mumbai, India',
      period: 'Jul 2026 – Present',
      summary:
        'Part of Jio Platforms Limited. Building JioMemo, an on-prem enterprise AI meeting companion.',
      highlights: [
        'JioMemo participates in meetings instead of only recording them. It runs on the customer’s infrastructure with Jio AI Foundry STT and LLM models on Reliance GPUs, with no third-party SaaS or public LLM APIs. Showcased at IMC 2026.',
        'An agent surfaces context from past meetings and flags open action items live. An MCP server exposes meeting memory to other AI agents, with Azure DevOps work-item creation and Teams recap push.',
        'Searchable meeting memory answers questions across the full meeting history, with each answer cited to meeting, speaker, and timestamp. Private in-call Q&A is included.',
        'Live transcription covers English, Hindi, Hinglish, and 12+ Indic languages, including mid-sentence code-switching with language-aware STT model routing. Quick Capture turns spoken notes into structured action items.',
        'An auto-join bot covers Teams, Zoom, and Google Meet with corporate SSO, on Docker microservices. Stack: Python, TypeScript, Playwright, MCP, and STT/LLM pipelines.',
      ],
    },
    {
      role: 'Software Development Engineer I to III',
      org: 'Jio Platforms Limited',
      period: 'Aug 2023 – Jun 2026',
      summary:
        'Progressed from SDE-I on JioVCIP video-KYC to SDE-II and SDE-III on JioSign.',
      highlights: [
        'SDE-III, JioSign (Dec 2025 – Jun 2026): owned design and reliability of digital signing and identity services for 25M+ users, at 4M+ requests/day and 99.95% availability. Cut p99 latency 38% and reached 2.4x peak throughput. Added LLM document understanding, RAG, and agentic workflows with LangGraph and MCP. Mentored 5 engineers.',
        'SDE-II, JioSign (Sep 2024 – Dec 2025): full-stack features at 800K+ daily transactions. Cut retrieval time 55% and infra cost 22%. Onboarded 12+ FinTech and enterprise partners.',
        'SDE-I, JioVCIP video-KYC (Aug 2023 – Aug 2024): onboarded 1M+ customers across 7+ financial institutions. Cut p95 retrieval 46% and reached 1.8x API throughput. Star Performer.',
      ],
    },
    {
      role: 'Software Developer',
      org: 'DePronto Infotech',
      period: 'Jan 2023 – Mar 2023',
      summary:
        'Built Java Spring Boot microservices and a React single-page application, with unit and integration tests.',
      highlights: [],
    },
    {
      role: 'Software Engineering Intern',
      org: 'Microsoft, Azure Cloud + AI',
      period: 'May 2022 – Jul 2022',
      summary:
        'Owned Active-Active disaster recovery for the Azure Data Lake production environment.',
      highlights: [
        'Worked with Databricks and Spark. Achieved 100% output parity across 50+ pipelines, and raised availability from 99.5% to 99.95%.',
      ],
    },
    {
      role: 'Engage Mentorship',
      org: 'Microsoft',
      period: 'Jun 2021 – Jul 2021',
      summary:
        'Built a Microsoft Teams prototype with authentication, chat, video calls, and team workspaces.',
      highlights: [
        'Real-time messaging used WebRTC and WebSockets. Stack: React, Node.js, WebRTC, and MongoDB.',
      ],
    },
    {
      role: 'Machine Learning Engineer Intern',
      org: 'CogAi',
      period: 'Oct 2020 – Mar 2021',
      summary:
        'Built NLP and computer-vision models in PyTorch and TensorFlow.',
      highlights: [
        'End-to-end ML pipelines made experimentation 35% faster. 40+ experiments lifted baseline F1 by 11 points.',
      ],
    },
    {
      role: 'Computer Vision Researcher',
      org: 'In-Med Prognostics',
      period: 'Aug 2020 – Sep 2020',
      summary:
        'Built CNN models with ResNet, U-Net, and EfficientNet for disease detection on X-ray and CT.',
      highlights: [
        'Reached 91% accuracy and 0.89 F1. AUROC moved from 0.81 to 0.93 across 60+ tracked experiments. Contributed to a draft technical report on clinical decision support.',
      ],
    },
    {
      role: 'Summer Research Intern',
      org: 'IIIT Allahabad, Centre for Cognitive Computing',
      period: 'May 2020 – Jul 2020',
      summary:
        'Researched automatic COVID-19 detection from chest X-ray and CT images with deep CNNs.',
      highlights: [
        'Benchmarked VGG16, ResNet50, InceptionV3, and Xception with transfer learning over 500 epochs. Best results were 96% accuracy on X-ray with InceptionV3 and 95% on CT with Xception, 13 and 15 points above the ResNet50 baseline.',
        'Wrote the project report and received a mentor recommendation for research aptitude.',
      ],
    },
    {
      role: 'Machine Learning Developer Intern',
      org: 'Data-stats',
      period: 'May 2020 – Jun 2020',
      summary:
        'Built XGBoost, Random Forest, and LSTM models for classification, regression, and time-series forecasting.',
      highlights: [
        'Models reached up to 89% accuracy on datasets with 500K+ records.',
      ],
    },
  ] satisfies ExperienceItem[],

  projectsIntro: {
    eyebrow: 'Projects',
    title: 'What I build',
    lead: 'Work products first, then pinned and notable GitHub repositories and resume projects.',
  },

  projects: [
    {
      name: 'JioMemo',
      kind: 'product',
      summary:
        'On-prem enterprise AI meeting companion that joins Teams, Zoom, and Google Meet, transcribes English, Hindi, Hinglish, and 12+ Indic languages, and keeps a searchable meeting memory with cited answers. Showcased at India Mobile Congress 2026.',
      tags: ['Python', 'TypeScript', 'MCP', 'STT', 'LLM'],
      note: 'Reliance Intelligence',
    },
    {
      name: 'Indic Voice Stack',
      kind: 'product',
      summary:
        'Sovereign speech and language stack for Indian languages. Live transcription covers English, Hindi, Hinglish, and 12+ Indic languages, with language-aware model routing when speakers switch languages mid-sentence. Shown with the Voice Stack work at IMC 2026.',
      tags: ['STT', 'TTS', 'LLM', 'Indic languages'],
      note: 'Reliance Intelligence',
    },
    {
      name: 'JioSign',
      kind: 'product',
      summary:
        'Digital signing and identity platform. Work spanned the Java and Spring Boot backend and the React frontend, then design and reliability for core signing services, plus LLM document understanding, RAG, and agentic workflows.',
      tags: ['Java', 'Spring Boot', 'React', 'Kafka', 'Redis'],
      note: 'Jio Platforms',
      href: 'https://www.jiosign.com',
    },
    {
      name: 'JioVCIP',
      kind: 'product',
      summary:
        'Video-based customer identification for financial onboarding. Built the Angular and TypeScript flows and the Java APIs behind partner integrations for FinTech institutions.',
      tags: ['Angular', 'TypeScript', 'Java', 'MySQL'],
      note: 'Jio Platforms',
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
        'ShelfNet for human pose estimation, reporting 74.6 mAP and 127 FPS on MS COCO Keypoints.',
      tags: ['Python', 'Computer vision'],
      href: 'https://github.com/krishnapalS/Human-Pose-Estimation-using-ShelfNet',
    },
    {
      name: 'Movie Recommender System',
      kind: 'opensource',
      summary:
        'Web-based user-item movie recommendation engine using collaborative filtering and matrix factorization.',
      tags: ['Python', 'Collaborative filtering'],
      href: 'https://github.com/krishnapalS/Movie-Recommender-System',
    },
    {
      name: 'TeamUp video chat',
      kind: 'opensource',
      summary: 'Pinned GitHub repository for a video chat website.',
      tags: ['JavaScript'],
      href: 'https://github.com/krishnapalS/TeamUp-video-chat-website',
    },
    {
      name: 'Random Forest Classification',
      kind: 'opensource',
      summary:
        'Pinned GitHub repository for random forest classification.',
      tags: ['Python', 'Machine learning'],
      href: 'https://github.com/krishnapalS/Random-Forest-Classification',
    },
    {
      name: 'Hairstyle segmentation',
      kind: 'opensource',
      summary: 'PyTorch semantic segmentation implemented with Figaro-1k.',
      tags: ['Python', 'PyTorch'],
      href: 'https://github.com/krishnapalS/Hairstyle-segmentation-using-Pytorch',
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
      tags: ['Python', 'Audit'],
      href: 'https://github.com/krishnapalS/multimodal-integrity-engine',
    },
    {
      name: 'Flink Migration Workbench',
      kind: 'opensource',
      summary:
        'Compiler-style design for moving ETL jobs to Apache Flink, with a deterministic proof of concept and Flink runtime validation.',
      tags: ['Python', 'Apache Flink'],
      href: 'https://github.com/krishnapalS/flink-migration-workbench',
    },
    {
      name: 'AI News from X',
      kind: 'opensource',
      summary:
        'Automation that fetches recent AI posts from X and emails a digest.',
      tags: ['Python', 'Automation'],
      href: 'https://github.com/krishnapalS/AI-News-from-X',
    },
    {
      name: 'Sudoku Solver',
      kind: 'opensource',
      summary:
        'Extracts Sudoku puzzles from images with OpenCV, recognizes digits with a CNN trained on MNIST at 98% accuracy, and solves the puzzle with backtracking.',
      tags: ['Python', 'OpenCV', 'CNN'],
      href: 'https://github.com/krishnapalS/Sudoku-Solver',
    },
    {
      name: 'Real Estate Price Predictor',
      kind: 'opensource',
      summary:
        'Forecasts property prices from listing features. Compared linear regression, decision trees, and random forest, with 85% prediction accuracy on the random forest model.',
      tags: ['Python', 'Machine learning'],
      href: 'https://github.com/krishnapalS/Real-Estate-Property-Price-Prediction',
    },
    {
      name: 'DNA Classifier using NLP',
      kind: 'opensource',
      summary:
        'Predicts gene families from DNA sequences with NLP and k-mer segmentation, improving classification accuracy by 15%.',
      tags: ['Python', 'NLP'],
      href: 'https://github.com/krishnapalS/DNA-Sequencing-Classifier-using-NLP',
    },
    {
      name: 'Flappy Bird Game',
      kind: 'opensource',
      summary:
        'Pygame game with randomly generated obstacles, tested with over 100 players.',
      tags: ['Python', 'Pygame'],
      href: 'https://github.com/krishnapalS/Flappy-Bird-Game',
    },
    {
      name: 'COVID-19 detection from chest X-rays',
      kind: 'opensource',
      summary:
        'Transfer-learning comparison of VGG16, ResNet50, InceptionV3, and Xception for COVID-19 detection on chest X-ray and CT images.',
      tags: ['TensorFlow', 'Keras', 'Transfer learning'],
      href: 'https://github.com/krishnapalS/Automatic-Detection-of-Coronavirus-Disease-COVID-19-Using-Chest-X-ray-Images-and-Deep-CNNs',
    },
  ] satisfies ProjectItem[],

  education: [
    {
      school: 'IIT Dhanbad',
      credential: 'B.Tech + M.Tech (Dual Degree, 5 years), Mathematics & Computing',
      period: '2018 – 2023',
      detail: '8.12 CGPA',
      note: 'IIT (ISM) Dhanbad',
    },
  ] satisfies EducationItem[],

  certifications: [
    'Anthropic: AI Fluency (Mar 2026)',
    'Anthropic: Introduction to subagents (Mar 2026)',
    'Scaler: Architecture and mechanics of OpenClaw (Apr 2026)',
    'Microsoft Engage 2021 mentorship',
  ],

  achievementsIntro: {
    eyebrow: 'Achievements',
    title: 'Ranks, contests, and recognition.',
  },

  achievements: [
    {
      title: 'Reply Code Challenge 2021',
      detail: 'Global rank 477.',
    },
    {
      title: 'Google Hash Code 2021',
      detail: 'All India Rank 777.',
    },
    {
      title: 'JEE Advanced 2018',
      detail: 'All India Rank 4050.',
    },
    {
      title: 'Competitive programming',
      detail: 'Solved 1200+ coding problems across LeetCode, Codeforces, AtCoder, and CodeChef.',
    },
    {
      title: 'GitHub Arctic Code Vault',
      detail: 'Contributor to the 2020 GitHub Arctic Code Vault.',
    },
    {
      title: 'Hacktoberfest',
      detail: 'Completed the Hacktoberfest 2020 and 2021 challenges.',
    },
    {
      title: 'NCC B Certificate',
      detail: 'National Cadet Corps B Certificate.',
    },
    {
      title: 'Star Performer',
      detail: 'Star Performer as SDE-I on JioVCIP.',
    },
  ] satisfies AchievementItem[],

  skillsIntro: {
    eyebrow: 'Skills',
    title: 'What I work with.',
    lead: 'Agentic AI, language and speech systems, machine learning, and the engineering stack behind them.',
  },

  skills: [
    {
      label: 'Agentic AI',
      items: [
        'Multi-agent systems',
        'LangGraph',
        'MCP servers',
        'Tool use',
        'Agent orchestration',
        'Playwright automation',
      ],
    },
    {
      label: 'LLMs and RAG',
      items: [
        'RAG',
        'Grounded citations',
        'LLM pipelines',
        'Speech STT/TTS pipelines',
        'Indic and code-switched language handling',
      ],
    },
    {
      label: 'Data science and ML',
      items: [
        'PyTorch',
        'TensorFlow',
        'scikit-learn',
        'XGBoost',
        'OpenCV',
        'CNNs',
        'Transfer learning',
        'NLP',
        'Time series',
        'Weights & Biases',
      ],
    },
    {
      label: 'AI research',
      items: [
        'Medical-imaging deep learning',
        'Benchmarking architectures',
        'Experiment design',
        'Technical write-ups',
      ],
    },
    {
      label: 'Engineering',
      items: [
        'Python',
        'Java',
        'Spring Boot',
        'TypeScript',
        'React',
        'Docker',
        'Kafka',
        'Redis',
        'MySQL',
        'Azure',
        'System design',
      ],
    },
  ] satisfies SkillGroup[],

  contact: {
    eyebrow: 'Contact',
    title: 'Call, email, WhatsApp, or the public profiles.',
    lead: 'Tap the number to call, write to the email below, start a WhatsApp chat, or use GitHub, LinkedIn, and X.',
  },

  footerNote: 'Agentic AI Engineer · Mumbai, India',
} as const

export const socialLinks: SocialLink[] = [
  { label: 'GitHub', href: profile.links.github },
  { label: 'LinkedIn', href: profile.links.linkedin },
  { label: 'X', href: profile.links.x },
]
