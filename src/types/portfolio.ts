export interface MediaAsset {
  id: string;
  type: 'image' | 'video';
  /** Provide a public path (e.g. '/images/win-01.jpg') or external URL when ready. Leave undefined for architectural placeholder frame. */
  src?: string;
  alt: string;
  caption: string;
  kindLabel?: string; // e.g., 'Event Photo', 'Certificate', 'System Architecture', 'Demo Reel'
}

export interface SocialLink {
  platform: 'github' | 'linkedin' | 'email' | 'website' | 'x' | 'devpost';
  label: string;
  href: string;
  handle?: string;
  isPlaceholder?: boolean;
}

export interface SiteConfig {
  brandName: string;
  collectiveLabel: string;
  tagline: string;
  supportingText: string;
  story: {
    eyebrow: string;
    headline: string;
    lead: string;
    body: string[];
    pillars: {
      index: string;
      title: string;
      description: string;
    }[];
  };
  closing: {
    statement: string;
    subtext: string;
  };
  socials: SocialLink[];
  locationLabel: string;
  foundedLabel: string;
}

export interface CollectiveAchievement {
  id: string;
  index: string;
  tier: 'flagship' | 'notable';
  eventName: string;
  award: string;
  prizeMoney?: string;
  organizer: string;
  year: string;
  description: string;
  projectBuilt?: string;
  media: MediaAsset[];
  isPlaceholder: boolean;
}

export interface CollectiveProject {
  id: string;
  index: string;
  name: string;
  problemSolved: string;
  description: string;
  techStack: string[];
  hackathon: string;
  year: string;
  media: MediaAsset[];
  githubUrl?: string;
  liveDemoUrl?: string;
  isPlaceholder: boolean;
}

export type SkillTier = 'Core' | 'Proficient' | 'Exploring';

export interface SkillItem {
  name: string;
  tier: SkillTier;
  context?: string;
}

export interface SkillCategory {
  category:
    | 'Programming Languages'
    | 'Frameworks'
    | 'AI / ML'
    | 'Development Tools'
    | 'Cloud & Infrastructure'
    | 'Other Technical Skills';
  items: SkillItem[];
}

export type MemberAchievementCategory =
  | 'Hackathon'
  | 'Award'
  | 'Scholarship'
  | 'Certification'
  | 'Internship'
  | 'Leadership'
  | 'Competition';

export interface MemberAchievement {
  id: string;
  year: string;
  category: MemberAchievementCategory;
  title: string;
  issuer: string;
  description: string;
  media?: MediaAsset;
  isPlaceholder: boolean;
}

export interface MemberProject {
  id: string;
  title: string;
  year: string;
  role: string;
  description: string;
  techStack: string[];
  githubUrl?: string;
  liveDemoUrl?: string;
  media?: MediaAsset;
  isPlaceholder: boolean;
}

export interface ExperienceItem {
  id: string;
  period: string;
  type: 'Internship' | 'Leadership' | 'Workshop' | 'Competition' | 'Research';
  title: string;
  organization: string;
  description: string;
  highlights?: string[];
  isPlaceholder: boolean;
}

export interface PortfolioEntry {
  name: string;
  date: string;
  text: string;
  media?: MediaAsset[];
}

export interface PortfolioDetails {
  identities: string;
  facts: string[];
  stats: [string, string][];
  prizeNote: string;
  academicDetails: string;
  about: string[];
  strengths: string[];
  skills: [string, string][];
  events: (PortfolioEntry & {
    result: string;
    host: string;
    prize?: string;
    url?: string;
    media: MediaAsset[];
  })[];
  otherEvents: string;
  groups: { title: string; items: PortfolioEntry[] }[];
}

export interface MemberProfile {
  portfolio?: PortfolioDetails;
  id: string;
  slug: string;
  index: string;
  name: string;
  monogram: string;
  role: string;
  specialtyTag: string;
  personalTagline: string;
  shortIntro: string;
  fullBio: string;
  academicBackground: string;
  location: string;
  interests: string[];
  /** Subtle signature accent hex used sparingly on the member's dedicated page */
  accentColor: string;
  photo?: MediaAsset;
  achievements: MemberAchievement[];
  technicalArsenal: SkillCategory[];
  projects: MemberProject[];
  experience: ExperienceItem[];
  socials: SocialLink[];
  isPlaceholder: boolean;
}
