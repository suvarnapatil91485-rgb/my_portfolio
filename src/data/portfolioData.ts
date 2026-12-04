export type SkillCategory = 'Languages' | 'Frontend' | 'Backend & Tools';

export interface SkillItem {
  name: string;
  category: SkillCategory;
  shortCode: string;
}

export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  imagePath: string;
  imageAlt: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  domain: string;
}

export interface EducationRecord {
  institution: string;
  location: string;
  degree: string;
  yearOfStudy: string;
  expectedGraduation: string;
}

export const HERO_IMAGE_PATH = '/src/assets/images/hero_aiml_abstract_1796385924733.jpg';

export const EDUCATION: EducationRecord = {
  institution: 'REVA University',
  location: 'Bengaluru',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  yearOfStudy: 'Second-Year Undergraduate',
  expectedGraduation: '2029',
};

export const SKILLS: SkillItem[] = [
  { name: 'Python', category: 'Languages', shortCode: 'PY' },
  { name: 'JavaScript', category: 'Languages', shortCode: 'JS' },
  { name: 'React.js', category: 'Frontend', shortCode: 'RX' },
  { name: 'Vite', category: 'Frontend', shortCode: 'VT' },
  { name: 'HTML', category: 'Frontend', shortCode: 'HT' },
  { name: 'CSS', category: 'Frontend', shortCode: 'CS' },
  { name: 'Supabase', category: 'Backend & Tools', shortCode: 'SB' },
  { name: 'Git', category: 'Backend & Tools', shortCode: 'GT' },
  { name: 'GitHub', category: 'Backend & Tools', shortCode: 'GH' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'event-ticket-booking',
    title: 'Event Ticket Booking Web Application',
    category: 'Web Application',
    imagePath: '/src/assets/images/project_event_booking_1796385925748.jpg',
    imageAlt: 'Modern concert auditorium seating illuminated with deep violet and blue lighting',
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Web Application',
    category: 'Web Application',
    imagePath: '/src/assets/images/project_ipl_booking_1796385926006.jpg',
    imageAlt: 'Twilight cricket stadium bowl with illuminated floodlight towers',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'nptel-dsa-python',
    title: 'Data Structures Using Python',
    issuer: 'NPTEL',
    domain: 'Algorithms & Data Structures',
  },
  {
    id: 'ibm-ds-python',
    title: 'Data Science Using Python',
    issuer: 'IBM',
    domain: 'Data Science',
  },
  {
    id: 'simplilearn-intro-ai',
    title: 'Introduction to AI',
    issuer: 'Simplilearn',
    domain: 'Artificial Intelligence',
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
] as const;
