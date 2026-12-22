import heroImg from '../../logos/hero-img.png';
import amazonLogo from '../../logos/amazon-logo.png';
import umdLogo from '../../logos/umd-logo.png';
import umdLongLogo from '../../logos/umd-long-logo.png';
import edlyftLogo from '../../logos/edlyft-logo.png';
import ttLogo from '../../logos/tt-logo.png';
import recwellLogo from '../../logos/recwell-logo.png';

export interface SocialLink {
  label: string;
  href: string;
  icon: 'linkedin' | 'github' | 'instagram';
}

export interface QuickCard {
  id: string;
  title: string;
  description: string;
  href: string;
  accentBg: string;
  iconType: 'work' | 'about' | 'contact';
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  tags: string[];
  description: string;
  repoUrl?: string;
  frameBg: string;
  accentColor: string;
  mockupType: 'bittorrent' | 'panorama' | 'smallc' | 'portfolio';
}

export interface ExperienceItem {
  id: string;
  index: string;
  role: string;
  company: string;
  period: string;
  logo: string;
  logoAlt: string;
  accentBg: string;
  highlights: string[];
}

export interface StatItem {
  value: string;
  label: string;
}

export interface SkillBar {
  name: string;
  level: number;
  color: string;
}

export interface CapabilityPill {
  label: string;
  accentBg: string;
  icon:
    | 'code'
    | 'cloud'
    | 'network'
    | 'eye'
    | 'terminal'
    | 'users'
    | 'rocket';
}

export const PROFILE = {
  name: 'Johnny Chiu',
  shortName: 'Johnny',
  role: 'Software Development Engineer',
  avatar: heroImg,
  tagline:
    'I build reliable software, cloud pipelines, and interactive web applications using',
  highlights: ['TypeScript', 'Java', 'Python', 'C', 'AWS'],
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/johnny-chiu-599945148/',
      icon: 'linkedin',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/KappaJohns',
      icon: 'github',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/john.ister/',
      icon: 'instagram',
    },
  ] satisfies SocialLink[],
};

export const QUICK_CARDS: QuickCard[] = [
  {
    id: 'projects',
    title: 'My Projects',
    description:
      'Systems programming, computer vision, compilers, and full-stack web builds.',
    href: '#projects',
    accentBg: '#e3f2ff',
    iconType: 'work',
  },
  {
    id: 'about',
    title: 'About & Education',
    description:
      'Dual B.S. in Computer Science & Mathematics at University of Maryland.',
    href: '#about',
    accentBg: '#ffe7a9',
    iconType: 'about',
  },
  {
    id: 'contact',
    title: 'Contact Me',
    description:
      'Have a role, collaboration, or engineering challenge in mind? Let’s talk.',
    href: '#contact',
    accentBg: '#dbf5f0',
    iconType: 'contact',
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'bittorrent-client',
    title: 'BitTorrent Client',
    category: 'SYSTEMS, NETWORKING',
    tags: ['C', 'TCP/IP', 'SHA-1', 'Bencode'],
    description:
      'Built a peer-to-peer BitTorrent client in C using TCP connection protocols. Parsed .torrent metafiles with SHA-1 hashing and bencode decoding to resolve tracker routing and exchange piece packets with peers.',
    repoUrl: 'https://github.com/KappaJohns/bittorrent-client',
    frameBg: '#fbebea',
    accentColor: '#f9afbc',
    mockupType: 'bittorrent',
  },
  {
    id: 'panorama-stitching',
    title: 'Panorama Stitching',
    category: 'COMPUTER VISION, IMAGE PROCESSING',
    tags: ['Python', 'NumPy', 'OpenCV'],
    description:
      'Stitches fragmented overlapping photographs into seamless wide-angle panoramas using ANMS and RANSAC homography estimation alongside Scale-Invariant Feature Transform (SIFT) keypoint matching.',
    repoUrl: 'https://github.com/KappaJohns/panorama_stitching',
    frameBg: '#eef7ff',
    accentColor: '#bae0ff',
    mockupType: 'panorama',
  },
  {
    id: 'smallc-parser',
    title: 'SmallC Parser & Evaluator',
    category: 'COMPILERS, FUNCTIONAL PROGRAMMING',
    tags: ['OCaml', 'C', 'AST', 'Regex'],
    description:
      'Evaluates and executes programs written in a subset of C using functional OCaml. Lexes source code with regular expressions into token streams and builds an Abstract Syntax Tree (AST) for deterministic execution.',
    frameBg: '#f0f0ff',
    accentColor: '#c9c9ff',
    mockupType: 'smallc',
  },
  {
    id: 'portfolio-website',
    title: 'Portfolio Website',
    category: 'WEB DEVELOPMENT, DESIGN SYSTEM',
    tags: ['React', 'TypeScript', 'Mantine', 'Framer Motion'],
    description:
      'Modernized personal engineering portfolio rebuilt in React, TypeScript, and Mantine with neo-pastel editorial layouts, interactive experience card decks, and smooth motion transitions.',
    repoUrl: 'https://github.com/KappaJohns/my_portfolio',
    frameBg: '#dbf5f0',
    accentColor: '#a7e8dc',
    mockupType: 'portfolio',
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'amazon',
    index: '(01)',
    role: 'Software Development Engineer',
    company: 'Amazon.com, Inc.',
    period: 'Jul 2022 – Jan 2023',
    logo: amazonLogo,
    logoAlt: 'Amazon logo',
    accentBg: '#e3f2ff',
    highlights: [
      'Developed Alexa skill cards using AWS CDK pipelines and Alexa Skills Kit (ASK) with Java and TypeScript, building AWS alarms and monitors to track service health.',
      'Used AWS APIs to build automated CI/CD pipelines for building and deploying services to AWS Lambda.',
      'Followed agile methodologies in planning, scoping, and progressing daily sprint deliverables.',
    ],
  },
  {
    id: 'feva',
    index: '(02)',
    role: 'Web Development Intern',
    company: 'University of Maryland (FEVA)',
    period: 'May 2021 – Aug 2021',
    logo: umdLongLogo,
    logoAlt: 'University of Maryland logo',
    accentBg: '#ffe3fb',
    highlights: [
      'Built features for Fast Event Video Annotation (FEVA), a continuous video labeling and editing web platform.',
      'Implemented and debugged front-end feature requests using Flask and JavaScript.',
      'Engineered a custom right-click context menu supporting copy, paste, and cut operations on video timeline segments.',
    ],
  },
  {
    id: 'edlyft',
    index: '(03)',
    role: 'Computer Science Mentor',
    company: 'Edlyft',
    period: 'Jun 2021 – Dec 2021',
    logo: edlyftLogo,
    logoAlt: 'Edlyft logo',
    accentBg: '#ffe7a9',
    highlights: [
      'Led a cohort of University of Maryland students through foundational computer science coursework.',
      'Hosted interactive office hours to guide students through debugging assignments and engineering projects.',
      'Planned, structured, and taught core object-oriented programming concepts in Java.',
    ],
  },
  {
    id: 'terrapin-tech',
    index: '(04)',
    role: 'Assistant Lead',
    company: 'Terrapin Tech (UMD)',
    period: 'Jun 2021 – Jun 2022',
    logo: ttLogo,
    logoAlt: 'Terrapin Tech logo',
    accentBg: '#dbf5f0',
    highlights: [
      'Diagnosed and repaired Dell and Apple hardware and operating system issues.',
      'Processed store deliveries and managed technical stock inventory.',
      'Advised students and faculty on computer hardware and software diagnostics.',
    ],
  },
  {
    id: 'recwell-trainer',
    index: '(05)',
    role: 'Personal Trainer',
    company: 'RecWell (UMD)',
    period: 'Jan 2021 – Jun 2022',
    logo: recwellLogo,
    logoAlt: 'UMD RecWell logo',
    accentBg: '#e9fac0',
    highlights: [
      'Designed and tailored individualized physical training programs for clients.',
      'Conducted baseline fitness assessments to measure strength, mobility, and endurance.',
      'Coached clients on safe workout technique and structured short- and long-term progress plans.',
    ],
  },
  {
    id: 'recwell-supervisor',
    index: '(06)',
    role: 'Weight & Fitness Supervisor',
    company: 'RecWell (UMD)',
    period: 'Jan 2019 – Jun 2022',
    logo: recwellLogo,
    logoAlt: 'UMD RecWell logo',
    accentBg: '#fbebea',
    highlights: [
      'Served as first responder for emergency situations within the recreation facility.',
      'Oversaw daily operations for over 2,000 patrons across weight room and fitness areas.',
      'Maintained patron safety standards and enforced facility operating policies.',
    ],
  },
];

