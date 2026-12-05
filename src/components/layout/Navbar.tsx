import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { TEAM_MEMBERS } from '../../data/members';
import { SITE_CONFIG } from '../../data/site';
import { EDITORIAL_EASE } from '../ui/Reveal';

const HOME_SECTIONS = [
  { label: 'Home', hash: '#hero' },
  { label: 'Achievements', hash: '#achievements' },
  { label: 'Projects', hash: '#projects' },
  { label: 'The Team', hash: '#team' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [membersMenuOpen, setMembersMenuOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement | null>(null);
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setMembersMenuOpen(false);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setMembersMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const handleSectionLink = (hash: string) => {
    setMobileOpen(false);
    if (location.pathname !== '/') {
      navigate(`/${hash}`);
      return;
    }
    const targetId = hash.replace('#', '');
    if (targetId === 'hero') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const el = document.getElementById(targetId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-40 transition-all duration-500 ${
          scrolled
            ? 'border-b border-white/[0.08] bg-[#060608]/80 backdrop-blur-xl'
            : 'border-b border-transparent bg-gradient-to-b from-[#060608]/85 to-transparent'
        }`}
      >
        <nav
          aria-label="Primary Navigation"
          className="mx-auto flex h-18 max-w-7xl items-center justify-between px-6 lg:px-10"
        >
          {/* Collective Wordmark */}
          <Link
            to="/"
            onClick={() => {
              if (location.pathname === '/') {
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }
            }}
            className="group flex items-center gap-3 focus:outline-none"
          >
            <span className="flex h-2 w-2 rounded-full bg-[#d4c4a8] transition-transform duration-300 group-hover:scale-125" />
            <span className="font-script text-[1.75rem] leading-none font-normal text-[#f4f4f6] sm:text-[1.95rem]">
              {SITE_CONFIG.brandName}
            </span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden items-center gap-8 md:flex">
            {HOME_SECTIONS.map((item) => (
              <button
                key={item.hash}
                type="button"
                onClick={() => handleSectionLink(item.hash)}
                className="group relative cursor-pointer py-1 text-xs font-medium tracking-[0.14em] text-[#9a9aa6] uppercase transition-colors duration-200 hover:text-[#f4f4f6]"
              >
                {item.label}
                <span className="absolute right-0 bottom-0 left-0 h-px origin-left scale-x-0 bg-[#f4f4f6] transition-transform duration-300 group-hover:scale-x-100" />
              </button>
            ))}

            {/* Individual Member Portfolios Dropdown */}
            <div className="relative" ref={dropdownRef}>
              <button
                type="button"
                onClick={() => setMembersMenuOpen((prev) => !prev)}
                aria-expanded={membersMenuOpen}
                className={`flex cursor-pointer items-center gap-1.5 border px-3.5 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-all duration-200 ${
                  location.pathname.startsWith('/team/')
                    ? 'border-[#d4c4a8]/50 bg-white/[0.05] text-[#f4f4f6]'
                    : 'border-white/12 bg-white/[0.02] text-[#9a9aa6] hover:border-white/25 hover:text-[#f4f4f6]'
                }`}
              >
                <span>Portfolios</span>
                <ChevronDown
                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                    membersMenuOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {membersMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.2, ease: EDITORIAL_EASE }}
                    className="absolute right-0 mt-3 w-72 border border-white/12 bg-[#0b0b0f]/95 p-2 shadow-2xl backdrop-blur-2xl"
                  >
                    <div className="border-b border-white/[0.06] px-3 py-2">
                      <span className="font-mono text-[10px] tracking-[0.18em] text-[#5c5c68] uppercase">
                        Individual Portfolios
                      </span>
                    </div>
                    <div className="mt-1 flex flex-col gap-1">
                      {TEAM_MEMBERS.map((member) => {
                        const isActive =
                          location.pathname === `/team/${member.slug}`;
                        return (
                          <Link
                            key={member.id}
                            to={`/team/${member.slug}`}
                            className={`group flex items-center justify-between px-3 py-2.5 transition-colors ${
                              isActive
                                ? 'bg-white/[0.07] text-[#f4f4f6]'
                                : 'text-[#9a9aa6] hover:bg-white/[0.04] hover:text-[#f4f4f6]'
                            }`}
                          >
                            <div>
                              <div className="flex items-center gap-2">
                                <span
                                  className="h-1.5 w-1.5 rounded-full"
                                  style={{ backgroundColor: member.accentColor }}
                                />
                                <span className="font-mono text-[10px] tracking-[0.14em] text-[#5c5c68]">
                                  {member.index}
                                </span>
                                <span className="text-xs font-medium text-[#f4f4f6]">
                                  {member.name}
                                </span>
                              </div>
                              <p className="mt-0.5 pl-6 text-[11px] text-[#9a9aa6] line-clamp-1">
                                {member.specialtyTag}
                              </p>
                            </div>
                            <ArrowUpRight className="h-3.5 w-3.5 shrink-0 opacity-40 transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
                          </Link>
                        );
                      })}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Mobile Hamburger Trigger */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-10 w-10 items-center justify-center border border-white/12 text-[#f4f4f6] transition-colors hover:border-white/30 md:hidden"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      {/* Mobile Full-Screen Editorial Overlay */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[#060608]/98 px-6 pt-24 pb-10 backdrop-blur-2xl md:hidden"
          >
            <div className="space-y-8 overflow-y-auto">
              <div>
                <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#5c5c68] uppercase">
                  Collective
                </p>
                <div className="flex flex-col gap-3">
                  {HOME_SECTIONS.map((item, idx) => (
                    <motion.button
                      key={item.hash}
                      type="button"
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.05 + idx * 0.05,
                        ease: EDITORIAL_EASE,
                      }}
                      onClick={() => handleSectionLink(item.hash)}
                      className="flex items-baseline gap-4 text-left"
                    >
                      <span className="font-mono text-xs text-[#5c5c68]">
                        0{idx + 1}
                      </span>
                      <span className="font-display text-3xl font-bold text-[#f4f4f6]">
                        {item.label}
                      </span>
                    </motion.button>
                  ))}
                </div>
              </div>

              <div className="border-t border-white/[0.08] pt-6">
                <p className="mb-4 font-mono text-[10px] tracking-[0.2em] text-[#5c5c68] uppercase">
                  Member Portfolios
                </p>
                <div className="flex flex-col gap-3">
                  {TEAM_MEMBERS.map((member, idx) => (
                    <motion.div
                      key={member.id}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{
                        delay: 0.22 + idx * 0.05,
                        ease: EDITORIAL_EASE,
                      }}
                    >
                      <Link
                        to={`/team/${member.slug}`}
                        className="flex items-center justify-between border border-white/[0.08] bg-[#0b0b0f] px-4 py-3"
                      >
                        <div>
                          <div className="flex items-center gap-2">
                            <span
                              className="h-1.5 w-1.5 rounded-full"
                              style={{ backgroundColor: member.accentColor }}
                            />
                            <span className="text-sm font-medium text-[#f4f4f6]">
                              {member.name}
                            </span>
                          </div>
                          <p className="mt-0.5 font-mono text-[10px] tracking-[0.12em] text-[#9a9aa6]">
                            {member.specialtyTag}
                          </p>
                        </div>
                        <ArrowUpRight className="h-4 w-4 text-[#9a9aa6]" />
                      </Link>
                    </motion.div>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-white/[0.08] pt-5 font-mono text-[11px] tracking-[0.14em] text-[#5c5c68] uppercase">
              {SITE_CONFIG.collectiveLabel}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
