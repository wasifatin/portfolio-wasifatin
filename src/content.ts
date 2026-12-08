export interface StackRow {
  label: string;
  durationSeconds: number;
  reversed: boolean;
  items: string[];
}

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
  bullets: string[];
  showViewProjects?: boolean;
}

export interface ProjectItem {
  index: string;
  titleMain: string;
  titleAccent: string;
  accentSpace: boolean;
  coverImage: string;
  tagline: string;
  description: string;
  tech: string[];
  status: string;
  liveUrl: string;
  githubUrl: string;
}

export interface AcademicItem {
  level: string;
  institution: string;
  meta: string;
  logo?: string;
  current?: boolean;
}

export interface JourneyItem {
  badge: 'Award' | 'Contest' | 'Leadership';
  giant: string;
  title: string;
  meta: string;
  image?: string;
}

export interface CompetitivePlatform {
  platform: 'Codeforces' | 'LeetCode' | 'Beecrowd';
  username: string;
  rating?: string;
  maxRating?: string;
  solved?: string;
  contestRating?: string;
  profileUrl: string;
}

export interface ExperienceItem {
  title: string;
  organisation: string;
  period: string;
}

export interface CertificationItem {
  name: string;
  issuer: string;
  date: string;
  description: string;
  image: string;
  imageFocus?: 'center' | 'bottom';
  credentialId: string;
  verifyUrl: string;
}

