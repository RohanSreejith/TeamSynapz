import { MemberPortfolio } from '../components/MemberPortfolio';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Code2,
  ExternalLink,
  Eye,
  GraduationCap,
  MapPin,
  Sparkles,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams } from 'react-router-dom';
import { PageTransition } from '../components/layout/PageTransition';
import { LightboxModal } from '../components/ui/LightboxModal';
import { PlaceholderBadge } from '../components/ui/PlaceholderBadge';
import { Reveal } from '../components/ui/Reveal';
import { SocialIcon } from '../components/ui/SocialIcon';
import { ArchitecturalFrame } from '../components/visuals/ArchitecturalFrame';
import { TEAM_MEMBERS, getMemberBySlug } from '../data/members';
import { handleSpotlightMove } from '../hooks/useSpotlight';
import { useDocumentTitle } from '../hooks/useDocumentTitle';
import type {
  MediaAsset,
  MemberAchievementCategory,
  SkillTier,
} from '../types/portfolio';

function TierIndicator({
  tier,
  accentColor,
}: {
  tier: SkillTier;
  accentColor: string;
}) {
  const filledCount = tier === 'Core' ? 3 : tier === 'Proficient' ? 2 : 1;
  return (
    <div className="flex items-center gap-2" title={`Depth: ${tier}`}>
      <span className="font-mono text-[10px] tracking-[0.12em] text-[#9a9aa6] uppercase">
        {tier}
      </span>
      <div className="flex items-center gap-1" aria-hidden="true">
        {[1, 2, 3].map((dot) => (
          <span
            key={dot}
            className="h-1.5 w-1.5 rounded-full transition-colors"
            style={{
              backgroundColor:
                dot <= filledCount ? accentColor : 'rgba(255,255,255,0.12)',
            }}
          />
        ))}
      </div>
    </div>
  );
}

