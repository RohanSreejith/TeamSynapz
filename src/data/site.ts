import type { SiteConfig } from '../types/portfolio';

/**
 * Central collective configuration for Team Synapz.
 * Update copy, social URLs, and story details here.
 */
export const SITE_CONFIG: SiteConfig = {
  brandName: 'Team Synapz',
  collectiveLabel: 'TEAM SYNAPZ COLLECTIVE',
  tagline: 'Built to Think. Driven to Create. Designed to Disrupt.',
  supportingText:
    'A team of builders, problem-solvers, and innovators turning ambitious ideas into meaningful technology.',
  story: {
    eyebrow: '01 / THE COLLECTIVE',
    headline: 'Three disciplines, one shared architecture.',
    lead: 'Team Synapz is a collective of passionate technology enthusiasts united by an obsession for engineering clarity, rapid execution, and solving real-world problems under pressure.',
    body: [
      'Born out of late-night build sprints and an uncompromising standard for craft, we operate less like a temporary hackathon squad and more like an independent product laboratory.',
      'From systems architecture and applied intelligence to precision interfaces, every member brings a distinct technical lens—converging on ideas that ship fast, hold up under scrutiny, and leave a lasting mark.',
    ],
    pillars: [
      {
        index: '01',
        title: 'First-Principles Thinking',
        description:
          'We dissect complex problems down to their structural bottlenecks before writing a single line of code.',
      },
      {
        index: '02',
        title: 'Relentless Execution',
        description:
          'Concept to working prototype within hours—built with production-grade discipline, never throwaway duct tape.',
      },
      {
        index: '03',
        title: 'Design-Led Engineering',
        description:
          'Technology earns trust when its interface feels effortless. Every system we ship is crafted for human clarity.',
      },
    ],
  },
  closing: {
    statement: 'Three Minds. One Vision. Limitless Possibilities.',
    subtext:
      'Open to ambitious collaborations, technical challenges, hackathons, and conversations with builders and recruiters.',
  },
  socials: [
    {
      platform: 'github',
      label: 'GitHub',
      href: 'https://github.com',
      handle: '[github.com/team-synapz]',
      isPlaceholder: true,
    },
    {
      platform: 'linkedin',
      label: 'LinkedIn',
      href: 'https://linkedin.com',
      handle: '[linkedin.com/company/team-synapz]',
      isPlaceholder: true,
    },
    {
      platform: 'email',
      label: 'Email',
      href: 'mailto:hello@teamsynapz.example',
      handle: '[hello@teamsynapz.example]',
      isPlaceholder: true,
    },
    {
      platform: 'devpost',
      label: 'Devpost',
      href: 'https://devpost.com',
      handle: '[devpost.com/team-synapz]',
      isPlaceholder: true,
    },
  ],
  locationLabel: '[LOCATION — PLACEHOLDER]',
  foundedLabel: 'COLLECTIVE EDITION',
};
