import type { CollectiveProject } from '../types/portfolio';

/**
 * Major Projects built by Team Synapz.
 *
 * HOW TO UPDATE:
 * 1. Replace placeholder strings with verified project names, problem statements, and stack.
 * 2. Add `githubUrl` and `liveDemoUrl` when available (omit or leave undefined if private/unreleased).
 * 3. Add project screenshots or MP4 demo links in `media`.
 * 4. Set `isPlaceholder: false` once populated.
 */
export const COLLECTIVE_PROJECTS: CollectiveProject[] = [
  {
    id: 'project-01',
    index: '01',
    name: '[Project Alpha — Placeholder]',
    problemSolved:
      '[Core real-world bottleneck or domain problem addressed by this build.]',
    description:
      '[Architectural overview of the system engineered during the hackathon: key technical capabilities, end-to-end user experience, and measurable impact.]',
    techStack: ['[Language / Core]', '[Framework]', '[AI / Data Layer]', '[Cloud / Infra]'],
    hackathon: '[Associated Hackathon / Event — Placeholder]',
    year: '[YYYY]',
    media: [
      {
        id: 'p1-screen',
        type: 'image',
        alt: 'Project Alpha interface preview placeholder',
        caption: '[Primary Product Interface / Architecture Preview]',
        kindLabel: 'SCREENSHOT',
      },
      {
        id: 'p1-demo',
        type: 'video',
        alt: 'Project Alpha demo reel placeholder',
        caption: '[Live Walkthrough / Demo Video Slot]',
        kindLabel: 'DEMO VIDEO',
      },
    ],
    githubUrl: undefined,
    liveDemoUrl: undefined,
    isPlaceholder: true,
  },
  {
    id: 'project-02',
    index: '02',
    name: '[Project Beta — Placeholder]',
    problemSolved:
      '[Specific operational or human-centered inefficiency solved by this platform.]',
    description:
      '[Concise narrative detailing the system pipeline, real-time capabilities, and why the architectural approach stood out under competition constraints.]',
    techStack: ['[Frontend Stack]', '[Backend / API]', '[Database]', '[Tooling]'],
    hackathon: '[Associated Hackathon / Event — Placeholder]',
    year: '[YYYY]',
    media: [
      {
        id: 'p2-screen',
        type: 'image',
        alt: 'Project Beta interface preview placeholder',
        caption: '[System Telemetry & Dashboard Preview]',
        kindLabel: 'SCREENSHOT',
      },
    ],
    githubUrl: undefined,
    liveDemoUrl: undefined,
    isPlaceholder: true,
  },
  {
    id: 'project-03',
    index: '03',
    name: '[Project Gamma — Placeholder]',
    problemSolved:
      '[Critical challenge identified and resolved through hardware/software or AI integration.]',
    description:
      '[Summary of the solution architecture, latency/accuracy trade-offs solved, and how the prototype was validated live.]',
    techStack: ['[Core Engine]', '[ML / Inference]', '[Interface]', '[Deployment]'],
    hackathon: '[Associated Hackathon / Event — Placeholder]',
    year: '[YYYY]',
    media: [
      {
        id: 'p3-screen',
        type: 'image',
        alt: 'Project Gamma screenshot placeholder',
        caption: '[Prototype Screenshot / Technical Diagram]',
        kindLabel: 'SCREENSHOT',
      },
    ],
    githubUrl: undefined,
    liveDemoUrl: undefined,
    isPlaceholder: true,
  },
  {
    id: 'project-04',
    index: '04',
    name: '[Project Delta — Placeholder]',
    problemSolved:
      '[Focused problem domain tackled in rapid-sprint engineering mode.]',
    description:
      '[Description of the core workflow, developer ergonomics or user outcome, and extensible design built by Team Synapz.]',
    techStack: ['[TypeScript]', '[Systems / Cloud]', '[UI Architecture]', '[API]'],
    hackathon: '[Associated Hackathon / Event — Placeholder]',
    year: '[YYYY]',
    media: [
      {
        id: 'p4-screen',
        type: 'image',
        alt: 'Project Delta screenshot placeholder',
        caption: '[Interface & Workflow Preview]',
        kindLabel: 'SCREENSHOT',
      },
    ],
    githubUrl: undefined,
    liveDemoUrl: undefined,
    isPlaceholder: true,
  },
];
