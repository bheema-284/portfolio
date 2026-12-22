"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Command, Menu, Moon, Sun, X } from "lucide-react";
import { navLinks, site } from "../data";
import { useUI } from "../../providers";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.3 });
  return (
    <motion.div
      aria-hidden
      style={{ scaleX }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-gradient-to-r from-accent to-accent-2"
    />
  );
}

export function ThemeToggle() {
  const { toggleTheme } = useUI();
  return (
    <button
      onClick={toggleTheme}
      aria-label="Toggle colour theme"
      className="grid size-9 place-items-center rounded-full text-muted transition hover:bg-fg/5 hover:text-fg"
    >
      <Sun size={17} className="hidden dark:block" />
      <Moon size={17} className="dark:hidden" />
    </button>
  );
}

export default function Nav() {
  const { setPaletteOpen } = useUI();
  const [active, setActive] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ["home", ...navLinks.map((l) => l.id)].forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-[5px] sm:px-4">
      <nav
        className={`flex w-full max-w-3xl items-center justify-between gap-2 rounded-full border px-2 py-1.5 backdrop-blur-xl transition-all duration-300 ${scrolled ? "border-line bg-card/70 shadow-lg shadow-black/5" : "border-transparent bg-transparent"
          }`}
      >
        <a href="#home" className="flex items-center gap-2 rounded-full py-1 pl-1 pr-3" aria-label="Back to top">
          <Image src="/images/logo-mark.png" alt="" width={32} height={32} className="size-8 rounded-[10px] ring-1 ring-line" />
          <span className="hidden text-sm font-semibold tracking-tight sm:block">{site.name}</span>
        </a>

        <ul className="hidden items-center md:flex">
          {navLinks.map((l) => (
            <li key={l.id} className="relative">
              <a
                href={`#${l.id}`}
                className={`relative z-10 block px-3.5 py-2 text-sm transition-colors ${active === l.id ? "text-fg" : "text-muted hover:text-fg"}`}
              >
                {l.name}
              </a>
              {active === l.id && (
                <motion.span
                  layoutId="nav-pill"
                  className="absolute inset-0 rounded-full bg-fg/[0.07]"
                  transition={{ type: "spring", stiffness: 400, damping: 32 }}
                />
              )}
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1">
          <button
            onClick={() => setPaletteOpen(true)}
            className="hidden items-center gap-1.5 rounded-full border border-line px-3 py-1.5 font-mono text-xs text-muted transition hover:text-fg sm:flex"
            aria-label="Open command menu"
          >
            <Command size={12} /> K
          </button>
          <ThemeToggle />
          <button
            onClick={() => setOpen((o) => !o)}
            className="grid size-9 place-items-center rounded-full text-muted hover:text-fg md:hidden"
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            className="absolute inset-x-[5px] sm:inset-x-4 top-16 rounded-3xl border border-line bg-card/95 p-2 shadow-2xl backdrop-blur-xl md:hidden"
          >
            {navLinks.map((l) => (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={() => setOpen(false)}
                className={`block rounded-2xl px-4 py-3 text-base ${active === l.id ? "bg-fg/[0.06] text-fg" : "text-muted"}`}
              >
                {l.name}
              </a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
