import type { CollectiveAchievement } from '../types/portfolio';

/**
 * Digital Trophy Room — Collective Hackathon Victories & Recognitions.
 *
 * HOW TO UPDATE:
 * 1. Replace placeholder strings with your verified event details.
 * 2. Set `isPlaceholder: false` once real details are added.
 * 3. Add real event photos or certificate images to `/public/images/` and set `src` on each MediaAsset.
 * 4. Use `tier: 'flagship'` for your highest-prestige victories so they receive full editorial spotlighting.
 */
export const COLLECTIVE_ACHIEVEMENTS: CollectiveAchievement[] = [
  {
    id: 'victory-01',
    index: '01',
    tier: 'flagship',
    eventName: '[Flagship Hackathon / National Event — Placeholder 01]',
    award: '[Award / Position Secured — e.g. 1st Place Overall]',
    prizeMoney: '[Prize Money — If Applicable]',
    organizer: '[Organising Institution / Company]',
    year: '[YYYY]',
    projectBuilt: '[Winning Project Name]',
    description:
      '[Concise editorial summary of the victory: problem domain, competitive scale, what Team Synapz engineered, and why the judges selected your solution.]',
    media: [
      {
        id: 'v1-photo',
        type: 'image',
        alt: 'Flagship hackathon stage photograph placeholder',
        caption: '[Event Photograph — Award Ceremony / Team Stage Moment]',
        kindLabel: 'EVENT PHOTOGRAPH',
      },
      {
        id: 'v1-cert',
        type: 'image',
        alt: 'Flagship hackathon official certificate placeholder',
        caption: '[Official Winner Certificate / Trophy Verification]',
        kindLabel: 'CERTIFICATE',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'victory-02',
    index: '02',
    tier: 'flagship',
    eventName: '[Major Hackathon / Innovation Challenge — Placeholder 02]',
    award: '[Award / Track Victory — Placeholder]',
    prizeMoney: '[Prize Money — If Applicable]',
    organizer: '[Organising Institution / Sponsor]',
    year: '[YYYY]',
    projectBuilt: '[Associated Project Name]',
    description:
      '[Editorial overview of the challenge, technical breakthrough delivered during the sprint, and key recognition earned by the collective.]',
    media: [
      {
        id: 'v2-photo',
        type: 'image',
        alt: 'Major hackathon event photograph placeholder',
        caption: '[Event Photograph — Finalist Pitch / Demo Booth]',
        kindLabel: 'EVENT PHOTOGRAPH',
      },
      {
        id: 'v2-cert',
        type: 'image',
        alt: 'Major hackathon certificate placeholder',
        caption: '[Certificate / Award Recognition]',
        kindLabel: 'CERTIFICATE',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'victory-03',
    index: '03',
    tier: 'notable',
    eventName: '[Regional / University Hackathon — Placeholder 03]',
    award: '[Position / Special Category Award]',
    prizeMoney: '[Prize / Grant — Optional]',
    organizer: '[Organising Body]',
    year: '[YYYY]',
    projectBuilt: '[Project Name]',
    description:
      '[Brief summary of the build, engineering constraints overcome, and recognition received from the judging panel.]',
    media: [
      {
        id: 'v3-cert',
        type: 'image',
        alt: 'Certificate placeholder',
        caption: '[Certificate / Event Snapshot]',
        kindLabel: 'CERTIFICATE',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'victory-04',
    index: '04',
    tier: 'notable',
    eventName: '[Industry / Sponsor Track Hackathon — Placeholder 04]',
    award: '[Award / Finalist Recognition]',
    prizeMoney: '[Prize — Optional]',
    organizer: '[Organising Company / Community]',
    year: '[YYYY]',
    projectBuilt: '[Project Name]',
    description:
      '[Brief summary of the track challenge and how Team Synapz architected an end-to-end solution under deadline.]',
    media: [
      {
        id: 'v4-photo',
        type: 'image',
        alt: 'Event media placeholder',
        caption: '[Event Photo / Certificate]',
        kindLabel: 'EVENT MEDIA',
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'victory-05',
    index: '05',
    tier: 'notable',
    eventName: '[Open Innovation / Tech Fest Event — Placeholder 05]',
    award: '[Award / Ranking Secured]',
    organizer: '[Organising Institution]',
    year: '[YYYY]',
    projectBuilt: '[Project Name]',
    description:
      '[Concise description of the achievement, technical highlight, and impact demonstrated to evaluators.]',
    media: [
      {
        id: 'v5-cert',
        type: 'image',
        alt: 'Achievement certificate placeholder',
        caption: '[Official Certificate]',
        kindLabel: 'CERTIFICATE',
      },
    ],
    isPlaceholder: true,
  },
];
