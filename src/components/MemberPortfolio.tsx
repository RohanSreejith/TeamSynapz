import { useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Expand,
  X,
} from 'lucide-react';
import { SocialIcon } from './ui/SocialIcon';
import type {
  MediaAsset,
  MemberProfile,
  PortfolioDetails,
} from '../types/portfolio';

const label = 'font-mono text-[11px] tracking-[.14em] uppercase text-titanium';
const body = 'text-[15px] leading-7 text-[#bbbcc5]';
const action =
  'inline-flex items-center gap-2 min-h-11 text-sm text-ivory hover:text-signal underline-offset-4 hover:underline cursor-pointer';
const heading = 'font-display text-xl font-bold tracking-tight';
const section = 'border-t border-white/15 py-14 sm:py-20';
function Title({ n, children }: { n: number; children: string }) {
  return (
    <h2 className="mb-9 flex items-baseline gap-4 font-serif text-4xl sm:text-5xl">
      <span className={label}>0{n} /</span>
      {children}
    </h2>
  );
}
function thumb(asset: MediaAsset) {
  return asset.src?.replace('.webp', '-sm.webp');
}
export function MemberPortfolio({
  member,
  details: d,
}: {
  member: MemberProfile;
  details: PortfolioDetails;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [view, setView] = useState<{ list: MediaAsset[]; index: number }>({
    list: [],
    index: 0,
  });
  const current = view.list[view.index];
  const gallery = [...d.events, ...d.groups.flatMap((g) => g.items)].flatMap(
    (e) => e.media ?? []
  );
  function open(list: MediaAsset[], index = 0) {
    setView({ list, index });
    dialog.current?.showModal();
  }
  function step(offset: number) {
    setView(({ list, index }) => ({
      list,
      index: (index + offset + list.length) % list.length,
    }));
  }
  const socials = (
    <div className="flex flex-wrap gap-x-6">
      {member.socials.map((s) => (
        <a key={s.platform} href={s.href} className={action}>
          <SocialIcon platform={s.platform} />
          {s.label}
          <ArrowUpRight size={14} />
        </a>
      ))}
    </div>
  );
  return (
    <div className="mx-auto max-w-7xl px-6 lg:px-10 [overflow-wrap:anywhere] [&_button]:cursor-pointer [&_:focus-visible]:outline-2 [&_:focus-visible]:outline-offset-4 [&_:focus-visible]:outline-signal">
      <section className="grid items-center gap-8 py-10 md:grid-cols-[1.6fr_1fr] lg:gap-16 lg:py-16">
        <div>
          <p className={label}>
            Member {member.index} / {member.location}
          </p>
          <h1 className="mt-5 mb-6 font-serif text-[clamp(3.1rem,7vw,6.5rem)] leading-[.98] tracking-[-.025em]">
            {member.name.split(' ')[0]}
            <br />
            <em className="text-titanium">
              {member.name.split(' ').slice(1).join(' ')}
            </em>
          </h1>
          <p className="text-base leading-relaxed sm:text-lg">
            {member.role}
            <br />
            {d.identities}
          </p>
          <p className="my-5 max-w-xl text-ash">{member.personalTagline}</p>
          <div className="mb-4 flex flex-wrap gap-2">
            {d.facts.map((f) => (
              <span
                key={f}
                className="border border-signal/25 px-2 py-1 font-mono text-[11px] text-signal"
              >
                {f}
              </span>
            ))}
          </div>
          {socials}
        </div>
        {member.photo && (
          <figure className="border border-white/20 bg-charcoal p-2">
            <img
              className="aspect-[5/4] w-full object-cover md:aspect-[4/5]"
              src={member.photo.src}
              alt={member.photo.alt}
            />
            <figcaption className="px-1 pt-3 pb-1 font-mono text-[10px] uppercase tracking-widest text-ash">
              {member.specialtyTag}
            </figcaption>
          </figure>
        )}
      </section>
      <dl className="grid grid-cols-2 gap-6 border-y border-white/15 py-7 md:grid-cols-4">
        {d.stats.map(([v, k]) => (
          <div className="flex flex-col-reverse justify-end gap-2" key={k}>
            <dt className="text-sm text-[#bbbcc5]">{k}</dt>
            <dd className="font-serif text-5xl text-titanium">{v}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 mb-12 text-xs text-ash">{d.prizeNote}</p>
      <section className={section}>
        <Title n={1}>About me</Title>
        <div className="grid gap-8 md:grid-cols-[1.5fr_1fr]">
          <div className={body + ' space-y-4'}>
            {[member.fullBio, ...d.about].map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="border-l border-titanium/40 pl-6">
            <p className={label}>Education</p>
            <p className="my-3">{member.academicBackground}</p>
            <p className={body}>{d.academicDetails}</p>
            <p className={label + ' mt-6 mb-3'}>Beyond engineering</p>
            <p className={body}>{member.interests.join(' · ')}</p>
          </div>
        </div>
      </section>
      <section className={section}>
        <Title n={2}>Technical expertise</Title>
        <div className="mb-8 flex flex-wrap gap-2">
          {d.strengths.map((s) => (
            <span
              className="bg-signal/10 px-3 py-2 text-sm text-signal"
              key={s}
            >
              {s}
            </span>
          ))}
        </div>
        <div className="grid gap-x-9 sm:grid-cols-2">
          {d.skills.map(([title, text]) => (
            <details key={title} className="border-t border-white/10 py-4">
              <summary className="cursor-pointer py-1">{title}</summary>
              <p className={body + ' mt-2'}>{text}</p>
            </details>
          ))}
        </div>
      </section>
      <section className={section}>
        <Title n={3}>Featured projects</Title>
        <div className="grid gap-5 md:grid-cols-2">
          {member.projects.map((p) => (
            <article
              key={p.id}
              className="flex flex-col gap-4 border border-white/10 bg-charcoal p-6"
            >
              <p className={label}>
                {p.year} / {p.role}
              </p>
              <h3 className={heading}>{p.title}</h3>
              <p className={body}>{p.description}</p>
              <p className="mt-auto font-mono text-xs leading-6 text-signal">
                {p.techStack.join(' · ')}
              </p>
              {p.githubUrl && (
                <a
                  className={action + ' self-start'}
                  href={p.githubUrl}
                  aria-label={'GitHub for ' + p.title}
                >
                  GitHub <ArrowUpRight size={16} />
                </a>
              )}
            </article>
          ))}
        </div>
      </section>
      <section className={section}>
        <Title n={4}>Hackathons</Title>
        <div className="grid gap-x-7 gap-y-12 md:grid-cols-2">
          {d.events.map((e) => {
            const cert = e.media.findIndex(
              (m) => m.kindLabel === 'Certificate'
            );
            return (
              <article key={e.name}>
                <button
                  className="group relative block w-full"
                  onClick={() => open(e.media)}
                  aria-label={'Open ' + e.name + ' gallery'}
                >
                  <img
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover"
                    src={thumb(e.media[0])}
                    alt={e.media[0].alt}
                  />
                  <span className="absolute right-3 bottom-3 flex items-center gap-2 bg-obsidian/90 p-3 text-xs group-hover:text-signal">
                    <Expand size={15} />
                    Gallery ({e.media.length})
                  </span>
                </button>
                <div className="mt-5 mb-3 flex flex-wrap justify-between gap-2">
                  <span className={label}>{e.result}</span>
                  {e.prize && (
                    <span className="text-sm text-signal">
                      Team prize · {e.prize}
                    </span>
                  )}
                </div>
                <h3 className={heading}>{e.name}</h3>
                <p className="my-3 text-sm text-ash">
                  {e.date} · {e.host}
                </p>
                <p className={body}>{e.text}</p>
                <div className="flex gap-5">
                  {cert >= 0 && (
                    <button
                      className={action}
                      onClick={() => open(e.media, cert)}
                    >
                      View certificate <Expand size={14} />
                    </button>
                  )}
                  {e.url && (
                    <a href={e.url} className={action}>
                      ORBITA <ArrowUpRight size={14} />
                    </a>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        <p className={body + ' mt-10'}>{d.otherEvents}</p>
      </section>
      {d.groups.map((g, i) => (
        <section key={g.title} className={section}>
          <Title n={i + 5}>{g.title}</Title>
          {g.items.map(({ date, name, text, media }) => (
            <article
              key={name}
              className="grid items-start gap-4 border-t border-white/10 py-7 md:grid-cols-[160px_1fr_180px]"
            >
              <p className={label}>{date}</p>
              <div>
                <h3 className={heading}>{name}</h3>
                <p className={body + ' mt-3 max-w-2xl'}>{text}</p>
              </div>
              {media && (
                <button
                  onClick={() => open(media)}
                  aria-label={'View ' + name + ' media'}
                  className="max-w-44"
                >
                  <img
                    loading="lazy"
                    className="h-36 w-full object-contain"
                    src={thumb(media[0])}
                    alt={media[0].alt}
                  />
                  <span className={action}>
                    View{' '}
                    {media.length > 1
                      ? 'gallery (' + media.length + ')'
                      : media[0].kindLabel?.toLowerCase()}{' '}
                    <Expand size={14} />
                  </span>
                </button>
              )}
            </article>
          ))}
        </section>
      ))}
      <section className={section}>
        <Title n={8}>Photos & certificates</Title>
        <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 lg:grid-cols-6">
          {gallery.map((m, i) => (
            <button
              key={m.id}
              className="bg-surface"
              onClick={() => open(gallery, i)}
            >
              <img
                loading="lazy"
                className={
                  'aspect-square w-full ' +
                  (m.kindLabel === 'Photograph'
                    ? 'object-cover'
                    : 'object-contain')
                }
                src={thumb(m)}
                alt={m.alt}
              />
            </button>
          ))}
        </div>
      </section>
      <section className={section}>
        <Title n={9}>Get in touch</Title>
        {socials}
      </section>
      <dialog
        ref={dialog}
        aria-label="Photo and certificate viewer"
        onClose={() => setView({ list: [], index: 0 })}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') step(1);
          if (e.key === 'ArrowLeft') step(-1);
        }}
        className="fixed inset-0 m-auto max-h-[96dvh] w-[96vw] max-w-6xl border border-white/20 bg-charcoal p-3 text-ivory backdrop:bg-black/90"
      >
        <div className="flex items-center justify-between">
          <button
            aria-label="Previous image"
            className="p-3"
            onClick={() => step(-1)}
          >
            <ChevronLeft />
          </button>
          <span className={label}>
            {view.index + 1} / {view.list.length}
          </span>
          <button
            aria-label="Next image"
            className="p-3"
            onClick={() => step(1)}
          >
            <ChevronRight />
          </button>
          <button
            aria-label="Close gallery"
            className="p-3"
            onClick={() => dialog.current?.close()}
          >
            <X />
          </button>
        </div>
        {current && (
          <>
            <img
              src={current.src}
              alt={current.alt}
              className="h-[65dvh] w-full object-contain"
            />
            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 px-3">
              <p aria-live="polite" className="text-sm">
                {current.caption}
              </p>
              <a
                className={action}
                href={current.src}
                target="_blank"
                rel="noreferrer"
              >
                Full resolution <ArrowUpRight size={16} />
              </a>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
