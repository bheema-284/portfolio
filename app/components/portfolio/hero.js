"use client";
import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, MapPin } from "lucide-react";
import { hero, marquee, site, social } from "../data";
import { GithubIcon, LinkedinIcon } from "./ui";

const fadeUp = (delay) => ({
  initial: { opacity: 0, y: 24, filter: "blur(6px)" },
  animate: { opacity: 1, y: 0, filter: "blur(0px)" },
  transition: { duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] },
});

export default function Hero() {
  return (
    <section id="home" className="relative flex min-h-[100svh] items-center overflow-hidden pb-12 pt-28">
      {/* Background */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="bg-grid absolute inset-0" />
        <div className="animate-aurora absolute -top-40 left-1/2 h-[520px] w-[720px] -translate-x-1/2 rounded-full bg-accent/20 blur-[120px]" />
        <div className="animate-aurora absolute -right-40 top-1/3 h-[380px] w-[480px] rounded-full bg-accent-2/15 blur-[120px] [animation-delay:-6s]" />
      </div>

      <div className="relative mx-auto grid w-full max-w-6xl items-center gap-10 px-[5px] sm:gap-14 sm:px-6 lg:grid-cols-[1.25fr_1fr]">
        <div>
          {site.available && (
            <motion.a
              href="#contact"
              {...fadeUp(0)}
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/60 px-3 py-1.5 text-xs text-muted backdrop-blur transition hover:text-fg"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              {site.availabilityText}
              <ArrowUpRight size={12} />
            </motion.a>
          )}

          <motion.p {...fadeUp(0.08)} className="mt-6 font-mono text-sm sm:mt-8 text-muted">
            {hero.greeting} 👋
          </motion.p>
          <motion.h1 {...fadeUp(0.16)} className="mt-3 text-[2rem] font-semibold leading-[1.08] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            {hero.headline[0]} <span className="text-gradient">{hero.headline[1]}</span>
          </motion.h1>
          <motion.p {...fadeUp(0.24)} className="mt-4 max-w-xl text-base text-muted sm:mt-6 sm:text-lg text-pretty">
            {hero.summary}
          </motion.p>

          <motion.div {...fadeUp(0.32)} className="mt-7 flex flex-wrap items-center gap-2 sm:mt-9 sm:gap-3">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium text-bg shadow-[0_0_0_0_transparent] transition hover:-translate-y-0.5 hover:shadow-[0_10px_30px_-8px_var(--accent)]"
            >
              View my work
              <ArrowDownRight size={16} className="transition group-hover:rotate-[-45deg]" />
            </a>
            <a
              href={site.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line bg-card/50 px-5 py-2.5 sm:px-6 sm:py-3 text-sm font-medium backdrop-blur transition hover:-translate-y-0.5 hover:border-accent/50 hover:bg-card"
            >
              Résumé <ArrowUpRight size={16} />
            </a>
            <div className="ml-1 flex items-center gap-1">
              <a href={social.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub" className="grid size-11 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg">
                <GithubIcon />
              </a>
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" className="grid size-11 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg">
                <LinkedinIcon />
              </a>
            </div>
          </motion.div>

          <motion.dl {...fadeUp(0.4)} className="mt-8 flex max-w-md divide-x divide-line rounded-2xl border border-line bg-card/40 backdrop-blur sm:mt-10">
            {hero.proof.map((p) => (
              <div key={p.label} className="flex-1 px-3 py-3 sm:px-4">
                <dt className="sr-only">{p.label}</dt>
                <dd className="text-xl font-semibold tracking-tight sm:text-2xl">{p.value}</dd>
                <dd className="text-[11px] leading-tight text-muted sm:text-xs">{p.label}</dd>
              </div>
            ))}
          </motion.dl>
        </div>

        {/* Portrait */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, rotate: -2 }}
          animate={{ opacity: 1, scale: 1, rotate: 0 }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div aria-hidden className="absolute -inset-6 rounded-[3rem] bg-gradient-to-br from-accent/25 to-accent-2/25 blur-3xl" />
          <div className="absolute -inset-px rounded-[2rem] bg-gradient-to-br from-accent/60 via-transparent to-accent-2/60" />
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-card">
            <Image
              src={site.photo}
              alt={site.name}
              width={640}
              height={760}
              priority
              className="aspect-[4/5] w-full object-cover object-top"
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent p-5 text-white">
              <p className="flex items-center gap-2 text-lg font-semibold">{site.name}<span className="size-2 rounded-full bg-accent shadow-[0_0_10px_var(--accent)]" aria-hidden /></p>
              <p className="text-sm text-white/75">{site.role}</p>
              <p className="mt-2 flex items-center gap-1.5 text-xs text-white/70"><MapPin size={12} /> {site.location}</p>
            </div>
          </div>

          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -left-1 sm:-left-6 top-10 rounded-2xl border border-line bg-card/80 px-3 py-2 shadow-xl sm:px-4 sm:py-3 backdrop-blur-xl"
          >
            <p className="text-xl font-semibold sm:text-2xl">{site.experienceBadge}</p>
            <p className="text-xs text-muted">years shipping</p>
          </motion.div>
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-1 sm:-right-5 bottom-28 rounded-2xl border border-line bg-card/80 px-3 py-2 font-mono sm:px-4 sm:py-3 text-xs shadow-xl backdrop-blur-xl"
          >
            <span className="text-accent">&lt;</span>{site.codeBadge}<span className="text-accent"> /&gt;</span>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

export function Marquee() {
  const items = [...marquee, ...marquee];
  return (
    <div className="marquee-mask relative overflow-hidden border-y border-line py-5" aria-label="Technologies I use">
      <div className="animate-marquee flex w-max gap-10 hover:[animation-play-state:paused]">
        {items.map((t, i) => (
          <span key={i} className="flex items-center gap-10 whitespace-nowrap font-mono text-sm text-muted" aria-hidden={i >= marquee.length}>
            {t}
            <span className="size-1 rounded-full bg-accent/60" />
          </span>
        ))}
      </div>
    </div>
  );
}
