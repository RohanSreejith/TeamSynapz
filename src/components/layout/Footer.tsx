import { ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { TEAM_MEMBERS } from '../../data/members';
import { SITE_CONFIG } from '../../data/site';
import { SocialIcon } from '../ui/SocialIcon';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#060608]">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-10">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand column */}
          <div className="lg:col-span-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="h-2 w-2 rounded-full bg-[#d4c4a8]" />
              <span className="font-script text-3xl leading-none font-normal text-[#f4f4f6] sm:text-4xl">
                {SITE_CONFIG.brandName}
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#9a9aa6]">
              {SITE_CONFIG.tagline}
            </p>
            <p className="mt-4 font-mono text-[11px] tracking-[0.16em] text-[#5c5c68] uppercase">
              {SITE_CONFIG.collectiveLabel}
            </p>
          </div>

          {/* Navigation column */}
          <div className="lg:col-span-2">
            <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#5c5c68] uppercase">
              Navigation
            </p>
            <ul className="space-y-2.5 text-sm text-[#9a9aa6]">
              <li>
                <Link to="/#hero" className="transition-colors hover:text-[#f4f4f6]">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  to="/#achievements"
                  className="transition-colors hover:text-[#f4f4f6]"
                >
                  Achievements
                </Link>
              </li>
              <li>
                <Link
                  to="/#projects"
                  className="transition-colors hover:text-[#f4f4f6]"
                >
                  Projects
                </Link>
              </li>
              <li>
                <Link to="/#team" className="transition-colors hover:text-[#f4f4f6]">
                  The Team
                </Link>
              </li>
            </ul>
          </div>

          {/* Members column */}
          <div className="lg:col-span-3">
            <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#5c5c68] uppercase">
              Members
            </p>
            <ul className="space-y-2.5 text-sm text-[#9a9aa6]">
              {TEAM_MEMBERS.map((member) => (
                <li key={member.id}>
                  <Link
                    to={`/team/${member.slug}`}
                    className="group inline-flex items-center gap-2 transition-colors hover:text-[#f4f4f6]"
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: member.accentColor }}
                    />
                    <span>{member.name}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 transition-opacity group-hover:opacity-100" />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Collective links */}
          <div className="lg:col-span-2">
            <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#5c5c68] uppercase">
              Connect
            </p>
            <ul className="space-y-2.5 text-sm text-[#9a9aa6]">
              {SITE_CONFIG.socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target={social.platform === 'email' ? undefined : '_blank'}
                    rel={
                      social.platform === 'email'
                        ? undefined
                        : 'noopener noreferrer'
                    }
                    className="inline-flex items-center gap-2 transition-colors hover:text-[#f4f4f6]"
                  >
                    <SocialIcon platform={social.platform} className="h-3.5 w-3.5" />
                    <span>{social.label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/[0.06] pt-8 font-mono text-[11px] tracking-[0.14em] text-[#5c5c68] uppercase sm:flex-row sm:items-center">
          <span>
            © {new Date().getFullYear()} TEAM SYNAPZ. ALL RIGHTS RESERVED.
          </span>
          <span>THREE MINDS · ONE VISION</span>
        </div>
      </div>
    </footer>
  );
}
