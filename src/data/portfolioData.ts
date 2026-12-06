export type RoleFilterTag = 'all' | 'voice' | 'tech' | 'lead';

export type AccentTone = 'indigo' | 'cyan' | 'emerald' | 'amber' | 'violet';

export interface SlideDefinition {
  id: string;
  index: number;
  navLabel: string;
  kicker: string;
  accentLabel: string;
}

export interface ImpactMetric {
  id: string;
  tag: string;
  value: string;
  description: string;
  tone: AccentTone;
  iconName: 'headset' | 'trending' | 'code' | 'globe';
}

export interface RoleExperience {
  id: string;
  category: string;
  title: string;
  company: string;
  period: string;
  tone: AccentTone;
  tags: Exclude<RoleFilterTag, 'all'>[];
  highlights: string[];
  focusAreas: string[];
}

export interface SkillCategory {
  id: string;
  title: string;
  subtitle: string;
  tone: AccentTone;
  iconName: 'code' | 'headphones' | 'activity' | 'terminal';
  skills: {
    name: string;
    coreMatch?: boolean;
  }[];
}

export interface TechnicalCapability {
  id: string;
  title: string;
  stack: string;
  summary: string;
  tone: AccentTone;
}

export const CONTACT_INFO = {
  name: 'Aadesh Ghodke',
  initials: 'AG',
  roleLine: 'CX Specialist · Tech & Web Dev',
  location: 'Pune, India · Global Shifts Ready',
  email: 'aadeshghodke24@gmail.com',
  phoneDisplay: '+91 8698186072',
  phoneHref: 'tel:+918698186072',
  linkedinUrl: 'https://www.linkedin.com/in/aadesh-ghodke-84b8b0231',
  portraitUrl: '/assets/aistudio/ChatGPT_Image_Oct_9__2026__07_08_09_PM_4ceee3de.png',
};

export const SLIDE_DEFINITIONS: SlideDefinition[] = [
  {
    id: 'overview',
    index: 0,
    navLabel: 'Overview',
    kicker: '01 · Executive Profile',
    accentLabel: 'Indigo & Cyan Field',
  },
  {
    id: 'impact',
    index: 1,
    navLabel: 'Impact',
    kicker: '02 · Performance & Tech Value',
    accentLabel: 'Emerald Matrix',
  },
  {
    id: 'experience',
    index: 2,
    navLabel: 'Experience',
    kicker: '03 · Global Career Timeline',
    accentLabel: 'Amber & Indigo',
  },
  {
    id: 'skills',
    index: 3,
    navLabel: 'Tech & Dev',
    kicker: '04 · Engineering & CX Stack',
    accentLabel: 'Cyan & Violet',
  },
  {
    id: 'credentials',
    index: 4,
    navLabel: 'Credentials',
    kicker: '05 · Degree, Honors & Connect',
    accentLabel: 'Emerald & Indigo',
  },
];

export const IMPACT_METRICS: ImpactMetric[] = [
  {
    id: 'voice',
    tag: 'Global CX',
    value: '4+ Years',
    description: 'International inbound voice, escalations, and multichannel support across 4 global markets',
    tone: 'indigo',
    iconName: 'headset',
  },
  {
    id: 'kpis',
    tag: 'KPI Ownership',
    value: 'CSAT · FCR',
    description: 'Coached frontline reps on CSAT, NPS, Average Handle Time, and First Call Resolution',
    tone: 'emerald',
    iconName: 'trending',
  },
  {
    id: 'tech-dev',
    tag: 'M.Sc. CS & Dev',
    value: 'M.Sc. · 3D/JS',
    description: 'M.Sc. Computer Science (MIT-WPU) skilled in React, TypeScript, Three.js, SQL, and NBN diagnostics',
    tone: 'cyan',
    iconName: 'code',
  },
  {
    id: 'global',
    tag: 'Enterprise Orgs',
    value: '4 Leaders',
    description: 'Vodafone VOIS, Tech Mahindra NBN, Teleperformance (Amazon & Flipkart), Mograsys UAE',
    tone: 'amber',
    iconName: 'globe',
  },
];

export const TECHNICAL_CAPABILITIES: TechnicalCapability[] = [
  {
    id: 'frontend-3d',
    title: 'Interactive Web & 3D Interfaces',
    stack: 'React · TypeScript · Three.js · Tailwind CSS',
    summary:
      'Building responsive, gesture-driven web applications and WebGL spatial experiences with clean component architecture.',
    tone: 'cyan',
  },
  {
    id: 'data-crm',
    title: 'Databases, CRM & Ticketing Systems',
    stack: 'SQL · Database Administration · Enterprise CRM',
    summary:
      'Structured case tracking, SLA telemetry, database administration, and MS Teams governance workflows.',
    tone: 'indigo',
  },
  {
    id: 'infra-nbn',
    title: 'Telecom, Broadband & Root-Cause Triage',
    stack: 'NBN Care · L1/L2 Diagnostics · Escalation Ops',
    summary:
      'Translating technical network and broadband faults into clear, calm resolutions for international customers.',
    tone: 'emerald',
  },
];

export const ROLE_FILTER_TABS: { id: RoleFilterTag; label: string }[] = [
  { id: 'all', label: 'All Roles (4)' },
  { id: 'voice', label: 'Voice & CX' },
  { id: 'tech', label: 'Tech & CRM' },
  { id: 'lead', label: 'Coaching & SLA' },
];

