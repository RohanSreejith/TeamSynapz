import { karthik } from './karthik';
import type { MemberProfile } from '../types/portfolio';

export const TEAM_MEMBERS: MemberProfile[] = [
  karthik,
  {
    id: 'member-02',
    slug: 'member-02',
    index: '02',
    name: '[Member 02 — Full Name]',
    monogram: '02',
    role: '[Role / Core Discipline — e.g. Full-Stack & Product Engineer]',
    specialtyTag: 'PRODUCT ENGINEERING & INTERFACE SYSTEMS',
    personalTagline:
      '[Personal tagline placeholder — e.g. Crafting zero-friction interfaces backed by rock-solid infrastructure.]',
    shortIntro:
      '[Concise 2-line introduction highlighting product sensibility, full-stack execution, and role inside Team Synapz.]',
    fullBio:
      '[Expanded personal biography placeholder: describe how you bridge visual craft with real-time engineering, turning raw prototypes into refined, judge-ready products.]',
    academicBackground:
      '[Degree, Major / Institution — Placeholder]',
    location: '[City, Country — Placeholder]',
    interests: [
      '[Design Engineering]',
      '[Real-Time Web]',
      '[Human-Computer Interaction]',
      '[Edge Infrastructure]',
    ],
    accentColor: '#d4c4a8',
    photo: {
      id: 'm2-photo',
      type: 'image',
      alt: 'Member 02 portrait placeholder',
      caption: '[Professional Portrait — Member 02]',
      kindLabel: 'PORTRAIT SLOT',
    },
    achievements: [
      {
        id: 'm2-ach-1',
        year: '[YYYY]',
        category: 'Hackathon',
        title: '[Hackathon Recognition / Best UI-UX or Overall — Placeholder]',
        issuer: '[Organising Institution]',
        description:
          '[Details of the hackathon achievement and product craftsmanship recognized by judges.]',
        media: {
          id: 'm2-ach-1-cert',
          type: 'image',
          alt: 'Certificate placeholder',
          caption: '[Supporting Certificate / Event Image]',
          kindLabel: 'CERTIFICATE',
        },
        isPlaceholder: true,
      },
      {
        id: 'm2-ach-2',
        year: '[YYYY]',
        category: 'Award',
        title: '[Individual Recognition / Innovation Award — Placeholder]',
        issuer: '[Institution / Organization]',
        description:
          '[Overview of individual distinction earned for engineering or product design excellence.]',
        isPlaceholder: true,
      },
      {
        id: 'm2-ach-3',
        year: '[YYYY]',
        category: 'Leadership',
        title: '[Design / Engineering Community Role — Placeholder]',
        issuer: '[Organization / Chapter]',
        description:
          '[Built initiatives, led product sprints, or mentored emerging student developers.]',
        isPlaceholder: true,
      },
    ],
    technicalArsenal: [
      {
        category: 'Programming Languages',
        items: [
          { name: '[TypeScript / JavaScript]', tier: 'Core' },
          { name: '[Python]', tier: 'Proficient' },
          { name: '[SQL / HTML / CSS]', tier: 'Core' },
        ],
      },
      {
        category: 'Frameworks',
        items: [
          { name: '[React / Next.js]', tier: 'Core' },
          { name: '[Node.js / FastAPI]', tier: 'Proficient' },
          { name: '[Framer Motion / Tailwind]', tier: 'Core' },
        ],
      },
      {
        category: 'AI / ML',
        items: [
          { name: '[Multimodal APIs & Streaming UI]', tier: 'Core' },
          { name: '[Prompt & Agent UX]', tier: 'Proficient' },
        ],
      },
      {
        category: 'Development Tools',
        items: [
          { name: '[Figma & Design Systems]', tier: 'Core' },
          { name: '[Vite / Monorepos]', tier: 'Core' },
          { name: '[Playwright / Testing]', tier: 'Proficient' },
        ],
      },
      {
        category: 'Cloud & Infrastructure',
        items: [
          { name: '[Vercel / Edge Runtime]', tier: 'Core' },
          { name: '[PostgreSQL / Redis]', tier: 'Proficient' },
          { name: '[Docker]', tier: 'Exploring' },
        ],
      },
      {
        category: 'Other Technical Skills',
        items: [
          { name: '[Interaction Choreography]', tier: 'Core' },
          { name: '[Accessibility (a11y)]', tier: 'Core' },
          { name: '[Product Strategy]', tier: 'Proficient' },
        ],
      },
    ],
    projects: [
      {
        id: 'm2-proj-1',
        title: '[Independent Project 01 — Placeholder]',
        year: '[YYYY]',
        role: 'Lead Designer & Full-Stack Builder',
        description:
          '[Summary of a flagship personal product or open-source UI/architecture project.]',
        techStack: ['[React]', '[TypeScript]', '[Backend]'],
        isPlaceholder: true,
      },
      {
        id: 'm2-proj-2',
        title: '[Collective Contribution — Placeholder]',
        year: '[YYYY]',
        role: 'Frontend & Experience Lead',
        description:
          '[End-to-end interface architecture, interactive telemetry, and pitch demo flow engineered for Team Synapz.]',
        techStack: ['[Next.js]', '[WebSockets]', '[Motion]'],
        isPlaceholder: true,
      },
    ],
    experience: [
      {
        id: 'm2-exp-1',
        period: '[Month YYYY — Present]',
        type: 'Internship',
        title: '[Product / Frontend Engineering Intern — Placeholder]',
        organization: '[Company / Studio]',
        description:
          '[Engineered customer-facing product surfaces, design system primitives, and performance optimizations.]',
        highlights: ['[Key delivered outcome — Placeholder]'],
        isPlaceholder: true,
      },
      {
        id: 'm2-exp-2',
        period: '[YYYY — YYYY]',
        type: 'Competition',
        title: '[Design & Build Competition Finalist — Placeholder]',
        organization: '[Competition Host]',
        description:
          '[Shipped end-to-end interactive solution under tight time constraints.]',
        isPlaceholder: true,
      },
    ],
    socials: [
      {
        platform: 'github',
        label: 'GitHub',
        href: 'https://github.com',
        handle: '[github.com/member-02]',
        isPlaceholder: true,
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        href: 'https://linkedin.com',
        handle: '[linkedin.com/in/member-02]',
        isPlaceholder: true,
      },
      {
        platform: 'email',
        label: 'Email',
        href: 'mailto:member02@teamsynapz.example',
        handle: '[member02@teamsynapz.example]',
        isPlaceholder: true,
      },
    ],
    isPlaceholder: true,
  },
  {
    id: 'member-03',
    slug: 'member-03',
    index: '03',
    name: '[Member 03 — Full Name]',
    monogram: '03',
    role: '[Role / Core Discipline — e.g. Cloud, Data & Security Engineer]',
    specialtyTag: 'INFRASTRUCTURE, DATA & SECURITY',
    personalTagline:
      '[Personal tagline placeholder — e.g. Architecting scalable pipelines and dependable core infrastructure.]',
    shortIntro:
      '[Concise 2-line introduction highlighting backend depth, cloud reliability, data pipelines, or security focus inside Team Synapz.]',
    fullBio:
      '[Expanded personal biography placeholder: describe your background in backend systems, data engineering, security, or applied research, and how you anchor Team Synapz deployments.]',
    academicBackground:
      '[Degree, Major / Institution — Placeholder]',
    location: '[City, Country — Placeholder]',
    interests: [
      '[Cloud Architecture]',
      '[Data Pipelines]',
      '[Security & Reliability]',
      '[Backend Microservices]',
    ],
    accentColor: '#a8d5ba',
    photo: {
      id: 'm3-photo',
      type: 'image',
      alt: 'Member 03 portrait placeholder',
      caption: '[Professional Portrait — Member 03]',
      kindLabel: 'PORTRAIT SLOT',
    },
    achievements: [
      {
        id: 'm3-ach-1',
        year: '[YYYY]',
        category: 'Hackathon',
        title: '[Hackathon Victory / Infrastructure Track — Placeholder]',
        issuer: '[Organising Institution]',
        description:
          '[Overview of backend/cloud reliability or data engineering excellence in competitive sprints.]',
        media: {
          id: 'm3-ach-1-cert',
          type: 'image',
          alt: 'Certificate placeholder',
          caption: '[Supporting Certificate / Event Image]',
          kindLabel: 'CERTIFICATE',
        },
        isPlaceholder: true,
      },
      {
        id: 'm3-ach-2',
        year: '[YYYY]',
        category: 'Certification',
        title: '[Cloud / Security Certification — Placeholder]',
        issuer: '[Issuing Body]',
        description:
          '[Recognized credential validating cloud architecture, DevOps, or security fundamentals.]',
        isPlaceholder: true,
      },
      {
        id: 'm3-ach-3',
        year: '[YYYY]',
        category: 'Internship',
        title: '[Engineering Internship Recognition — Placeholder]',
        issuer: '[Host Organization]',
        description:
          '[Delivered production automation, observability, or backend service improvements.]',
        isPlaceholder: true,
      },
    ],
    technicalArsenal: [
      {
        category: 'Programming Languages',
        items: [
          { name: '[Go / Python / Java]', tier: 'Core' },
          { name: '[SQL / Bash]', tier: 'Core' },
          { name: '[TypeScript]', tier: 'Proficient' },
        ],
      },
      {
        category: 'Frameworks',
        items: [
          { name: '[FastAPI / Express / Gin]', tier: 'Core' },
          { name: '[Terraform / IaC]', tier: 'Proficient' },
        ],
      },
      {
        category: 'AI / ML',
        items: [
          { name: '[MLOps & Model Serving]', tier: 'Proficient' },
          { name: '[Data Ingestion Pipelines]', tier: 'Core' },
        ],
      },
      {
        category: 'Development Tools',
        items: [
          { name: '[Docker & Compose]', tier: 'Core' },
          { name: '[GitHub Actions / CI-CD]', tier: 'Core' },
          { name: '[Observability / Prometheus]', tier: 'Proficient' },
        ],
      },
      {
        category: 'Cloud & Infrastructure',
        items: [
          { name: '[GCP / AWS]', tier: 'Core' },
          { name: '[Kubernetes / Cloud Run]', tier: 'Proficient' },
          { name: '[PostgreSQL / BigQuery]', tier: 'Core' },
        ],
      },
      {
        category: 'Other Technical Skills',
        items: [
          { name: '[API Security & Auth]', tier: 'Core' },
          { name: '[Load Testing & Profiling]', tier: 'Proficient' },
          { name: '[System Architecture]', tier: 'Core' },
        ],
      },
    ],
    projects: [
      {
        id: 'm3-proj-1',
        title: '[Independent Project 01 — Placeholder]',
        year: '[YYYY]',
        role: 'Sole Architect',
        description:
          '[Overview of an independent infrastructure, security, or data engineering project.]',
        techStack: ['[Go]', '[Docker]', '[PostgreSQL]'],
        isPlaceholder: true,
      },
      {
        id: 'm3-proj-2',
        title: '[Collective Contribution — Placeholder]',
        year: '[YYYY]',
        role: 'Cloud & Data Pipeline Lead',
        description:
          '[Engineered deployment, API resilience, and data storage layer for a Team Synapz hackathon submission.]',
        techStack: ['[Python]', '[Cloud Run]', '[Redis]'],
        isPlaceholder: true,
      },
    ],
    experience: [
      {
        id: 'm3-exp-1',
        period: '[Month YYYY — Present]',
        type: 'Internship',
        title: '[Cloud / Backend Engineering Intern — Placeholder]',
        organization: '[Company / Organization]',
        description:
          '[Built automated deployment workflows, hardened API endpoints, and optimized database query performance.]',
        highlights: ['[Key infrastructure outcome — Placeholder]'],
        isPlaceholder: true,
      },
      {
        id: 'm3-exp-2',
        period: '[YYYY — YYYY]',
        type: 'Research',
        title: '[Undergraduate Research / Lab Assistant — Placeholder]',
        organization: '[University Lab]',
        description:
          '[Contributed to experimental benchmarks, reproducible tooling, or technical documentation.]',
        isPlaceholder: true,
      },
    ],
    socials: [
      {
        platform: 'github',
        label: 'GitHub',
        href: 'https://github.com',
        handle: '[github.com/member-03]',
        isPlaceholder: true,
      },
      {
        platform: 'linkedin',
        label: 'LinkedIn',
        href: 'https://linkedin.com',
        handle: '[linkedin.com/in/member-03]',
        isPlaceholder: true,
      },
      {
        platform: 'email',
        label: 'Email',
        href: 'mailto:member03@teamsynapz.example',
        handle: '[member03@teamsynapz.example]',
        isPlaceholder: true,
      },
    ],
    isPlaceholder: true,
  },
];

export function getMemberBySlug(slug: string): MemberProfile | undefined {
  if (slug === karthik.id) return karthik;
  return TEAM_MEMBERS.find((m) => m.slug === slug);
}
