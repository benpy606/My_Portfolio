export const PROFILE = {
  fullName: 'Nadar Benson Paul',
  displayName: 'Benson Paul',
  shortName: 'Ben',
  role: 'IT Student & Software Builder',
  headline: 'Building web platforms, AI tools & simulators.',
  location: 'Thane, Maharashtra, India',
  institution: 'SIES Graduate School Of Technology',
  degree: 'Information Technology (Jun 2026 – Jun 2029)',
  summary:
    'IT student across SIES College Nerul (BScIT) and SIES Graduate School Of Technology building classroom web apps, audio/vision AI tools, and interactive network simulators.',
  githubHandle: 'benpy606',
  linkedinHandle: 'ben2008',
  linktreeHandle: 'Benpy606',
  subdomainHandle: 'ben.runs-on.dev',
  links: {
    github: 'https://github.com/benpy606',
    linkedin: 'https://www.linkedin.com/in/ben2008/',
    linktree: 'https://linktr.ee/Benpy606',
    subdomain: 'https://ben.runs-on.dev',
  },
  stats: {
    duolingoScore: 130,
    language: 'English (Professional working proficiency)',
    certificationsCount: 4,
    educationsCount: 3,
  },
};

export const PROJECTS = [
  {
    id: 'sies-notes',
    title: 'SIES_Notes',
    repo: 'siesnotes.vercel.app',
    category: 'Web & EdTech',
    year: '2026',
    accent: 'primary',
    image: '/assets/siesnotes-bg.png',
    oneLiner:
      'Classroom notes and study material social tracker for BScIT students at SIES College Nerul — lecture photos, PDF documents, and subject filters.',
    overview:
      'Classroom notes and study material social tracker built for BScIT students at SIES College Nerul. Students can browse by subject (CLDS, COA), view handwritten lecture photos and PDF note documents fullscreen, download materials, and switch between dark and light themes.',
    challenge:
      'Organizing scattered classroom handouts, handwritten lecture photos, and assignment PDFs across subjects into one fast mobile-first tracker.',
    role: 'Creator & Developer (@benpy606)',
    highlights: [
      'Subject-wise filtering across BScIT coursework (e.g., Computation Logic, Computer Architecture)',
      'Built-in inline PDF viewer with fullscreen mode and direct downloads',
      'Admin upload controls, post likes, and dark/light classroom reading modes',
    ],
    tags: ['Classroom Tracker', 'BScIT SIES Nerul', 'PDF Viewer', 'Vercel'],
    links: [
      { label: 'Live Demo', url: 'https://siesnotes.vercel.app/' },
      { label: 'GitHub Repo', url: 'https://github.com/benpy606/SIES_Notes' },
    ],
  },
  {
    id: 'whistlestop',
    title: 'Whistle Stop',
    repo: 'ben0753/Whistlestop',
    category: 'AI & Audio',
    year: '2025',
    accent: 'warning',
    image: '/assets/whistlestop-bg.jpg',
    oneLiner:
      'A smart, AI-powered pressure cooker whistle counter using Google Teachable Machine. Never lose count of your whistles again.',
    overview:
      'Whistle Stop listens for pressure cooker whistles in real time using a locally bundled Google Teachable Machine audio classification model, packaged as an installable offline-ready Progressive Web App.',
    challenge:
      'Running real-time acoustic whistle detection reliably in the browser—even offline in a kitchen—without server round-trips.',
    role: 'Creator & Developer (@ben0753)',
    highlights: [
      'Powered by local Google Teachable Machine model files for offline acoustic inference',
      'Installable Progressive Web App with manifest.json and Service Worker (sw.js)',
      'Responsive counter layout with real-time whistle feedback and animations',
    ],
    tags: ['Teachable Machine', 'Audio AI', 'Offline PWA', 'GitHub Pages'],
    links: [
      { label: 'Live Demo', url: 'https://ben0753.github.io/Whistlestop/' },
      { label: 'GitHub Repo', url: 'https://github.com/ben0753/Whistlestop' },
    ],
  },
  {
    id: 'nettopology',
    title: 'NetTopology (Bens-Net-Tracer)',
    repo: 'bens-net-tracer.vercel.app',
    category: 'Networking',
    year: '2026',
    accent: 'success',
    image: '/assets/nettopology-bg.jpg',
    oneLiner:
      'Interactive network topology designer and simulator. Build, visualize, and simulate network architectures in your browser.',
    overview:
      'Browser-based interactive network topology designer and simulator featuring Logical and Physical canvas views, drag-and-drop routers, switches, PCs, servers, and firewalls, alongside an Interactive Binary IP Explorer and VLSM Calculator.',
    challenge:
      'Combining visual Packet-Tracer-style topology building with live subnetting/binary math and packet-stream simulation inside a single zero-install web app.',
    role: 'Creator & Developer (@benpy606)',
    highlights: [
      'Logical & Physical topology views with drag-and-snap Router, Switch, PC, Server, and Firewall nodes',
      'Interactive Binary IP Explorer & VLSM Calculator with live CIDR mask slider and bit toggles',
      'Realtime and step-by-step packet stream simulation controls with live event Data Log',
    ],
    tags: ['Network Simulator', 'Binary IP & VLSM', 'Interactive Canvas', 'Vercel'],
    links: [
      { label: 'Live Demo', url: 'https://bens-net-tracer.vercel.app/' },
      { label: 'GitHub Repo', url: 'https://github.com/benpy606/Bens-Net-Tracer' },
    ],
  },
  {
    id: 'fruityfy',
    title: 'FruityFy — AI Fruits Classifier',
    repo: 'SRISHTI 2024 Showcase',
    category: 'AI & Audio',
    year: '2024',
    accent: 'bk',
    image: '/assets/fruityfy-bg.jpg',
    oneLiner:
      'Project for SRISHTI 2024 — AI-powered fruit classification Android app with Signup/Login flow, APK distribution, and project extract.',
    overview:
      'Developed FruityFy for the SRISHTI 2024 exhibition — a mobile AI fruit classifier featuring user onboarding (Signup/Login), packaged as a downloadable Android APK alongside a technical Project Extract document.',
    challenge:
      'Delivering a friendly mobile AI classification app and accessible APK builds for live demonstration at SRISHTI 2024.',
    role: 'Creator & Developer',
    highlights: [
      'Built and showcased as an official project for SRISHTI 2024',
      'Mobile Signup/Login onboarding flow and fruit classification pipeline',
      'Distributed Android APK builds and Project Extract PDF via Linktree',
    ],
    tags: ['AI Classification', 'Android APK', 'SRISHTI 2024', 'Mobile UI'],
    links: [
      { label: 'App & APK Hub', url: 'https://linktr.ee/Benpy606' },
    ],
  },
];

