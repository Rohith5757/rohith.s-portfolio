export interface ServiceItem {
  number: string
  title: string
  description: string
  deliverables: string[]
}

export interface ProjectItem {
  number: string
  badge: string
  title: string
  subtitle: string
  description: string
  highlights: string[]
  tags: string[]
  images: {
    main: string
    subTop: string
    subBottom: string
  }
}

export interface CredentialCard {
  category: string
  title: string
  issuer: string
  detail: string
  accent: string
}

export const PERSONAL_INFO = {
  displayName: 'Rohith S',
  heroBackdropName: 'ROHITH YADAV',
  roleHeadline: 'AI DEVELOPER & FULL-STACK BUILDER PASSIONATE ABOUT CRAFTING INTELLIGENT & MEMORABLE PROJECTS',
  location: 'Bangalore, India',
  email: 'rohithyadav5755@gmail.com',
  phone: '+91 9019968721',
  whatsappUrl: 'https://wa.me/919019968721',
  linkedinUrl: 'https://www.linkedin.com/in/rohith-s-7b4045345',
  linkedinLabel: 'linkedin.com/in/rohith-s-7b4045345',
  githubUrl: 'https://github.com/',
  twitterUrl: 'https://twitter.com/',
  education: [
    {
      degree: 'Master of Computer Applications (MCA)',
      institution: 'Chanakya University',
      status: 'Currently Pursuing',
    },
    {
      degree: 'Bachelor of Computer Applications (BCA)',
      institution: 'Graduated with 8.6 CGPA',
      status: 'Completed',
    },
  ],
  internship: {
    role: 'AI / Algorithmic Trading Intern',
    company: 'LYD Technologies',
    summary: 'Built Python trading bots utilizing LSTM networks, regression modeling, and Fyers API automation.',
  },
}

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'WEBSITE DEVELOPMENT',
    description:
      'Full-stack web experiences — from sleek landing pages to complex web apps — built with modern tech and engineered to perform.',
    deliverables: ['Next.js / React', 'Flask & Python APIs', 'Responsive UI/UX', 'MongoDB & MySQL'],
  },
  {
    number: '02',
    title: 'CHATBOT DEVELOPMENT',
    description:
      'Intelligent, context-aware chatbots powered by LLMs. Automate customer support, lead generation, or internal workflows instantly.',
    deliverables: ['LLM Integration', 'Gemini API Bots', 'Context Memory', 'Custom Knowledge Base'],
  },
  {
    number: '03',
    title: 'SHORTS & REELS EDITING',
    description:
      'Hook-heavy, viral-ready short-form video content. Edited for engagement, paced for attention, and crafted for the algorithm.',
    deliverables: ['High-Retention Hooks', 'Dynamic Captions', 'Sound & Pacing', 'Algorithm Optimization'],
  },
  {
    number: '04',
    title: 'AI-POWERED ADS',
    description:
      'Next-gen ad creatives using generative AI — compelling visuals, conversion-focused copy, and targeted creative workflows.',
    deliverables: ['Generative Visuals', 'Ad Copywriting', 'Creative Iteration', 'Campaign Assets'],
  },
  {
    number: '05',
    title: 'SMART AUTOMATION',
    description:
      'Email sequences, WhatsApp bots, Instagram DM automation, and N8N workflows — save time and scale operations effortlessly.',
    deliverables: ['N8N Workflows', 'WhatsApp & IG Bots', 'API Orchestration', 'Automated Pipelines'],
  },
]

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    badge: 'AI / ML RECOMMENDATION ENGINE',
    title: 'STREAMFIT MOVIE RECOMMENDATION SYSTEM',
    subtitle: 'Collaborative Filtering · Full-Stack Web App',
    description:
      'An AI-powered movie recommender using collaborative filtering algorithms to surface hyper-personalized suggestions. Features a responsive frontend in HTML/CSS with a Python backend and MongoDB data layer.',
    highlights: [
      'Collaborative filtering algorithm computing user-item similarity scores for personalized recommendations',
      'Python and Flask REST backend serving real-time recommendation queries',
      'MongoDB data layer paired with a clean, responsive HTML/CSS interface',
    ],
    tags: ['Python', 'MongoDB', 'Collaborative Filtering', 'Flask', 'HTML / CSS'],
    images: {
      main: '/projects/streamfit-main.png',
      subTop: '/projects/streamfit-sub1.png',
      subBottom: '/projects/streamfit-sub2.png',
    },
  },
  {
    number: '02',
    badge: 'BEST PRESENTATION — NATIONAL CONFERENCE 2025',
    title: 'AI PERSONAL ASSISTANT',
    subtitle: 'Multimodal Text & Vision Intelligence',
    description:
      "A multimodal AI assistant capable of text and image recognition, built on Google's Gemini API. Presented at a National Conference and awarded Best Presentation — recognized for its innovation and real-world utility.",
    highlights: [
      "Powered by Google's Gemini API for seamless multimodal text and image understanding",
      'Awarded Best Presentation at the National Conference 2025 for innovation and real-world utility',
      'Built in Python with prompt engineering pipelines for accurate visual and textual reasoning',
    ],
    tags: ['Gemini API', 'Generative AI', 'Computer Vision', 'Python'],
    images: {
      main: '/projects/assistant-main.png',
      subTop: '/projects/assistant-sub1.png',
      subBottom: '/projects/assistant-sub2.png',
    },
  },
]

