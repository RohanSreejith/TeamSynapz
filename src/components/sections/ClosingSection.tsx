import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../../data/members';
import { SITE_CONFIG } from '../../data/site';
import { Reveal } from '../ui/Reveal';
import { SocialIcon } from '../ui/SocialIcon';

export function ClosingSection() {
  return (
    <section className="relative overflow-hidden bg-[#060608] py-28 sm:py-36">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_60%_45%_at_50%_100%,rgba(212,196,168,0.06),transparent_70%)]"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-6 text-center lg:px-10">
        <Reveal y={14}>
          <p className="font-mono text-[11px] tracking-[0.24em] text-[#9a9aa6] uppercase">
            05 / COLLECTIVE ETHOS
          </p>
        </Reveal>

        <Reveal delay={0.08} y={24}>
          <h2 className="mx-auto mt-6 max-w-5xl font-display text-4xl leading-[1.02] font-extrabold tracking-[-0.035em] text-[#f4f4f6] sm:text-6xl lg:text-7xl">
            Three Minds. One Vision.{' '}
            <span className="font-serif font-normal italic text-[#d4c4a8]">
              Limitless Possibilities.
            </span>
          </h2>
        </Reveal>

        <Reveal delay={0.16} y={16}>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-[#9a9aa6]">
            {SITE_CONFIG.closing.subtext}
          </p>
        </Reveal>

        {/* Collective socials */}
        <Reveal delay={0.22} y={16}>
          <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
            {SITE_CONFIG.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target={social.platform === 'email' ? undefined : '_blank'}
                rel={
                  social.platform === 'email' ? undefined : 'noopener noreferrer'
                }
                className="group inline-flex items-center gap-2.5 border border-white/12 bg-[#0b0b0f] px-5 py-3 font-mono text-[11px] tracking-[0.14em] text-[#f4f4f6] uppercase transition-all duration-300 hover:border-white/35 hover:bg-white/[0.05]"
              >
                <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
                <span>{social.label}</span>
                <ArrowUpRight className="h-3.5 w-3.5 opacity-50 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </Reveal>

        {/* Quick member portfolio pills */}
        <Reveal delay={0.28} y={14}>
          <div className="mt-12 flex flex-wrap items-center justify-center gap-3">
            <span className="font-mono text-[10px] tracking-[0.2em] text-[#5c5c68] uppercase">
              Individual Portfolios:
            </span>
            {TEAM_MEMBERS.map((m) => (
              <Link
                key={m.id}
                to={`/team/${m.slug}`}
                className="inline-flex items-center gap-2 border border-white/[0.08] px-3.5 py-1.5 font-mono text-[11px] text-[#9a9aa6] transition-colors hover:border-white/25 hover:text-[#f4f4f6]"
              >
                <span
                  className="h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: m.accentColor }}
                />
                <span>{m.name}</span>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