export const SKILLS = [
  { group: 'Web & App Dev', items: ['HTML / CSS / JS', 'PWA & Service Workers', 'Interactive Canvas UI'] },
  { group: 'AI & Networking', items: ['Google Teachable Machine', 'Subnetting & VLSM', 'Network Simulation'] },
  { group: 'Core & Creative', items: ['C (Programming Language)', 'Prompt Engineering', 'Graphic Design & Video'] },
];

export const EDUCATION = [
  {
    institution: 'SIES Graduate School Of Technology',
    program: 'Information Technology',
    period: 'Jun 2026 – Jun 2029',
    details: 'Undergraduate engineering track in Information Technology and programming fundamentals.',
    skills: ['Information Technology', 'C (Programming Language)'],
    current: true,
  },
  {
    institution: 'SIES ASCN (SIES Nerul)',
    program: 'Higher Secondary, Commerce (11th – 12th) · BScIT Community',
    period: '2024 – Feb 2026',
    details: 'Activities & societies: Chess, Coding, Projects, Editing, Graphic Designs. Built SIES_Notes for BScIT peers.',
    skills: ['Cascading Style Sheets (CSS)', 'Videography', '+20 skills'],
    current: false,
  },
];

export const EXPERIENCE = [
  {
    role: 'Teens Panel Member',
    type: 'Internship',
    description: 'Youth panel contributor bringing student perspective to collaborative discussions and initiatives.',
  },
];

export const CERTIFICATIONS = [
  {
    title: 'AI Tools Workshop',
    issuer: 'Be10x',
    issued: 'Feb 2026',
    skills: ['Artificial Intelligence (AI)', 'Prompt Engineering'],
  },
  {
    title: 'The Fundamentals of Digital Marketing',
    issuer: 'Google Digital Unlocked',
    issued: 'Aug 2021',
    skills: ['Digital Marketing', 'Growth Fundamentals'],
  },
];

export const VOLUNTEERING = [
  'Animal Welfare',
  'Education',
  'Environment',
  'Health',
];