export function MemberPage() {
  const { slug = '' } = useParams<{ slug: string }>();
  const member = getMemberBySlug(slug);

  const [selectedCategory, setSelectedCategory] = useState<
    MemberAchievementCategory | 'All'
  >('All');
  const [lightbox, setLightbox] = useState<{
    assets: MediaAsset[];
    title: string;
    subtitle: string;
  } | null>(null);

  useEffect(() => {
    setSelectedCategory('All');
    setLightbox(null);
  }, [slug]);

  useDocumentTitle(
    member ? `${member.name} — Team Synapz` : 'Member Not Found — Team Synapz',
    member?.shortIntro
  );

  const categories = useMemo(() => {
    if (!member) return [];
    const unique = Array.from(
      new Set(member.achievements.map((a) => a.category))
    );
    return ['All', ...unique] as const;
  }, [member]);

  if (!member) {
    return <Navigate to="/404" replace />;
  }

  const currentIdx = TEAM_MEMBERS.findIndex((m) => m.id === member.id);
  const prevMember =
    TEAM_MEMBERS[(currentIdx - 1 + TEAM_MEMBERS.length) % TEAM_MEMBERS.length];
  const nextMember = TEAM_MEMBERS[(currentIdx + 1) % TEAM_MEMBERS.length];

  const filteredAchievements =
    selectedCategory === 'All'
      ? member.achievements
      : member.achievements.filter((a) => a.category === selectedCategory);

  return (
    <PageTransition>
      <main className="min-h-screen bg-[#060608] pt-24 pb-24">
        {/* Top Sub-bar: Breadcrumb & Quick Member Switcher */}
        <div className="border-b border-white/[0.08] bg-[#08080b]">
          <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-6 py-4 lg:px-10">
            <Link
              to="/#team"
              className="group inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.16em] text-[#9a9aa6] uppercase transition-colors hover:text-[#f4f4f6]"
            >
              <ArrowLeft className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-x-0.5" />
              <span>Back to Team Synapz</span>
            </Link>

            <div className="flex items-center gap-2">
              {TEAM_MEMBERS.map((m) => {
                const active = m.id === member.id;
                return (
                  <Link
                    key={m.id}
                    to={`/team/${m.slug}`}
                    className={`flex items-center gap-2 border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-all ${
                      active
                        ? 'border-white/30 bg-white/[0.06] text-[#f4f4f6]'
                        : 'border-white/[0.07] text-[#5c5c68] hover:border-white/20 hover:text-[#9a9aa6]'
                    }`}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: m.accentColor }}
                    />
                    <span>{m.index}</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </div>

        {member.portfolio ? (
          <MemberPortfolio member={member} details={member.portfolio} />
        ) : (
          <>
        {/* 1. PERSONAL INTRODUCTION */}
        <section className="relative overflow-hidden border-b border-white/[0.08] py-16 sm:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-40"
            style={{
              background: `radial-gradient(ellipse 65% 50% at 80% 10%, ${member.accentColor}14, transparent 70%)`,
            }}
          />

          <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
            <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
              {/* Left Portrait */}
              <div className="lg:col-span-4">
                <Reveal y={18}>
                  <ArchitecturalFrame
                    asset={member.photo}
                    aspectClass="aspect-[4/4.5]"
                    monogram={member.monogram}
                    accentColor={member.accentColor}
                    variant="portrait"
                  />
                  <div className="mt-4 flex items-center justify-between font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                    <span>MEMBER // {member.index}</span>
                    {member.isPlaceholder && <PlaceholderBadge />}
                  </div>
                </Reveal>
              </div>

              {/* Right Intro Details */}
              <div className="lg:col-span-8">
                <Reveal y={14}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span
                      className="h-2 w-2 rounded-full"
                      style={{ backgroundColor: member.accentColor }}
                    />
                    <span
                      className="font-mono text-[11px] tracking-[0.2em] uppercase"
                      style={{ color: member.accentColor }}
                    >
                      {member.specialtyTag}
                    </span>
                  </div>
                </Reveal>

                <Reveal delay={0.06} y={22}>
                  <h1 className="mt-4 font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-[#f4f4f6] sm:text-6xl">
                    {member.name}
                  </h1>
                </Reveal>

                <Reveal delay={0.1} y={18}>
                  <p className="mt-3 text-lg font-medium text-[#d4c4a8] sm:text-xl">
                    {member.role}
                  </p>
                </Reveal>

                <Reveal delay={0.14} y={18}>
                  <p className="mt-6 font-serif text-2xl leading-snug italic text-[#f4f4f6]/90 sm:text-3xl">
                    “{member.personalTagline}”
                  </p>
                </Reveal>

                <Reveal delay={0.18} y={16}>
                  <div className="mt-6 space-y-4 text-base leading-relaxed text-[#9a9aa6]">
                    <p className="text-[#f4f4f6]/85">{member.shortIntro}</p>
                    <p>{member.fullBio}</p>
                  </div>
                </Reveal>

                {/* Background & Location */}
                <Reveal delay={0.22} y={16}>
                  <div className="mt-8 grid gap-4 border-y border-white/[0.08] py-6 sm:grid-cols-2">
                    <div className="flex items-start gap-3">
                      <GraduationCap className="mt-0.5 h-4 w-4 shrink-0 text-[#9a9aa6]" />
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#5c5c68] uppercase">
                          Academic / Professional Background
                        </span>
                        <p className="mt-1 text-sm text-[#f4f4f6]/90">
                          {member.academicBackground}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9a9aa6]" />
                      <div>
                        <span className="font-mono text-[10px] tracking-[0.16em] text-[#5c5c68] uppercase">
                          Base
                        </span>
                        <p className="mt-1 text-sm text-[#f4f4f6]/90">
                          {member.location}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Areas of Interest & Socials */}
                <Reveal delay={0.26} y={14}>
                  <div className="mt-7 flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
                    <div>
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                        Areas of Interest
                      </span>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {member.interests.map((interest) => (
                          <span
                            key={interest}
                            className="border border-white/[0.1] bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-[#f4f4f6]/85"
                          >
                            {interest}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {member.socials.map((s) => (
                        <a
                          key={s.label}
                          href={s.href}
                          target={s.platform === 'email' ? undefined : '_blank'}
                          rel={
                            s.platform === 'email'
                              ? undefined
                              : 'noopener noreferrer'
                          }
                          className="inline-flex items-center gap-2 border border-white/15 bg-[#0b0b0f] px-3.5 py-2 font-mono text-[11px] tracking-[0.12em] text-[#f4f4f6] uppercase transition-colors hover:border-white/40 hover:bg-white/[0.06]"
                        >
                          <SocialIcon platform={s.platform} className="h-3.5 w-3.5" />
                          <span>{s.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </Reveal>
              </div>
            </div>
          </div>
        </section>

        {/* 2. INDIVIDUAL ACHIEVEMENTS TIMELINE */}
        <section className="border-b border-white/[0.08] bg-[#08080b] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                  01 / INDIVIDUAL ACCOMPLISHMENTS
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-5xl">
                  Achievements &{' '}
                  <span className="font-serif font-normal italic text-[#d4c4a8]">
                    Milestones.
                  </span>
                </h2>
              </div>

              {/* Category filter pills */}
              <div className="flex flex-wrap gap-2">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setSelectedCategory(cat)}
                      className={`cursor-pointer border px-3 py-1.5 font-mono text-[10px] tracking-[0.14em] uppercase transition-colors ${
                        isActive
                          ? 'border-[#f4f4f6] bg-[#f4f4f6] text-[#060608]'
                          : 'border-white/12 bg-transparent text-[#9a9aa6] hover:border-white/30 hover:text-[#f4f4f6]'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="relative space-y-6 border-l border-white/[0.1] pl-6 sm:pl-10">
              {filteredAchievements.map((ach, idx) => (
                <Reveal key={ach.id} delay={idx * 0.05} y={18}>
                  <article
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card relative border border-white/[0.08] bg-[#0b0b0f] p-6 transition-colors hover:border-white/20 sm:p-8"
                  >
                    {/* Timeline node */}
                    <span
                      className="absolute top-8 -left-[31px] h-2.5 w-2.5 rounded-full border-2 border-[#08080b] sm:-left-[47px]"
                      style={{ backgroundColor: member.accentColor }}
                    />

                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="font-mono text-xs font-medium text-[#f4f4f6]">
                          {ach.year}
                        </span>
                        <span
                          className="border px-2.5 py-0.5 font-mono text-[10px] tracking-[0.14em] uppercase"
                          style={{
                            borderColor: `${member.accentColor}45`,
                            color: member.accentColor,
                          }}
                        >
                          {ach.category}
                        </span>
                        {ach.isPlaceholder && <PlaceholderBadge />}
                      </div>

                      <span className="font-mono text-xs text-[#5c5c68]">
                        {ach.issuer}
                      </span>
                    </div>

                    <h3 className="mt-4 font-display text-xl font-bold tracking-[-0.02em] text-[#f4f4f6] sm:text-2xl">
                      {ach.title}
                    </h3>

                    <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#9a9aa6] sm:text-base">
                      {ach.description}
                    </p>

                    {ach.media && (
                      <div className="mt-5">
                        <button
                          type="button"
                          onClick={() =>
                            setLightbox({
                              assets: [ach.media!],
                              title: ach.title,
                              subtitle: `${ach.issuer} · ${ach.year}`,
                            })
                          }
                          className="inline-flex cursor-pointer items-center gap-2 border border-white/12 bg-white/[0.02] px-3.5 py-2 font-mono text-[10px] tracking-[0.16em] text-[#9a9aa6] uppercase transition-colors hover:border-white/30 hover:text-[#f4f4f6]"
                        >
                          <Eye className="h-3.5 w-3.5" />
                          <span>Inspect Supporting Certificate / Image</span>
                        </button>
                      </div>
                    )}
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 3. TECHNICAL ARSENAL (NO PERCENTAGE BARS) */}
        <section className="border-b border-white/[0.08] bg-[#060608] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-12 flex flex-col justify-between gap-6 border-b border-white/[0.08] pb-8 lg:flex-row lg:items-end">
              <div>
                <p className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                  02 / TECHNICAL ARSENAL
                </p>
                <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-5xl">
                  Systems, Stack &{' '}
                  <span className="font-serif font-normal italic text-[#d4c4a8]">
                    Craft.
                  </span>
                </h2>
              </div>

              <div className="flex items-center gap-5 font-mono text-[10px] tracking-[0.14em] text-[#5c5c68] uppercase">
                <span className="inline-flex items-center gap-1.5">
                  <Sparkles className="h-3 w-3" style={{ color: member.accentColor }} />
                  Matrix Depth: Core · Proficient · Exploring
                </span>
              </div>
            </div>

            <div className="grid gap-px border border-white/[0.08] bg-white/[0.08] md:grid-cols-2 lg:grid-cols-3">
              {member.technicalArsenal.map((group, idx) => (
                <Reveal key={group.category} delay={idx * 0.05} y={16}>
                  <div
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card flex h-full flex-col justify-between bg-[#09090d] p-7 transition-colors hover:bg-[#0e0e13]"
                  >
                    <div>
                      <div className="flex items-center justify-between border-b border-white/[0.07] pb-4">
                        <h3 className="font-mono text-xs font-medium tracking-[0.16em] text-[#f4f4f6] uppercase">
                          {group.category}
                        </h3>
                        <span className="font-mono text-[10px] text-[#5c5c68]">
                          0{idx + 1}
                        </span>
                      </div>

                      <ul className="mt-5 space-y-4">
                        {group.items.map((skill) => (
                          <li
                            key={skill.name}
                            className="flex items-start justify-between gap-3"
                          >
                            <div>
                              <span className="text-sm font-medium text-[#f4f4f6]/90">
                                {skill.name}
                              </span>
                              {skill.context && (
                                <p className="mt-0.5 text-xs text-[#5c5c68]">
                                  {skill.context}
                                </p>
                              )}
                            </div>
                            <TierIndicator
                              tier={skill.tier}
                              accentColor={member.accentColor}
                            />
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 4. PROJECTS & CONTRIBUTIONS */}
        <section className="border-b border-white/[0.08] bg-[#08080b] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-12 border-b border-white/[0.08] pb-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                03 / PROJECTS & CONTRIBUTIONS
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-5xl">
                Selected{' '}
                <span className="font-serif font-normal italic text-[#d4c4a8]">
                  Builds.
                </span>
              </h2>
            </div>

            <div className="grid gap-6 md:grid-cols-2">
              {member.projects.map((proj, idx) => (
                <Reveal key={proj.id} delay={idx * 0.08} y={20}>
                  <article
                    onMouseMove={handleSpotlightMove}
                    className="spotlight-card flex h-full flex-col justify-between border border-white/[0.08] bg-[#0b0b0f] p-7 transition-colors hover:border-white/20"
                  >
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="font-mono text-[11px] tracking-[0.14em] uppercase"
                          style={{ color: member.accentColor }}
                        >
                          {proj.role} · {proj.year}
                        </span>
                        {proj.isPlaceholder && <PlaceholderBadge />}
                      </div>

                      <h3 className="mt-4 font-display text-2xl font-bold tracking-[-0.02em] text-[#f4f4f6]">
                        {proj.title}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#9a9aa6] sm:text-base">
                        {proj.description}
                      </p>
                    </div>

                    <div className="mt-7 border-t border-white/[0.07] pt-5">
                      <div className="flex flex-wrap gap-2">
                        {proj.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="border border-white/[0.1] bg-white/[0.03] px-2.5 py-1 font-mono text-[11px] text-[#f4f4f6]/80"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      {(proj.githubUrl || proj.liveDemoUrl) && (
                        <div className="mt-5 flex flex-wrap gap-3">
                          {proj.githubUrl && (
                            <a
                              href={proj.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#f4f4f6] uppercase hover:underline"
                            >
                              <Code2 className="h-3.5 w-3.5" />
                              <span>GitHub</span>
                            </a>
                          )}
                          {proj.liveDemoUrl && (
                            <a
                              href={proj.liveDemoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1.5 font-mono text-[11px] text-[#d4c4a8] uppercase hover:underline"
                            >
                              <ExternalLink className="h-3.5 w-3.5" />
                              <span>Live Demo</span>
                            </a>
                          )}
                        </div>
                      )}
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 5. EXPERIENCE & JOURNEY */}
        <section className="border-b border-white/[0.08] bg-[#060608] py-20 sm:py-28">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <div className="mb-12 border-b border-white/[0.08] pb-8">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                04 / EXPERIENCE & JOURNEY
              </p>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-5xl">
                Roles &{' '}
                <span className="font-serif font-normal italic text-[#d4c4a8]">
                  Trajectory.
                </span>
              </h2>
            </div>

            <div className="divide-y divide-white/[0.08] border-y border-white/[0.08]">
              {member.experience.map((exp, idx) => (
                <Reveal key={exp.id} delay={idx * 0.06} y={16}>
                  <div className="grid gap-6 py-8 lg:grid-cols-12 lg:items-start">
                    <div className="lg:col-span-4">
                      <div className="flex flex-wrap items-center gap-3">
                        <span className="inline-flex items-center gap-1.5 font-mono text-xs text-[#9a9aa6]">
                          <Briefcase className="h-3.5 w-3.5 text-[#5c5c68]" />
                          {exp.period}
                        </span>
                        {exp.isPlaceholder && <PlaceholderBadge />}
                      </div>
                      <p
                        className="mt-2 font-mono text-[10px] tracking-[0.18em] uppercase"
                        style={{ color: member.accentColor }}
                      >
                        {exp.type}
                      </p>
                    </div>

                    <div className="lg:col-span-8">
                      <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-[#f4f4f6] sm:text-2xl">
                        {exp.title}
                      </h3>
                      <p className="mt-1 font-mono text-xs text-[#d4c4a8]">
                        {exp.organization}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-[#9a9aa6] sm:text-base">
                        {exp.description}
                      </p>
                      {exp.highlights && exp.highlights.length > 0 && (
                        <ul className="mt-4 space-y-1.5">
                          {exp.highlights.map((h, i) => (
                            <li
                              key={i}
                              className="flex items-start gap-2.5 text-sm text-[#f4f4f6]/80"
                            >
                              <span
                                className="mt-2 h-1 w-1 shrink-0 rounded-full"
                                style={{ backgroundColor: member.accentColor }}
                              />
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      )}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* 6. CONNECT & MEMBER SWITCHER */}
        <section className="bg-[#08080b] pt-20">
          <div className="mx-auto max-w-7xl px-6 lg:px-10">
            <Reveal y={18}>
              <div className="border border-white/[0.1] bg-[#0b0b0f] p-8 sm:p-12">
                <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                  <div>
                    <p className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6] uppercase">
                      05 / CONNECT
                    </p>
                    <h2 className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-[#f4f4f6] sm:text-4xl">
                      Reach out to {member.name}
                    </h2>
                    <p className="mt-2 max-w-xl text-sm text-[#9a9aa6]">
                      Available for engineering collaborations, internships, research
                      conversations, and technical challenges.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {member.socials.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target={s.platform === 'email' ? undefined : '_blank'}
                        rel={
                          s.platform === 'email'
                            ? undefined
                            : 'noopener noreferrer'
                        }
                        className="group inline-flex items-center gap-2.5 border border-white/15 bg-[#060608] px-4 py-3 font-mono text-[11px] tracking-[0.14em] text-[#f4f4f6] uppercase transition-colors hover:border-white/40 hover:bg-white/[0.05]"
                      >
                        <SocialIcon platform={s.platform} className="h-3.5 w-3.5" />
                        <span>{s.label}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>

            {/* Previous / Next Member Navigation */}
            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <Link
                to={`/team/${prevMember.slug}`}
                className="group flex items-center justify-between border border-white/[0.08] bg-[#09090d] p-6 transition-colors hover:border-white/25"
              >
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                    ← Previous Builder
                  </span>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#f4f4f6]">
                    {prevMember.name}
                  </p>
                </div>
                <ArrowLeft className="h-4 w-4 text-[#9a9aa6] transition-transform group-hover:-translate-x-1" />
              </Link>

              <Link
                to={`/team/${nextMember.slug}`}
                className="group flex items-center justify-between border border-white/[0.08] bg-[#09090d] p-6 text-right transition-colors hover:border-white/25"
              >
                <ArrowRight className="h-4 w-4 text-[#9a9aa6] transition-transform group-hover:translate-x-1" />
                <div>
                  <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                    Next Builder →
                  </span>
                  <p className="mt-1.5 font-display text-lg font-bold text-[#f4f4f6]">
                    {nextMember.name}
                  </p>
                </div>
              </Link>
            </div>
          </div>
        </section>

        <LightboxModal
          assets={lightbox?.assets ?? []}
          activeIndex={lightbox ? 0 : null}
          title={lightbox?.title}
          subtitle={lightbox?.subtitle}
          onClose={() => setLightbox(null)}
          onChangeIndex={() => {}}
        />
          </>
        )}
      </main>
    </PageTransition>
  );
}
