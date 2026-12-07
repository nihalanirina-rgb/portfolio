export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface SkillCategory {
  id: string;
  shortLabel: string;
  title: string;
  index: string;
  iconName: 'code' | 'layout' | 'server' | 'database' | 'wrench' | 'brain';
  skills: string[];
}

export interface SocialLink {
  id: 'linkedin' | 'github' | 'leetcode';
  label: string;
  handlePlaceholder: string;
  /** Replace with your real profile URL when ready and set isPlaceholder to false */
  url: string;
  isPlaceholder: boolean;
}

export const ASSETS = {
  rinaPortrait: '/assets/aistudio/rina_image_912922ea.jpeg',
  shoporaScreenshot: '/assets/aistudio/Screenshot_2026-12-07_150414_610a1833.png',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'about', label: 'About', href: '#about' },
  { id: 'skills', label: 'Skills', href: '#skills' },
  { id: 'projects', label: 'Projects', href: '#projects' },
  { id: 'achievements', label: 'Achievements', href: '#achievements' },
  { id: 'education', label: 'Education', href: '#education' },
];

export const ALL_NAV_ITEMS: NavItem[] = [
  ...NAV_ITEMS,
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const HERO_CONTENT = {
  status: 'Currently learning & building.',
  greeting: "Hey, I'm ",
  name: 'Rina Nihalani.',
  subtitle: ['Computer Science Student', 'Full-Stack Developer', 'Problem Solver'],
  introduction:
    'I love building things for the web, solving challenging problems, and exploring technologies that turn ideas into reality.',
  primaryCta: 'Explore My Work',
  secondaryCta: "Let's Connect",
  highlights: [
    { value: '500+', label: 'DSA problems solved across 4 platforms' },
    { value: 'MEDHA#2025', label: 'Best Innovation Award · BETIC, IIT Bombay' },
    { value: 'Rank 590', label: 'GeeksforGeeks Institute Rank' },
  ],
} as const;

export const ABOUT_CONTENT = {
  headingPrefix: 'A little ',
  headingAccent: 'about me.',
  paragraphs: [
    "I'm a Computer Science & Engineering student specializing in Data Science at GL Bajaj Institute of Technology and Management.",
    "I'm interested in full-stack development and problem-solving. I enjoy creating responsive applications, working with backend technologies, and continuously improving my development skills by building real-world projects.",
    'I believe in learning by building, experimenting, and turning ideas into something meaningful.',
  ],
  caption: 'GL Bajaj Institute of Technology and Management · B.Tech CSE (Data Science)',
} as const;

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'languages',
    shortLabel: 'Languages',
    title: 'Programming Languages',
    index: '01',
    iconName: 'code',
    skills: ['C++', 'Python', 'JavaScript', 'SQL'],
  },
  {
    id: 'frontend',
    shortLabel: 'Frontend',
    title: 'Frontend Development',
    index: '02',
    iconName: 'layout',
    skills: ['ReactJS', 'HTML5', 'CSS3'],
  },
  {
    id: 'backend',
    shortLabel: 'Backend',
    title: 'Backend Development',
    index: '03',
    iconName: 'server',
    skills: ['NodeJS', 'ExpressJS', 'REST APIs', 'JWT Authentication'],
  },
  {
    id: 'databases',
    shortLabel: 'Databases',
    title: 'Databases',
    index: '04',
    iconName: 'database',
    skills: ['MongoDB', 'MySQL'],
  },
  {
    id: 'tools',
    shortLabel: 'Tools',
    title: 'Developer Tools',
    index: '05',
    iconName: 'wrench',
    skills: ['Git', 'GitHub', 'VS Code'],
  },
  {
    id: 'concepts',
    shortLabel: 'Concepts',
    title: 'Core Concepts',
    index: '06',
    iconName: 'brain',
    skills: ['Data Structures & Algorithms', 'Problem Solving', 'Full-Stack Development'],
  },
];

export const PROJECTS_CONTENT = {
  shopora: {
    name: 'SHOPORA',
    subtitle: 'Full-Stack E-Commerce Platform',
    stack: ['ReactJS', 'JavaScript', 'NodeJS', 'ExpressJS', 'MongoDB'],
    descriptions: [
      'Shopora is a full-stack e-commerce platform featuring product browsing, search and filtering, shopping cart functionality, and order management.',
      'I implemented secure REST APIs with JWT-based authentication and role-based authorization for users and administrators.',
    ],
    capabilities: [
      'Product browsing, search & filtering',
      'Shopping cart & order management',
      'Secure REST APIs with JWT auth',
      'Role-based user & admin authorization',
    ],
    liveUrl: 'https://shopora-ivory-three.vercel.app/',
    displayUrl: 'shopora-ivory-three.vercel.app',
  },
  taskManager: {
    name: 'Responsive Task Manager',
    subtitle: 'Interactive Frontend Web Application',
    stack: ['ReactJS', 'HTML', 'CSS'],
    description:
      'A responsive task management application that allows users to create, organize, and track tasks through a clean interface, with form validation and priority-based sorting.',
    capabilities: [
      'Create, organize & track tasks',
      'Client-side form validation',
      'Priority-based sorting',
      'Clean responsive layout',
    ],
  },
} as const;

export const ACHIEVEMENTS_CONTENT = {
  dsa: {
    targetNumber: 500,
    suffix: '+',
    title: '500+ DSA Problems Solved',
    description:
      '500+ Data Structures & Algorithms problems solved across LeetCode, CodeChef, GeeksforGeeks (GFG), and HackerRank, strengthening problem-solving skills and algorithmic thinking.',
    platforms: [
      { id: 'leetcode', name: 'LeetCode' },
      { id: 'codechef', name: 'CodeChef' },
      { id: 'gfg', name: 'GeeksforGeeks (GFG)' },
      { id: 'hackerrank', name: 'HackerRank' },
    ],
  },
  award: {
    title: 'Best Innovation Award',
    event: 'MEDHA#2025 Medical Device Hackathon',
    mentor: 'BETIC, IIT Bombay',
    description:
      'Winner of the Best Innovation Award at MEDHA#2025 Medical Device Hackathon, conducted under the mentorship of BETIC, IIT Bombay.',
  },
  gfgRank: {
    rank: 590,
    title: 'GeeksforGeeks Institute Rank 590',
    description: 'Achieved Institute Rank 590 on GeeksforGeeks.',
  },
} as const;

export const EDUCATION_CONTENT = {
  institution: 'GL Bajaj Institute of Technology and Management',
  degree: 'Bachelor of Technology (B.Tech)',
  specialization: 'Computer Science & Engineering (Data Science)',
  duration: '2024–2028',
} as const;

export const CONTACT_CONTENT = {
  headingPrefix: "Let's build something ",
  headingAccent: 'together.',
  supportingText:
    "Have an interesting idea, opportunity, or project in mind? I'd love to connect.",
  email: 'nihalanirina@gmail.com',
  socials: [
    {
      id: 'linkedin',
      label: 'LinkedIn',
      handlePlaceholder: 'in/rina-nihalani-79988b325',
      url: 'https://www.linkedin.com/in/rina-nihalani-79988b325',
      isPlaceholder: false,
    },
    {
      id: 'github',
      label: 'GitHub',
      handlePlaceholder: '@nihalanirina-rgb',
      url: 'https://github.com/nihalanirina-rgb',
      isPlaceholder: false,
    },
    {
      id: 'leetcode',
      label: 'LeetCode',
      handlePlaceholder: 'u/rinanihalani',
      url: 'https://leetcode.com/u/rinanihalani/',
      isPlaceholder: false,
    },
  ] satisfies SocialLink[],
} as const;