export const EXPERIENCE_ROLES: RoleExperience[] = [
  {
    id: 'vodafone-vois',
    category: 'Latest Role · Telecom',
    title: 'Senior Associate, Customer Support',
    company: 'Vodafone VOIS · Pune, India',
    period: 'Jul 2025 – Feb 2026',
    tone: 'indigo',
    tags: ['voice', 'tech', 'lead'],
    highlights: [
      'Handled international customer interactions through inbound voice, delivering clear, customer-focused resolutions.',
      'Managed escalated cases end-to-end with timely follow-ups, accurate CRM documentation, and strict SLA/KPI adherence.',
      'Coached Customer Support Representatives to elevate CSAT, optimize AHT, and boost First Call Resolution (FCR).',
      'Trained new hires on communication standards, structured troubleshooting, and retention best practices.',
    ],
    focusAreas: ['Inbound Voice', 'Team Coaching', 'Escalation Lead', 'SLA/KPI Ownership'],
  },
  {
    id: 'tech-mahindra',
    category: 'Telecom & Broadband',
    title: 'Customer Support Associate – NBN Care',
    company: 'Tech Mahindra · Pune, India',
    period: 'Feb 2025 – Jun 2025',
    tone: 'emerald',
    tags: ['tech', 'voice', 'lead'],
    highlights: [
      'Resolved technical broadband and service queries for international NBN Care customers with clarity and empathy.',
      'Coordinated across internal engineering and provisioning teams to close complex incidents within SLA targets.',
      'Maintained accurate ticketing logs and customer follow-ups to sustain high satisfaction scores.',
    ],
    focusAreas: ['NBN Broadband Care', 'Technical Triage', 'Cross-Team Sync', 'SLA & KPI'],
  },
  {
    id: 'teleperformance',
    category: 'Global E-Commerce',
    title: 'International Voice Support Executive',
    company: 'Teleperformance (Amazon & Flipkart) · Pune',
    period: 'May 2024 – Dec 2024',
    tone: 'amber',
    tags: ['voice', 'tech'],
    highlights: [
      'Delivered high-CSAT inbound voice support for global e-commerce clients with fast, accurate issue resolution.',
      'De-escalated sensitive customer complaints while documenting end-to-end case lifecycles in enterprise CRM tools.',
      'Collaborated with Amazon & Flipkart account leads to streamline recurring workflow bottlenecks.',
    ],
    focusAreas: ['Amazon & Flipkart', 'CRM Case Tracking', 'De-escalation'],
  },
  {
    id: 'mograsys',
    category: 'UAE & Multi-Country',
    title: 'Customer Support Associate',
    company: 'Mograsys Pvt Ltd (UAE-based) · Pune',
    period: 'Apr 2022 – Mar 2024',
    tone: 'violet',
    tags: ['voice', 'lead'],
    highlights: [
      'Supported international UAE and multi-region clients across voice calls, virtual meetings, and account onboarding.',
      'Built durable client relationships through proactive status updates, SLA compliance, and clear communication.',
      'Partnered with internal technical teams to resolve service issues and strengthen long-term client retention.',
    ],
    focusAreas: ['UAE Market', 'Virtual Meetings', 'Multicultural CX'],
  },
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'dev-engineering',
    title: 'Technical & Web Development',
    subtitle: 'Modern frontend, 3D WebGL, and Computer Science core',
    tone: 'cyan',
    iconName: 'code',
    skills: [
      { name: 'JavaScript / TypeScript', coreMatch: true },
      { name: 'React & Modern UI', coreMatch: true },
      { name: 'Three.js / WebGL 3D', coreMatch: true },
      { name: 'HTML5 & Tailwind CSS' },
      { name: 'SQL & Database Admin' },
      { name: 'REST APIs & Debugging' },
      { name: 'Git & Responsive Design' },
    ],
  },
  {
    id: 'tools-systems',
    title: 'Enterprise Systems & Support Tech',
    subtitle: 'Production platforms, ticketing, and diagnostics',
    tone: 'indigo',
    iconName: 'terminal',
    skills: [
      { name: 'Enterprise CRM Systems', coreMatch: true },
      { name: 'Ticketing & Escalation Tools' },
      { name: 'NBN Broadband Diagnostics' },
      { name: 'MS Teams Governance' },
      { name: 'Database Administration' },
      { name: 'Structured Call Documentation' },
    ],
  },
  {
    id: 'voice-process',
    title: 'International Voice & CX Ops',
    subtitle: 'High-empathy global customer operations',
    tone: 'emerald',
    iconName: 'headphones',
    skills: [
      { name: 'International Voice Support', coreMatch: true },
      { name: 'De-escalation & Retention' },
      { name: 'Technical Troubleshooting' },
      { name: 'Probing & Root-Cause Analysis' },
      { name: 'Team Coaching & Onboarding' },
      { name: 'Cross-Cultural Communication' },
    ],
  },
  {
    id: 'performance-metrics',
    title: 'Performance & KPI Ownership',
    subtitle: 'Measurable operational excellence',
    tone: 'amber',
    iconName: 'activity',
    skills: [
      { name: 'CSAT & NPS Growth', coreMatch: true },
      { name: 'First Call Resolution (FCR)' },
      { name: 'Average Handle Time (AHT)' },
      { name: 'SLA Adherence' },
      { name: 'Process Improvement' },
      { name: 'Escalation Management' },
    ],
  },
];

export const CERTIFICATIONS = [
  {
    title: 'TCS Soft Skills & Communication',
    issuer: 'TCSiON · 2022',
  },
  {
    title: 'MS Teams Governance & Compliance',
    issuer: 'Enterprise Collaboration',
  },
  {
    title: 'Database Administration',
    issuer: 'OfficeMaster',
  },
];

export const LANGUAGES = ['English', 'Hindi', 'Marathi'];
