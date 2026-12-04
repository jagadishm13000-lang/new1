import type { LucideIcon } from 'lucide-react';
import {
  Activity,
  HeartHandshake,
  Briefcase,
  Users,
  BookOpen,
  ShieldCheck,
} from 'lucide-react';

export type FeatureCategoryId =
  | 'all'
  | 'health-physical'
  | 'mental-health'
  | 'workplace-financial'
  | 'community-social'
  | 'expert-education'
  | 'technical-ux';

export interface FeaturePillar {
  id: Exclude<FeatureCategoryId, 'all'>;
  index: string;
  shortLabel: string;
  title: string;
  summary: string;
  icon: LucideIcon;
  gridSpan: string;
  items: string[];
}

export const FEATURE_PILLARS: FeaturePillar[] = [
  {
    id: 'health-physical',
    index: '01',
    shortLabel: 'Health & Physical',
    title: 'Health & Physical Tracking',
    summary:
      'Daily symptom logging, clinical reminders, active labor counters, and trimester-guided care.',
    icon: Activity,
    gridSpan: 'lg:col-span-7',
    items: [
      'Symptom and mood tracker',
      'Appointment and medication reminders',
      'Due date, contraction, and kick counters',
      'Telehealth/doctor booking integration',
      'Trimester-specific exercise and nutrition guides',
    ],
  },
  {
    id: 'mental-health',
    index: '02',
    shortLabel: 'Mental Health',
    title: 'Mental Health & Emotional Support',
    summary:
      'Calm grounding practices, private reflection, moderated peer circles, and specialist access.',
    icon: HeartHandshake,
    gridSpan: 'lg:col-span-5',
    items: [
      'Guided meditations and breathing exercises',
      'Anonymous, moderated peer support forums',
      'Private digital mood journal',
      'Directory of maternal mental health specialists',
    ],
  },
  {
    id: 'workplace-financial',
    index: '03',
    shortLabel: 'Workplace & Financial',
    title: 'Workplace & Financial Tools',
    summary:
      'Clear leave documentation, family budgeting, and coverage navigation before arrival.',
    icon: Briefcase,
    gridSpan: 'lg:col-span-4',
    items: [
      'Maternity leave rights guide and HR template letters',
      'Interactive pregnancy and baby budget planner',
      'Health insurance and benefits navigator',
    ],
  },
  {
    id: 'community-social',
    index: '04',
    shortLabel: 'Community',
    title: 'Community & Social Connection',
    summary:
      'Resources that bring partners, nearby parents, and trusted local gear exchanges together.',
    icon: Users,
    gridSpan: 'lg:col-span-4',
    items: [
      'Partner and family education portal',
      'Local prenatal meetup and group finder',
      'Community baby gear swap or hand-me-down marketplace',
    ],
  },
  {
    id: 'expert-education',
    index: '05',
    shortLabel: 'Expert & Education',
    title: 'Expert Access & Education',
    summary:
      'Clinically reviewed Q&A, week-by-week milestones, and evidence-backed clarity.',
    icon: BookOpen,
    gridSpan: 'lg:col-span-4',
    items: [
      '"Ask an Expert" Q&A section (dietitians, PTs, doctors)',
      'Personalized week-by-week pregnancy roadmap',
      'Evidence-based myth-busting database',
    ],
  },
  {
    id: 'technical-ux',
    index: '06',
    shortLabel: 'Privacy & UX',
    title: 'Technical & User Experience (UX)',
    summary:
      'Built on strict medical data protection, mobile ergonomics, late-night comfort, and inclusive access.',
    icon: ShieldCheck,
    gridSpan: 'lg:col-span-12',
    items: [
      'Strict data privacy and security (HIPAA/GDPR compliance)',
      'Mobile-first, responsive design',
      'Dark mode (for late-night browsing)',
      'Accessibility features (screen reader compatibility, high contrast)',
    ],
  },
];
