"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Copy, FileText, Hash, Mail, Moon, Search } from "lucide-react";
import { navLinks, site, social } from "../data";
import { useUI } from "../../providers";
import { GithubIcon, LinkedinIcon } from "./ui";

export default function CommandPalette() {
  const { paletteOpen: open, setPaletteOpen: setOpen, toggleTheme } = useUI();
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const inputRef = useRef(null);

  const actions = useMemo(() => [
    ...[{ name: "Home", id: "home" }, ...navLinks].map((l) => ({
      group: "Navigate", label: `Go to ${l.name}`, icon: Hash,
      run: () => document.getElementById(l.id)?.scrollIntoView({ behavior: "smooth" }),
    })),
    { group: "Links", label: "Open GitHub", icon: GithubIcon, run: () => window.open(social.github, "_blank", "noopener") },
    { group: "Links", label: "Open LinkedIn", icon: LinkedinIcon, run: () => window.open(social.linkedin, "_blank", "noopener") },
    { group: "Links", label: "View résumé", icon: FileText, run: () => window.open(site.resume, "_blank", "noopener") },
    { group: "Contact", label: "Send an email", icon: Mail, run: () => (window.location.href = `mailto:${social.email}`) },
    { group: "Contact", label: "Copy email address", icon: Copy, run: () => navigator.clipboard?.writeText(social.email) },
    { group: "Settings", label: "Toggle dark / light theme", icon: Moon, run: toggleTheme },
  ], [toggleTheme]);

  const filtered = actions.filter((a) => a.label.toLowerCase().includes(query.toLowerCase()));

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [setOpen]);

  const close = () => { setOpen(false); setQuery(""); setIndex(0); };
  const run = (a) => { close(); setTimeout(a.run, 60); };

  const onInputKey = (e) => {
    if (e.key === "ArrowDown") { e.preventDefault(); setIndex((i) => Math.min(i + 1, filtered.length - 1)); }
    if (e.key === "ArrowUp") { e.preventDefault(); setIndex((i) => Math.max(i - 1, 0)); }
    if (e.key === "Enter" && filtered[index]) run(filtered[index]);
    if (e.key === "Escape") close();
  };

  let lastGroup = null;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          className="fixed inset-0 z-[80] flex items-start justify-center bg-black/40 px-4 pt-[15vh] backdrop-blur-sm"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
          onMouseDown={close}
        >
          <motion.div
            role="dialog" aria-modal="true" aria-label="Command menu"
            initial={{ opacity: 0, scale: 0.96, y: -10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96, y: -10 }}
            transition={{ duration: 0.18 }}
            onMouseDown={(e) => e.stopPropagation()}
            className="w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-card shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <Search size={16} className="text-muted" />
              <input
                ref={inputRef}
                autoFocus
                value={query}
                onChange={(e) => { setQuery(e.target.value); setIndex(0); }}
                onKeyDown={onInputKey}
                placeholder="Type a command or search…"
                className="h-12 w-full bg-transparent text-sm outline-none placeholder:text-muted"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[10px] text-muted">ESC</kbd>
            </div>
            <ul className="max-h-80 overflow-y-auto p-2">
              {filtered.length === 0 && <li className="px-3 py-6 text-center text-sm text-muted">No results found.</li>}
              {filtered.map((a, i) => {
                const header = a.group !== lastGroup ? a.group : null;
                lastGroup = a.group;
                const Icon = a.icon;
                return (
                  <li key={a.label}>
                    {header && <p className="px-3 pb-1 pt-3 font-mono text-[10px] uppercase tracking-widest text-muted">{header}</p>}
                    <button
                      onMouseEnter={() => setIndex(i)}
                      onClick={() => run(a)}
                      className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-left text-sm ${i === index ? "bg-fg/[0.06] text-fg" : "text-muted"}`}
                    >
                      <Icon size={15} />
                      <span className="flex-1">{a.label}</span>
                      {i === index && <ArrowRight size={14} />}
                    </button>
                  </li>
                );
              })}
            </ul>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
