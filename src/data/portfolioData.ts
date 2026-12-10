import heroAbstractImage from '../assets/images/hero_aiml_abstract_1796385924733.jpg';
import eventBookingImage from '../assets/images/project_event_booking_1796385925748.jpg';
import iplBookingImage from '../assets/images/project_ipl_booking_1796385926006.jpg';
import voiceBridgeDashboardImage from '../assets/images/dashboard.png';
import voiceBridgeSpeechToTextImage from '../assets/images/speechtotext.png';
import voiceBridgeTextToSpeechImage from '../assets/images/texttospeech.png';
import voiceBridgeHistoryImage from '../assets/images/history.png';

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
  summary: string;
  highlights: string[];
  techStack: string[];
  imagePath?: string;
  imageAlt?: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  screenshots?: { label: string; src?: string; alt: string }[];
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
  coursework: string[];
}

export const HERO_IMAGE_PATH = heroAbstractImage;

export const EDUCATION: EducationRecord = {
  institution: 'REVA University',
  location: 'Bengaluru',
  degree: 'B.Tech in Artificial Intelligence and Machine Learning',
  yearOfStudy: 'Second-Year Undergraduate',
  expectedGraduation: '2029',
  coursework: [
    'Artificial Intelligence Foundations',
    'Data Structures Using Python',
    'Data Science Using Python',
    'Web Application Engineering',
  ],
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
    id: 'voicebridge',
    title: 'VoiceBridge – Accessibility Speech Assistant',
    category: 'Accessibility Web Application',
    summary:
      'A multilingual, accessibility-first communication assistant that brings speech recognition, text-to-speech, translation, recorded-audio transcription, and transcript management together in a responsive interface.',
    highlights: [
      'Speech-to-Text: transcribe live speech in the browser, with recorded-audio upload and transcription support.',
      'Text-to-Speech: turn typed messages into spoken audio with voice, speed, and pitch controls.',
      'Multilingual Translation: translate between supported languages and view original and translated text side by side.',
      'Audio Upload: upload and preview recorded audio files for transcription.',
      'Transcript Management: copy, download, save, search, edit, and manage transcript history.',
      'Responsive and accessible interface with keyboard navigation, adjustable text, and contrast controls.',
    ],
    techStack: [
      'React 18',
      'TypeScript',
      'Vite',
      'Tailwind CSS',
      'Lucide React',
      'Web Speech API',
      'Node.js',
      'Express',
      'Supabase PostgreSQL',
    ],
    githubUrl: 'https://github.com/suvarnapatil91485-rgb/VoiceBridge',
    liveDemoUrl: 'https://voicebridge-kiha.onrender.com/?utm_source=chatgpt.com',
    imagePath: voiceBridgeDashboardImage,
    imageAlt: 'VoiceBridge dashboard interface',
    screenshots: [
      {
        label: 'Dashboard',
        src: voiceBridgeDashboardImage,
        alt: 'VoiceBridge dashboard showing the accessibility communication platform overview',
      },
      {
        label: 'Speech-to-Text',
        src: voiceBridgeSpeechToTextImage,
        alt: 'VoiceBridge speech-to-text interface with recognized and translated transcript',
      },
      {
        label: 'Text-to-Speech',
        src: voiceBridgeTextToSpeechImage,
        alt: 'VoiceBridge text-to-speech voice studio interface',
      },
      {
        label: 'History',
        src: voiceBridgeHistoryImage,
        alt: 'VoiceBridge saved transcript history interface',
      },
    ],
  },
  {
    id: 'event-ticket-booking',
    title: 'Event Ticket Booking Web Application',
    category: 'Web Application',
    summary:
      'Interactive web application for discovering live events, selecting ticket tiers, and managing seat reservations through a responsive user interface.',
    highlights: [
      'Structured event browsing and ticket tier selection flow',
      'Responsive component layout tailored for desktop and mobile screens',
      'Backend-ready booking state integration powered by modern web tooling',
    ],
    techStack: ['React.js', 'Vite', 'JavaScript', 'CSS', 'Supabase'],
    imagePath: eventBookingImage,
    imageAlt: 'Modern concert auditorium seating illuminated with deep violet and blue lighting',
  },
  {
    id: 'ipl-ticket-booking',
    title: 'IPL Ticket Booking Web Application',
    category: 'Web Application',
    summary:
      'Match-day ticket booking web application featuring fixture browsing, stadium stand selection, and streamlined reservation workflows.',
    highlights: [
      'Fixture-driven navigation with clear match and venue presentation',
      'Interactive booking workflow built with reusable React components',
      'Clean responsive styling designed for quick ticket selection on any device',
    ],
    techStack: ['React.js', 'Vite', 'JavaScript', 'HTML', 'CSS'],
    imagePath: iplBookingImage,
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
  { label: 'Resume', href: '#resume' },
] as const;