export const SITE_CONTENT = {
  identity: {
    name: 'Fatin Sharhad',
    logoFirst: 'FATIN',
    logoLast: 'SHARHAD',
    roleLine:
      'AI & ML Enthusiast · CSE Undergraduate, exploring Artificial Intelligence & Machine Learning',
    heroRoleBold: 'AI & ML',
    heroRoleItalic: 'Enthusiast',
    heroMeta: 'CSE Undergraduate · Dhaka, Bangladesh',
    location: 'Dhaka, Bangladesh',
    email: 'fatinsharhadofficial2005@gmail.com',
    motto: 'Quitters never win and winners never quit.',
    github: 'https://github.com/wasifatin',
    phone: '',
    linkedin: 'https://www.linkedin.com/in/fatinsharhad/',
    instagram: 'https://www.instagram.com/wasi.fatin/',
    facebook: 'https://www.facebook.com/wasi.fatin',
    portfolioDomain: '',
  },
  media: {
    heroCutout: '/media/fatin-cutout.png',
    contactLoopVideo: '/media/contact-loop.mp4',
  },
  navLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'service', label: 'Service' },
    { id: 'project', label: 'Project' },
    { id: 'academic', label: 'Academic' },
    { id: 'journey', label: 'Journey' },
    { id: 'activity', label: 'Activity' },
    { id: 'contact', label: 'Contact' },
  ],
  footerLinks: [
    { id: 'home', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'service', label: 'Services' },
    { id: 'project', label: 'Projects' },
    { id: 'academic', label: 'Academic' },
    { id: 'journey', label: 'Journey' },
    { id: 'activity', label: 'Activity' },
  ],
  about: {
    paragraph:
      "Hi! I'm Fatin Sharhad, currently pursuing my undergraduate bachelor's program in Computer Science and Engineering at Daffodil International University, passionate about Artificial Intelligence, problem-solving and Machine Learning. My goal is to become a successful AI and Machine Learning Engineer by building meaningful projects, participating in competitive programming, and continuously expanding my technical knowledge.",
  },
  careerGoal: {
    label: 'Career Goal',
    statement:
      'Build a strong career in Artificial Intelligence and Machine Learning. Aspiring to become a skilled Machine Learning Engineer who works on intelligent, practical, and impactful solutions that solve real-world problems. Focused on gaining practical experience through hands-on projects, research, competitive programming, and real world applications.',
    pillars: [
      'Hands-on projects',
      'Research',
      'Competitive programming',
      'Real world applications',
    ],
  },
  stackRows: [
    {
      label: 'Languages & CS core',
      durationSeconds: 54,
      reversed: false,
      items: [
        'C',
        'C++',
        'Python',
        'Java',
        'Data Structures',
        'Algorithms',
        'OOP',
        'Problem Solving',
      ],
    },
    {
      label: 'Web & app',
      durationSeconds: 46,
      reversed: true,
      items: [
        'Next.js 14',
        'React 18',
        'TypeScript',
        'JavaScript',
        'Tailwind CSS',
        'FastAPI',
        'REST APIs',
        'Vite',
      ],
    },
    {
      label: 'AI, data & security',
      durationSeconds: 60,
      reversed: false,
      items: [
        'LangGraph',
        'Multi-Agent AI',
        'RAG',
        'pgvector',
        'PostgreSQL',
        'SQLite',
        'Prisma ORM',
        'SQL',
        'JWT',
        'SHA-256',
      ],
    },
    {
      label: 'Tools & strengths',
      durationSeconds: 50,
      reversed: true,
      items: [
        'VS Code',
        'Code::Blocks',
        'Apache NetBeans',
        'Git',
        'GitHub',
        'Vitest',
        'Competitive Programming',
        'Teamwork',
        'Communication',
      ],
    },
  ] satisfies StackRow[],
  services: [
    {
      index: '01',
      title: 'Software Development',
      description:
        'Building reliable applications in C, C++, Python, Java and TypeScript, from algorithms to full-stack apps.',
      bullets: [
        'Clean, tested code',
        'Object-oriented design',
        'Version control with Git',
      ],
      showViewProjects: true,
    },
    {
      index: '02',
      title: 'Web Development',
      description:
        'Full-stack web apps with Next.js, React, FastAPI and Tailwind CSS, such as AIDGRID and JurisNova AI.',
      bullets: [
        'Responsive interfaces',
        'REST APIs',
        'Bilingual English/Bangla UI',
      ],
    },
    {
      index: '03',
      title: 'Problem Solving & Algorithm Design',
      description:
        'Data structures, algorithms and contest practice behind efficient solutions.',
      bullets: [
        'Competitive programming',
        'Complexity analysis',
        'DSA fundamentals',
      ],
    },
    {
      index: '04',
      title: 'AI & Machine Learning Exploration',
      description:
        'Multi-agent AI, RAG and LangGraph workflows, as used in JurisNova AI.',
      bullets: [
        'Agent orchestration',
        'Retrieval over documents',
        'Human-in-the-loop design',
      ],
    },
    {
      index: '05',
      title: 'Database Management',
      description:
        'Schema design and data access with SQLite, PostgreSQL, pgvector and Prisma ORM.',
      bullets: [
        'Relational modelling',
        'Vector search',
        'Role-based data access',
      ],
    },
    {
      index: '06',
      title: 'Technical Research & Prototyping',
      description:
        'Turning ideas into working prototypes with documented testing, such as LandSentry and AIDGRID.',
      bullets: [
        'Rapid prototyping',
        'Explainable logic',
        'Automated tests',
      ],
    },
  ] satisfies ServiceItem[],
  projectsIntro:
    'Three prototypes at the intersection of governance, civic services and land records, built to be transparent, explainable and human-supervised.',
  projects: [
    {
      index: '01',
      titleMain: 'JURISNOVA',
      titleAccent: 'ai',
      accentSpace: true,
      coverImage: '/media/jurisnova-cover.jpg',
      tagline: 'Governance Intelligence, Compliance Clarity, Trusted Decisions.',
      description:
        'An AI-powered governance, risk and compliance platform that helps organisations and government authorities find compliance gaps, detect operational risks and improve transparency. Six specialised AI agents analyse documents, check them against Bangladesh Bank ICT Guidelines, GDPR and ISO 27001, score risks with a Likelihood × Impact matrix and recommend corrective actions with supporting evidence. Includes a risk heatmap dashboard, PDF reports, a bilingual (Bangla/English) interface, an SHA-256 audit ledger and human-in-the-loop control.',
      tech: [
        'Next.js 14',
        'React',
        'Python',
        'FastAPI',
        'LangGraph',
        'RAG',
        'pgvector',
        'PostgreSQL / SQLite',
        'PyMuPDF',
        'ReportLab',
        'JWT',
      ],
      status: '',
      liveUrl: 'https://jurisnovaai.vercel.app/',
      githubUrl: 'https://github.com/wasifatin/JurisNova-AI.git',
    },
    {
      index: '02',
      titleMain: 'AID',
      titleAccent: 'grid',
      accentSpace: false,
      coverImage: '/media/aidgrid-cover.jpg',
      tagline: 'Civic problem-solving and public-service accountability.',
      description:
        'A civic-tech platform that connects citizens with municipal authorities to report, track and resolve community issues transparently. It ranks complaints with explainable multi-factor priority scoring, flags duplicates within 500 metres, assigns field teams by skill and capacity, monitors SLAs with automatic escalation, and lets citizens accept or reject resolutions. Role-based dashboards serve citizens, administrators, managers and field officers, in English and Bangla.',
      tech: [
        'Next.js 14',
        'React 18',
        'TypeScript',
        'Tailwind CSS',
        'Prisma',
        'SQLite',
        'Leaflet',
        'Recharts',
        'Vitest',
        'JWT',
        'RBAC',
      ],
      status: 'Developed prototype',
      liveUrl: 'https://aidgrid-theta.vercel.app',
      githubUrl: 'https://github.com/wasifatin/Aid-Grid.git',
    },
    {
      index: '03',
      titleMain: 'LAND',
      titleAccent: 'sentry',
      accentSpace: false,
      coverImage: '/media/landsentry-cover.jpg',
      tagline: 'Every Transfer Under Watch.',
      description:
        "An explainable land-fraud and double-selling detection system for Bangladesh's land records. It flags multiple active deeds on one parcel, document fingerprint mismatches (SHA-256), rapid ownership transfers and Sub-Registry vs AC Land mismatches, then explains each alert with a weighted score and a case-review workflow with notes and audit trail. It is a rule-based risk engine, not a trained ML model; scores (double-selling +40, integrity mismatch +25, registration–mutation discrepancy +20, rapid transfers +15, missing fields +10) are advisory for human review, not proof of fraud.",
      tech: [
        'React 18',
        'Vite',
        'TypeScript',
        'Web Crypto API',
        'PDF.js',
        'Lucide React',
        'Node.js acceptance tests',
      ],
      status: 'Working prototype · LandTech 2026 · Code Inferno X',
      liveUrl: 'https://landsentrywasifatin.vercel.app/',
      githubUrl: 'https://github.com/wasifatin/landsentry-landtech-2026.git',
    },
  ] satisfies ProjectItem[],
  academic: {
    items: [
      {
        level: 'B.Sc.',
        institution: 'Daffodil International University',
        meta: 'Computer Science & Engineering · 2nd year, 2nd semester · Expected graduation April 2029',
        logo: '/media/logo-diu.png',
        current: true,
      },
      {
        level: '2022-2024',
        institution: 'Chittagong Cantonment Public College',
        meta: 'HSC · GPA 5.00',
        logo: '/media/logo-ccpc.png',
      },
      {
        level: '2016-2022',
        institution: 'Chittagong Collegiate School',
        meta: 'SSC · GPA 5.00',
        logo: '/media/logo-ccs.png',
      },
    ] satisfies AcademicItem[],
  },
  journey: {
    heading: 'Milestones along the way.',
    subtitle:
      'Awards, summits and contests behind the projects: six stops so far.',
    stops: [
      {
        badge: 'Award',
        giant: 'Fall 25',
        title: "Dean's List Award",
        meta: 'Fall 2025',
        image: '/media/milestone-fall-25.jpg',
      },
      {
        badge: 'Award',
        giant: 'Spring 26',
        title: "Dean's List Award",
        meta: 'Spring 2026',
        image: '/media/milestone-spring-26.jpg',
      },
      {
        badge: 'Contest',
        giant: '#100',
        title: 'DIU Take-Off Programming Contest 2026',
        meta: 'Final round · Position 100',
        image: '/media/milestone-takeoff-26.jpg',
      },
      {
        badge: 'Contest',
        giant: '#96',
        title: 'DIU Unlock The Algorithm Summer 2026',
        meta: 'Preliminary Round, Position 96th',
        image: '/media/milestone-uta-26.jpg',
      },
      {
        badge: 'Leadership',
        giant: '2026',
        title: 'Leadership Summit Dhaka 2026',
        meta: '',
        image: '/media/milestone-leadership-26.jpg',
      },
      {
        badge: 'Contest',
        giant: '#56',
        title: 'DIU AI DEV FEST 2026',
        meta: 'Vibe Coding Championship · Position 56th among 300 Participants',
        image: '/media/milestone-aidevfest-26.jpg',
      },
    ] satisfies JourneyItem[],
    endCard: {
      title: 'Competitive programming',
      subtitle: 'Codeforces · @wasi.fatin',
      ctaLabel: 'Codeforces',
      ctaHref: 'https://codeforces.com/profile/wasi.fatin',
    },
  },
  activity: {
    competitivePlatforms: [
      {
        platform: 'Codeforces',
        username: 'wasi.fatin',
        rating: '',
        maxRating: '',
        profileUrl: 'https://codeforces.com/profile/wasi.fatin',
      },
    ] satisfies CompetitivePlatform[],
    contestHighlight: {
      title: 'DIU Take-Off Programming Contest 2026',
      detail: 'Final round · Position 100',
    },
    // Leave empty until confirmed with the owner
    experiences: [] as ExperienceItem[],
    certifications: [
      {
        name: 'DIU Mathematics Olympiad – Summer 2025',
        issuer: 'DIU Mathematical Society (DIUMS) & FSIT',
        date: 'July 26, 2025',
        description:
          'Preliminary Round Certificate of Participation in the DIU Mathematics Olympiad – Summer 2025, organized by the Faculty of Science & Information Technology (FSIT) in association with DIUMS.',
        image: '/media/cert-math-olympiad-25.jpg',
        credentialId: '',
        verifyUrl: 'https://lnkd.in/p/gQbf-MbE',
      },
      {
        name: 'DIU Take Off Programming Contest Fall 2025',
        issuer: 'Dept. of CSE, DIU CPC & DIU ACM',
        date: 'Fall 2025',
        description:
          'Certificate of Appreciation for participating in the Take-Off Programming Contest Fall 2025 at Daffodil International University.',
        image: '/media/cert-takeoff-25.jpg',
        credentialId: '',
        verifyUrl: 'https://lnkd.in/p/gzVN9mfM',
      },
      {
        name: 'Dean’s List Award — Fall 2025 & Spring 2026',
        issuer: 'Faculty of Science & Information Technology, DIU',
        date: 'Fall 2025 · Spring 2026',
        description:
          'Dean’s List Award for two consecutive semesters — Fall 2025 and Spring 2026 — recognizing outstanding academic achievement in Computer Science and Engineering.',
        image: '/media/cert-deans-list.jpg',
        imageFocus: 'bottom',
        credentialId: '',
        verifyUrl: 'https://lnkd.in/p/gsjRzAAg',
      },
      {
        name: 'DIU AI DEV FEST 2026 (Vibe Coding Championship)',
        issuer: 'DIU Computer & Programming Club, Dept. of CSE',
        date: 'October 6, 2026',
        description:
          'Certificate of Appreciation for participating in the Vibe Coding Competition at AI Dev Fest 2026, organized by DIU CPC under the Department of CSE.',
        image: '/media/cert-aidevfest-26.jpg',
        credentialId: '',
        verifyUrl: 'https://lnkd.in/p/gct3JvUy',
      },
      {
        name: 'Project Showcase (Senior) — 6th International Robo Tech Olympiad-2026',
        issuer: 'Daffodil International University & Robo Tech Valley',
        date: '2026',
        description:
          'Certificate of Achievement as part of Team Inferno X in the Project Showcase (Senior Category) segment of the 6th International Robo Tech Olympiad-2026.',
        image: '/media/cert-robotech-26.jpg',
        credentialId: '',
        verifyUrl: 'https://lnkd.in/p/gKz6szN3',
      },
      {
        name: 'Leadership Summit Dhaka 2026',
        issuer: 'Leadership Bangladesh Academy & Coach Kanchon Academy',
        date: '2026',
        description:
          'Certificate of Participation in Leadership Summit Dhaka 2026, recognizing commitment to leadership, collaboration, continuous learning, and personal development.',
        image: '/media/cert-leadership-26.jpg',
        credentialId: '',
        verifyUrl: 'https://lnkd.in/p/gCksnndC',
      },
    ] satisfies CertificationItem[],
  },
  contact: {
    badge: 'Open to opportunities',
    heading: 'Get in touch',
    paragraph:
      "Interested in collaborating on AI, civic-tech or problem-solving projects? Send me a message and I'll get back to you.",
  },
} as const;
