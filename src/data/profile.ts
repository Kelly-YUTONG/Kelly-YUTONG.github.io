/**
 * Central profile content for the personal homepage.
 * Keep copy here so section components stay presentational.
 */
export const profile = {
  name: 'Yutong Ke',
  tagline: 'Learning Engineering · HCI · AI × Language',
  summary:
    'Incoming Learning Engineering student at Carnegie Mellon\'s Human-Computer Interaction Institute. I study how people understand, trust, and work with AI—especially in learning and multimodal language settings.',
  email: 'yutong_ke@outlook.com',
  availability: 'Open to internships from April through mid-August',
  portrait: '/portrait.png',
  about: {
    body: 'I am moving from Fudan University—where I studied English and neurolinguistics—into Learning Engineering at CMU HCII. My work sits at the intersection of human-computer interaction, generative AI, and language: designing studies, building multimodal datasets, and turning user research into clearer product and research directions.',
    skills: [
      'Python',
      'API & Prompting',
      'R',
      'Figma',
      'SQL',
      'SPSS',
      'Praat',
      'Canva',
      'MS Office',
    ],
    languages: [
      'Mandarin (native)',
      'English (TOEFL 111)',
      'Japanese (conversational)',
    ],
  },
  work: [
    {
      title: 'Automatic Stuttering Detection',
      codename: 'STAMMER',
      period: 'Dec 2024 – Aug 2025',
      role: 'Project Lead · China College Student Innovation Competition',
      org: 'Fudan University & Children\'s Hospital of Fudan University',
      tags: ['Research', 'Multimodal', 'Healthcare'],
      bullets: [
        'Led a 15-person interdisciplinary team (linguistics, medicine, CS) to design a multimodal stuttering-detection system from scratch, combining speech and video for earlier language-disorder screening.',
        'Grounded the product in user research with 40+ patients and 3 speech therapists—defining diagnostic dimensions and turning them into annotation rules and feature modules.',
        'Built a multimodal dataset with acoustic cues (F0, intensity) and behavioral signals (lip motion, gesture). Awarded Shanghai Silver in the national innovation competition.',
      ],
    },
    {
      title: 'Trust & Decision-Making with GenAI in Learning',
      codename: 'FDUROP · Thesis',
      period: 'Dec 2025 – Present',
      role: 'Project Lead · Graduation Design',
      org: 'Fudan University Undergraduate Research Opportunities Program',
      tags: ['HCI', 'GenAI', 'Learning'],
      bullets: [
        'Designed an experimental learning scenario with a realistic chatbot to study how learners interpret and trust AI-generated content.',
        'Collected multimodal behavioral data—chat logs, screen recordings, learning artifacts, surveys, and interviews—to map decision paths.',
        'Using mixed methods to examine how epistemic stance shapes trust, prompting strategies, and learning outcomes, with implications for AI prompt design and user guidance.',
      ],
    },
  ],
  experience: [
    {
      company: 'Aiweiwu',
      role: 'AI Intern',
      period: 'Jul 2025 – Sep 2025',
      bullets: [
        'Analyzed classroom ASR failure modes on 20,000+ annotated utterances—spotting attention drift toward irrelevant student speech—and proposed labeling rules (e.g. low-relevance markers) to keep models focused on answer content.',
        'Ran weekly bad-case reviews for the engineering team and partnered with product on TTS interaction needs to align model output with real classroom use.',
      ],
    },
    {
      company: 'Taotian Group',
      role: 'Campus Ambassador',
      period: 'Dec 2023 – Dec 2024',
      bullets: [
        'Supported campus recruiting for the 2024 and 2025 cycles—running official hiring communities, recommending intern resumes, and helping HR host info sessions.',
      ],
    },
  ],
  education: [
    {
      school: 'Carnegie Mellon University',
      degree: 'M.S. Learning Engineering',
      detail: 'Human-Computer Interaction Institute',
      period: 'Aug 2026 – May 2027',
      note: 'Merit Scholarship',
    },
    {
      school: 'Fudan University',
      degree: 'B.A. English',
      detail: 'Neurolinguistics track · College of Foreign Languages and Literature',
      period: 'Sep 2021 – Jun 2026',
      note: 'GPA 3.57 / 4.00 · Major GPA 3.88 / 4.00',
      courses:
        'NLP · Python · Statistics · Neurolinguistics · Intro to Brain Science · Language & Society · Research Methods · Intercultural Communication · Multigenre Writing',
    },
  ],
  awards: [
    {
      title: 'Shanghai Silver Award',
      event: 'China International College Student Innovation Competition',
      year: '2025',
    },
    {
      title: 'Fung Scholarship',
      event: 'The University of Hong Kong',
      year: '2025',
    },
    {
      title: 'Outstanding Student Scholarship',
      event: 'Fudan University',
      year: '2024',
    },
  ],
} as const
