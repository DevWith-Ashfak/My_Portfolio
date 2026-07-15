export const theme = {
  colors: {
    bgPrimary: '#0A0A0F',
    bgSecondary: '#111118',
    bgCard: '#16161F',
    accent: '#00E5C7',
    accentGlow: 'rgba(0, 229, 199, 0.15)',
    violet: '#7B61FF',
    violetGlow: 'rgba(123, 97, 255, 0.15)',
    textPrimary: '#F5F5F7',
    textSecondary: '#A0A0B0',
    textMuted: '#6B6B80',
    border: 'rgba(255, 255, 255, 0.08)',
    glass: 'rgba(255, 255, 255, 0.03)',
  },
  fonts: {
    heading: "'Space Grotesk', sans-serif",
    body: "'Inter', sans-serif",
  },
};

export const personalInfo = {
  name: 'Ashfak S.',
  fullName: 'Ashfak Seinudeen',
  title: 'Software Engineering Intern Candidate',
  subtitle: 'Full-Stack Developer (MERN · Spring Boot · React Native)',
  location: 'Kurunegala, Sri Lanka',
  email: 'ashfakseinudeen@gmail.com',
  phone: '0786862100',
  github: 'https://github.com/DevWith-Ashfak',
  linkedin: 'https://linkedin.com/in/ashfak-s',
  resumeUrl: '/resume.pdf',
};

export const aboutText = `IT undergraduate at SLIIT (Year 3, Semester 1) with hands-on full-stack development experience across MERN, Spring Boot, and React Native ecosystems. I've built and deployed three end-to-end projects — from a food delivery mobile app to an AI-powered resume assistant — demonstrating my ability to ship production-ready software. Currently seeking a Software Engineering Internship to apply my skills, learn from industry professionals, and contribute to impactful products.`;

export const education = [
  {
    institution: 'SLIIT',
    degree: 'BSc (Hons) in Information Technology',
    period: '2024 – Present',
    detail: 'Year 3, Semester 1 (In Progress)',
  },
  {
    institution: 'Kekunagolla National School',
    degree: 'G.C.E. Advanced Level — Biological Science Stream',
    period: '2023',
    detail: 'Z-Score: 1.0453',
  },
];

export const skillCategories = [
  {
    title: 'Languages',
    skills: ['Python', 'Java', 'JavaScript'],
    color: '#00E5C7',
  },
  {
    title: 'Web',
    skills: ['React', 'Next.js', 'Node.js', 'Express.js', 'Spring Boot'],
    color: '#7B61FF',
  },
  {
    title: 'Mobile',
    skills: ['React Native'],
    color: '#FF6B6B',
  },
  {
    title: 'Databases',
    skills: ['MySQL', 'MSSQL', 'MongoDB'],
    color: '#FFD93D',
  },
  {
    title: 'Tools',
    skills: ['IntelliJ IDEA', 'VS Code', 'Figma', 'Git', 'GitHub'],
    color: '#6BCB77',
  },
];

export const projects = [
  {
    title: 'Lanka-Eats',
    subtitle: 'Food Delivery Mobile App',
    stack: ['React Native', 'Node.js', 'MongoDB', 'Figma'],
    type: 'Team Project',
    deployed: 'Deployed on Render',
    description: [
      'Built the delivery module end-to-end: order placement, real-time tracking, delivery status management.',
      'Collaborated cross-functionally using Figma designs for mobile UI + backend logic.',
    ],
    liveUrl: 'https://lanka-eats.onrender.com/',
    githubUrl: 'https://github.com/DevWith-Ashfak/LankaEats.git',
    accent: '#00E5C7',
  },
  {
    title: 'Ceylon Explorer',
    subtitle: 'All-in-One Tourist Super App',
    stack: ['Spring Boot', 'Spring Data JPA', 'Spring Security (JWT)', 'MySQL', 'JavaScript', 'Leaflet.js'],
    type: 'Team Project',
    deployed: 'Live Demo',
    description: [
      'End-to-end travel platform for tourists (arrival to departure) in Sri Lanka.',
      'Owned Itinerary and Culture & Calendar modules; REST APIs + Leaflet.js interactive maps; JWT authentication.',
    ],
    liveUrl: 'https://worthy-exploration-production-afe2.up.railway.app/',
    githubUrl: 'https://github.com/DevWith-Ashfak/Ceylon-Explorer-.git',
    accent: '#7B61FF',
  },
  {
    title: 'Resume Tailor',
    subtitle: 'AI-Powered Resume & Cover Letter Assistant',
    stack: ['Next.js 14', 'TypeScript', 'Tailwind CSS', 'shadcn/ui', 'Express.js', 'pdf-parse'],
    type: 'Individual Project',
    deployed: 'GitHub',
    description: [
      'Compares uploaded resume vs job description → gap analysis, keyword suggestions, tailored cover letter.',
      'PDF parsing/uploads (pdf-parse, multer) on Express/TS backend; Next.js App Router front end with Markdown-rendered AI output.',
    ],
    liveUrl: '#',
    githubUrl: 'https://github.com/DevWith-Ashfak/Resume-Tailor-.git',
    accent: '#FF6B6B',
  },
];

export const certifications = [
  {
    name: 'Google Professional Certificate',
    issuer: 'Google',
    url: 'https://edu.google.accredible.com/5ac44173-af84-4cea-8ac9-eb27a831c0be?utm_source=linkedin&utm_medium=social',
    icon: '🏆',
  },
];

export const languages = [
  { name: 'English', level: 'Fluent', percentage: 95 },
  { name: 'Tamil', level: 'Native', percentage: 100 },
  { name: 'Sinhala', level: 'Fluent', percentage: 85 },
];

export const softSkills = [
  'Problem Solving',
  'Team Collaboration',
  'Adaptability',
  'Fast & Continuous Learning',
  'Time Management',
];

export const socialLinks = [
  {
    name: 'GitHub',
    url: 'https://github.com/DevWith-Ashfak',
    icon: 'github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/ashfak-s',
    icon: 'linkedin',
  },
];