export const CREDENTIALS_ROW_1: CredentialCard[] = [
  {
    category: 'EDUCATION · CURRENT',
    title: 'Master of Computer Applications (MCA)',
    issuer: 'Chanakya University · Currently Pursuing',
    detail: 'Advancing graduate expertise in artificial intelligence, software engineering, and scalable systems.',
    accent: '#8B5CF6',
  },
  {
    category: 'NATIONAL AWARD · 2025',
    title: 'Best Presentation — National Conference 2025',
    issuer: 'AI Personal Assistant (Multimodal Gemini API)',
    detail: 'Recognized at a National Conference for innovation and practical real-world utility in multimodal AI.',
    accent: '#EC4899',
  },
  {
    category: 'CERTIFICATION · GOOGLE',
    title: 'Google AI Essentials',
    issuer: 'Issued by Google',
    detail: 'Verified foundation in applied generative AI workflows, prompt design, and responsible AI deployment.',
    accent: '#38BDF8',
  },
  {
    category: 'INDUSTRY EXPERIENCE',
    title: 'Python & ML Trading Bot Intern',
    issuer: 'LYD Technologies',
    detail: 'Developed automated Python trading algorithms using LSTM neural networks, regression, and Fyers API.',
    accent: '#F97316',
  },
]

export const CREDENTIALS_ROW_2: CredentialCard[] = [
  {
    category: 'CERTIFICATION · TATA',
    title: 'Tata Gen AI Powered',
    issuer: 'Issued by Tata',
    detail: 'Applied generative AI analytics and intelligent workflow automation training.',
    accent: '#A855F7',
  },
  {
    category: 'CERTIFICATION · ELEMENTS OF AI',
    title: 'Introduction to AI',
    issuer: 'Issued by Elements of AI',
    detail: 'Core principles of machine learning, neural architectures, and algorithmic reasoning.',
    accent: '#F43F5E',
  },
  {
    category: 'CERTIFICATION · GREAT LEARNING',
    title: 'Python Using AI',
    issuer: 'Issued by Great Learning',
    detail: 'AI-assisted Python engineering, API integration, and rapid application prototyping.',
    accent: '#10B981',
  },
  {
    category: 'UNDERGRADUATE · 8.6 CGPA',
    title: 'Bachelor of Computer Applications (BCA)',
    issuer: 'Graduated · 8.6 CGPA',
    detail: 'Strong academic record across data structures, databases (MongoDB/MySQL), and full-stack development.',
    accent: '#EAB308',
  },
]

export const SKILLS_LIST = [
  'Python',
  'JavaScript',
  'Flask',
  'HTML / CSS',
  'MongoDB',
  'MySQL',
  'Generative AI',
  'Prompt Engineering',
  'LLMs',
  'Machine Learning',
  'AWS',
  'N8N',
  'Git',
  'APIs',
]

export const HERO_SHOWCASE_ROW_1 = [
  {
    image: '/showcase/tile-1.png',
    label: 'STREAMFIT ENGINE',
    tag: 'COLLABORATIVE FILTERING',
  },
  {
    image: '/showcase/tile-2.png',
    label: 'AI PERSONAL ASSISTANT',
    tag: 'GEMINI API · VISION',
  },
  {
    image: '/showcase/tile-3.png',
    label: 'LYD TECHNOLOGIES',
    tag: 'LSTM TRADING BOTS',
  },
  {
    image: '/showcase/tile-4.png',
    label: 'SMART AUTOMATION',
    tag: 'N8N & WHATSAPP BOTS',
  },
]

export const HERO_SHOWCASE_ROW_2 = [
  {
    image: '/showcase/tile-5.png',
    label: 'MCA · CHANAKYA UNIVERSITY',
    tag: 'CURRENTLY PURSUING',
  },
  {
    image: '/showcase/tile-6.png',
    label: 'FULL-STACK WEB APPS',
    tag: 'NEXT.JS · FLASK · MONGODB',
  },
  {
    image: '/showcase/tile-7.png',
    label: 'AI-POWERED CREATIVES',
    tag: 'GENERATIVE ADS & REELS',
  },
  {
    image: '/showcase/tile-8.png',
    label: 'NATIONAL CONFERENCE 2025',
    tag: 'BEST PRESENTATION AWARD',
  },
]
