"use client";
import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight, Award, Briefcase, Clock, Cloud, Code, Database, Gauge, GraduationCap,
  Server, Smartphone, Sparkles, Workflow,
} from "lucide-react";
import { about, awards, competencies, education, experience, projects, site, stack, stats } from "../data";
import { Chip, Counter, GithubIcon, PlayIcon, Reveal, SectionHeading, SpotlightCard } from "./ui";

const icons = { Code, Server, Smartphone, Database, Gauge, Workflow, Cloud };

function Section({ id, children, className = "" }) {
  return (
    <section id={id} className={`relative mx-auto max-w-6xl px-[5px] sm:px-6 py-14 sm:py-20 ${className}`}>
      {children}
    </section>
  );
}

/* ---------------------------------- About --------------------------------- */

function LocalTime() {
  const [time, setTime] = useState(null);
  useEffect(() => {
    const fmt = new Intl.DateTimeFormat("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true, timeZone: site.timezone });
    const tick = () => setTime(fmt.format(new Date()));
    const first = setTimeout(tick, 0);
    const id = setInterval(tick, 30_000);
    return () => { clearTimeout(first); clearInterval(id); };
  }, []);
  return <span suppressHydrationWarning>{time ?? "--:--"}</span>;
}

export function About() {
  const current = experience.find((e) => e.current) ?? experience[0];
  return (
    <Section id="about">
      <SectionHeading eyebrow="About" title="Engineer by training, product builder by choice." />
      <div className="grid auto-rows-[minmax(0,auto)] gap-3 sm:gap-4 md:grid-cols-3">
        <Reveal className="md:col-span-2 md:row-span-2">
          <SpotlightCard className="h-full p-4 sm:p-8">
            <Sparkles className="text-accent" size={22} />
            <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-[15px] sm:text-lg leading-relaxed text-muted">
              {about.paragraphs.map((p, i) => <p key={i} className="text-pretty">{p}</p>)}
            </div>
            <a href={site.resume} target="_blank" rel="noopener noreferrer" className="mt-8 inline-flex items-center gap-1.5 text-sm font-medium text-fg underline decoration-accent decoration-2 underline-offset-4">
              Download résumé <ArrowUpRight size={15} />
            </a>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.05}>
          <SpotlightCard className="h-full p-4 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-muted"><Briefcase size={14} /> Currently</div>
            <p className="mt-3 text-lg sm:text-xl font-semibold">{current.role}</p>
            <p className="text-muted">@ {current.company}</p>
            <p className="mt-4 font-mono text-xs text-muted">{current.period}</p>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.1}>
          <SpotlightCard className="h-full p-4 sm:p-6">
            <div className="flex items-center gap-2 text-xs text-muted"><Clock size={14} /> Local time · {site.location}</div>
            <p className="mt-3 text-3xl sm:text-4xl font-semibold tabular-nums"><LocalTime /></p>
            <p className="mt-2 text-sm text-muted">Open to on-site, hybrid & remote roles.</p>
          </SpotlightCard>
        </Reveal>

        <Reveal delay={0.05} className="md:col-span-3">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-line bg-line md:grid-cols-4 [&>*]:bg-card">
            {stats.map((s) => (
              <div key={s.label} className="p-4 sm:p-6">
                <p className="text-3xl font-semibold tracking-tight sm:text-5xl">
                  <Counter value={s.value} decimals={s.decimals} suffix={s.suffix} />
                </p>
                <p className="mt-2 text-sm text-muted">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>

        <Reveal className="md:col-span-3">
          <SpotlightCard className="p-4 sm:p-6">
            <p className="text-xs text-muted">Domains I&apos;ve shipped in</p>
            <div className="mt-4 flex flex-wrap gap-2">
              {about.domains.map((d) => <Chip key={d} className="text-sm text-fg">{d}</Chip>)}
            </div>
          </SpotlightCard>
        </Reveal>
      </div>
    </Section>
  );
}

/* --------------------------------- Skills --------------------------------- */

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading
        eyebrow="Skills"
        title="What I bring to the team."
        description="From pixel-perfect interfaces to the APIs and databases behind them, across web, mobile and TV."
      />
      <div className="grid gap-3 sm:gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {competencies.map((c, i) => {
          const Icon = icons[c.icon] ?? Code;
          return (
            <Reveal key={c.title} delay={i * 0.05}>
              <SpotlightCard className="h-full p-4 sm:p-6">
                <div className="grid size-11 place-items-center rounded-2xl border border-line bg-bg text-accent">
                  <Icon size={20} />
                </div>
                <h3 className="mt-4 text-base sm:text-lg font-semibold">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{c.description}</p>
              </SpotlightCard>
            </Reveal>
          );
        })}
      </div>

      <div className="mt-3 sm:mt-4 grid gap-3 sm:gap-4 md:grid-cols-2">
        {stack.map((g, i) => (
          <Reveal key={g.group} delay={i * 0.05}>
            <div className="h-full rounded-3xl border border-line bg-card p-4 sm:p-6">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold">{g.group}</h3>
                <span className="rounded-full bg-accent/10 px-2.5 py-1 font-mono text-[11px] text-accent">{g.level}</span>
              </div>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((t) => <Chip key={t}>{t}</Chip>)}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* ------------------------------- Experience ------------------------------- */

export function Experience() {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 70%", "end 60%"] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  return (
    <Section id="experience">
      <SectionHeading eyebrow="Experience" title="Where I've been building." />
      <div ref={ref} className="relative">
        <div className="absolute bottom-0 left-[7px] top-2 w-px bg-line md:left-[calc(25%+7px)]" />
        <motion.div style={{ scaleY }} className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2 md:left-[calc(25%+7px)]" />

        <div className="space-y-8 sm:space-y-12">
          {experience.map((job, i) => (
            <Reveal key={job.company} delay={i * 0.05}>
              <div className="relative grid gap-3 pl-7 sm:gap-4 sm:pl-10 md:grid-cols-4 md:gap-10 md:pl-0">
                <div className="md:pr-10 md:text-right">
                  <p className="font-mono text-sm text-fg">{job.period}</p>
                  <p className="mt-1 text-sm text-muted">{job.location}</p>
                </div>
                <span className={`absolute left-0 top-1.5 size-[15px] rounded-full border-2 border-bg md:left-[25%] ${job.current ? "bg-accent shadow-[0_0_0_4px_color-mix(in_oklab,var(--accent)_25%,transparent)]" : "bg-muted"}`} />
                <SpotlightCard className="p-4 sm:p-6 md:col-span-3 md:ml-6">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-lg sm:text-xl font-semibold">{job.role}</h3>
                    {job.current && <span className="rounded-full bg-accent/10 px-2 py-0.5 text-[11px] font-medium text-accent">Current</span>}
                  </div>
                  <p className="mt-1 text-muted">{job.company}</p>
                  <p className="mt-3 sm:mt-4 text-[15px] sm:text-base leading-relaxed text-muted">{job.description}</p>
                  {job.highlights.length > 0 && (
                    <ul className="mt-4 space-y-2">
                      {job.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-sm">
                          <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tech.map((t) => <Chip key={t}>{t}</Chip>)}
                  </div>
                </SpotlightCard>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}

/* -------------------------------- Projects -------------------------------- */

function ProjectCard({ p, index }) {
  const Media = p.link ? "a" : "div";
  const mediaProps = p.link ? { href: p.link, target: "_blank", rel: "noopener noreferrer", "aria-label": `Open ${p.title}` } : {};
  return (
    <SpotlightCard className="flex h-full flex-col">
      <Media {...mediaProps} className="relative block aspect-[16/10] overflow-hidden border-b border-line">
        <Image
          src={p.image}
          alt={p.title}
          fill
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover object-top transition duration-700 group-hover:scale-[1.04]"
        />
        {p.link && (
          <>
            <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 transition group-hover:opacity-100" />
            <span className="absolute right-4 top-4 grid size-10 translate-y-2 place-items-center rounded-full bg-white text-black opacity-0 transition group-hover:translate-y-0 group-hover:opacity-100">
              <ArrowUpRight size={18} />
            </span>
          </>
        )}
      </Media>
      <div className="flex flex-1 flex-col p-4 sm:p-6">
        <div className="flex items-center justify-between font-mono text-xs text-muted">
          <span>{p.category}</span>
          <span>{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-2 sm:mt-3 text-lg sm:text-xl font-semibold tracking-tight">{p.title}</h3>
        {(p.stats?.length > 0 || p.ios) && (
          <div className="mt-3 flex flex-wrap gap-2">
            {p.stats?.map((s) => (
              <span key={s} className="rounded-full bg-accent/10 px-2.5 py-1 text-[11px] font-medium text-accent">{s}</span>
            ))}
            {p.ios === "soon" && (
              <span className="rounded-full border border-dashed border-line px-2.5 py-1 text-[11px] text-muted">iOS coming soon</span>
            )}
          </div>
        )}
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{p.description}</p>
        <div className="mt-5 flex flex-wrap gap-2">
          {p.tech.map((t) => <Chip key={t}>{t}</Chip>)}
        </div>
        {(p.link || p.github || p.android) && (
          <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-medium">
            {p.link && (
              <a href={p.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-accent">
                Live site <ArrowUpRight size={14} />
              </a>
            )}
            {p.android && (
              <a href={p.android} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-accent">
                <PlayIcon size={13} /> Google Play
              </a>
            )}
            {p.github && (
              <a href={p.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-fg">
                <GithubIcon size={14} /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </SpotlightCard>
  );
}

export function Projects() {
  return (
    <Section id="projects">
      <SectionHeading
        eyebrow="Selected work"
        title="Products I've designed, built and shipped."
        description="A mix of enterprise platforms and side projects, most of them built end-to-end."
      />
      <div className="grid gap-3 sm:gap-5 md:grid-cols-2">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 2) * 0.08}>
            <ProjectCard p={p} index={i} />
          </Reveal>
        ))}
      </div>
    </Section>
  );
}

/* -------------------------------- Education ------------------------------- */

export function Education() {
  return (
    <Section id="education" className="!pt-0">
      <div className="grid gap-3 sm:gap-4 md:grid-cols-2">
        <Reveal>
          <div className="h-full rounded-3xl border border-line bg-card p-4 sm:p-8">
            <div className="flex items-center gap-2 text-accent"><GraduationCap size={20} /><h3 className="font-semibold text-fg">Education</h3></div>
            <ul className="mt-4 sm:mt-6 space-y-4 sm:space-y-6">
              {education.map((e) => (
                <li key={e.degree} className="flex items-start justify-between gap-4">
                  <div>
                    <p className="font-medium">{e.degree}</p>
                    <p className="text-sm text-muted">{e.institution} · {e.note}</p>
                  </div>
                  <span className="shrink-0 font-mono text-xs text-muted">{e.period}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
        <Reveal delay={0.08}>
          <div className="h-full rounded-3xl border border-line bg-card p-4 sm:p-8">
            <div className="flex items-center gap-2 text-accent"><Award size={20} /><h3 className="font-semibold text-fg">Recognition</h3></div>
            <ul className="mt-4 sm:mt-6 space-y-3 sm:space-y-4">
              {awards.map((a) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-2 size-1.5 shrink-0 rounded-full bg-accent" />
                  <span className="text-muted">{a}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
