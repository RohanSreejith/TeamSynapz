import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../../data/members';
import { handleSpotlightMove } from '../../hooks/useSpotlight';
import { PlaceholderBadge } from '../ui/PlaceholderBadge';
import { Reveal, SectionHeader } from '../ui/Reveal';
import { ArchitecturalFrame } from '../visuals/ArchitecturalFrame';

export function TeamSection() {
  return (
    <section
      id="team"
      className="relative border-b border-white/[0.08] bg-[#08080b] py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        <SectionHeader
          eyebrow="04 / THE MINDS BEHIND SYNAPZ"
          title="Meet the"
          serifAccent="Team."
          description="Three distinct engineering perspectives converging into one collective. Explore each builder's dedicated portfolio, technical arsenal, and personal journey."
        />

        <div className="grid gap-8 lg:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <Reveal key={member.id} delay={idx * 0.08} y={24}>
              <Link
                to={`/team/${member.slug}`}
                onMouseMove={handleSpotlightMove}
                className="spotlight-card group relative flex h-full flex-col justify-between border border-white/[0.1] bg-[#0b0b0f] p-6 transition-all duration-500 hover:-translate-y-1 hover:border-white/25"
              >
                {/* Top indicator bar */}
                <div>
                  <div className="mb-5 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span
                        className="h-2 w-2 rounded-full transition-transform duration-300 group-hover:scale-125"
                        style={{ backgroundColor: member.accentColor }}
                      />
                      <span className="font-mono text-[11px] tracking-[0.2em] text-[#9a9aa6]">
                        MEMBER {member.index}
                      </span>
                    </div>
                    {member.isPlaceholder && <PlaceholderBadge />}
                  </div>

                  {/* Portrait */}
                  <ArchitecturalFrame
                    asset={member.photo}
                    aspectClass="aspect-[4/4]"
                    monogram={member.monogram}
                    accentColor={member.accentColor}
                    variant="portrait"
                  />

                  {/* Identity */}
                  <div className="mt-6">
                    <p
                      className="font-mono text-[10px] tracking-[0.18em] uppercase"
                      style={{ color: member.accentColor }}
                    >
                      {member.specialtyTag}
                    </p>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-[#f4f4f6]">
                      {member.name}
                    </h3>
                    <p className="mt-1 text-sm font-medium text-[#d4c4a8]/90">
                      {member.role}
                    </p>
                    <p className="mt-4 text-sm leading-relaxed text-[#9a9aa6]">
                      {member.shortIntro}
                    </p>
                  </div>
                </div>

                {/* Portfolio link footer */}
                <div className="mt-8 flex items-center justify-between border-t border-white/[0.08] pt-5">
                  <span className="font-mono text-[11px] tracking-[0.16em] text-[#f4f4f6] uppercase">
                    Explore Portfolio
                  </span>
                  <span className="flex h-8 w-8 items-center justify-center border border-white/15 text-[#f4f4f6] transition-all duration-300 group-hover:border-white/50 group-hover:bg-[#f4f4f6] group-hover:text-[#060608]">
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