export const STATS: StatItem[] = [
  { value: '2', label: 'B.S. Degrees\nCS & Mathematics' },
  { value: '3.4', label: 'Cumulative GPA\nat UMD College Park' },
  { value: '6', label: 'Roles across Tech,\nMentorship & Ops' },
  { value: '4+', label: 'Featured Engineering\nProjects' },
  { value: '2K+', label: 'Daily Patrons\nSupervised at UMD' },
];

export const EDUCATION = {
  school: 'University of Maryland, College Park',
  period: 'August 2018 – June 2022',
  logo: umdLogo,
  degrees: [
    "Bachelor's of Science in Computer Science",
    "Bachelor's of Science in Mathematics",
  ],
  gpa: '3.4 / 4.0 GPA',
  honors: 'College Park Scholars Certification in ETE Program',
};

export const SKILLS: SkillBar[] = [
  { name: 'TypeScript & JavaScript', level: 92, color: '#e3f2ff' },
  { name: 'Java & AWS (CDK / Lambda)', level: 88, color: '#e9fac0' },
  { name: 'React & Modern CSS', level: 90, color: '#ffe3fb' },
  { name: 'Python (OpenCV / Flask)', level: 86, color: '#e3e3ff' },
  { name: 'C & Systems Networking', level: 82, color: '#dbf5f0' },
  { name: 'OCaml & Compilers', level: 78, color: '#ffe7a9' },
];

export const CAPABILITIES: CapabilityPill[] = [
  { label: 'Full-Stack Web Dev', accentBg: '#e3f2ff', icon: 'code' },
  { label: 'AWS & Cloud Pipelines', accentBg: '#e9fac0', icon: 'cloud' },
  { label: 'Systems & Networking', accentBg: '#ffe3fb', icon: 'network' },
  { label: 'Computer Vision', accentBg: '#ffe7a9', icon: 'eye' },
  { label: 'Parsers & Compilers', accentBg: '#e3e3ff', icon: 'terminal' },
  { label: 'CS Mentorship', accentBg: '#dbf5f0', icon: 'users' },
  { label: 'Agile Delivery', accentBg: '#fbebea', icon: 'rocket' },
];
