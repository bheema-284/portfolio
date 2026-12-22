"use client";
import Image from "next/image";
import { useContext, useState } from "react";
import { ArrowUp, ArrowUpRight, Check, Copy, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import RootContext from "../config/rootcontext";
import { contact, site, social } from "../data";
import { GithubIcon, LinkedinIcon, Reveal } from "./ui";

const empty = { name: "", company_name: "", email: "", subject: "", message: "" };

function Field({ label, error, textarea, ...props }) {
  const Tag = textarea ? "textarea" : "input";
  return (
    <label className="block">
      <span className="mb-1.5 block text-xs font-medium text-muted">{label}</span>
      <Tag
        {...props}
        className={`w-full rounded-xl border bg-bg px-4 py-3 text-sm outline-none transition placeholder:text-muted/60 focus:border-accent focus:ring-4 focus:ring-accent/15 ${error ? "border-red-500" : "border-line"} ${textarea ? "min-h-32 resize-y" : ""}`}
      />
      {error && <span className="mt-1 block text-xs text-red-500">{error}</span>}
    </label>
  );
}

export default function Contact() {
  const { setRootContext } = useContext(RootContext);
  const [form, setForm] = useState(empty);
  const [errors, setErrors] = useState({});
  const [sending, setSending] = useState(false);
  const [copied, setCopied] = useState(false);

  const set = (key) => (e) => {
    setForm((f) => ({ ...f, [key]: e.target.value }));
    if (errors[key]) setErrors((er) => ({ ...er, [key]: "" }));
  };

  const toast = (type, title, message) =>
    setRootContext((prev) => ({ ...prev, toast: { show: true, dismiss: true, type, title, message } }));

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(social.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch { }
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const next = {};
    if (form.name.trim().length < 2) next.name = "Please enter your name";
    if (!/\S+@\S+\.\S+/.test(form.email)) next.email = "Please enter a valid email";
    if (form.message.trim().length < 5) next.message = "Message should be at least 5 characters";
    setErrors(next);
    if (Object.keys(next).length) return;

    setSending(true);
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || data.message || "Submission failed");
      }
      toast("success", "Thank you! 🙏", "Your message is on its way. I'll get back to you within 24 hours.");
      setForm(empty);
    } catch (err) {
      toast("error", "Something went wrong", err.message || `Please email me directly at ${social.email}.`);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="contact" className="relative mx-auto max-w-6xl px-[5px] sm:px-6 py-14 sm:py-20">
      <div className="relative overflow-hidden rounded-3xl border border-line bg-card p-4 sm:rounded-[2rem] sm:p-12">
        <div aria-hidden className="pointer-events-none absolute -right-32 -top-32 size-96 rounded-full bg-accent/15 blur-[100px]" />
        <div className="relative grid gap-8 sm:gap-12 lg:grid-cols-2">
          <Reveal>
            <p className="mb-2 font-mono text-xs uppercase sm:mb-3 tracking-[0.2em] text-accent">Contact</p>
            <h2 className="text-[1.75rem] leading-tight font-semibold tracking-tight text-balance sm:text-5xl">{contact.title}</h2>
            <p className="mt-4 text-base text-muted sm:mt-5 sm:text-lg text-pretty">{contact.description}</p>

            <button
              onClick={copyEmail}
              className="group mt-6 flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-bg px-4 py-3 sm:mt-8 sm:px-5 sm:py-4 text-left transition hover:border-accent sm:w-auto"
            >
              <span className="flex items-center gap-3"><Mail size={18} className="text-accent" /> <span className="font-medium">{social.email}</span></span>
              <span className="flex items-center gap-1 text-xs text-muted">
                {copied ? <><Check size={14} className="text-accent" /> Copied</> : <><Copy size={14} /> Copy</>}
              </span>
            </button>

            <ul className="mt-6 space-y-3 text-sm text-muted">
              <li className="flex items-center gap-3"><Phone size={16} /> <a href={`tel:${social.phone.replace(/\s/g, "")}`} className="hover:text-fg">{social.phone}</a></li>
              <li className="flex items-center gap-3"><MapPin size={16} /> {site.location}</li>
            </ul>

            <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3">
              <a href={social.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:bg-fg/5">
                <LinkedinIcon size={15} /> LinkedIn <ArrowUpRight size={14} />
              </a>
              <a href={social.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm transition hover:bg-fg/5">
                <GithubIcon size={15} /> GitHub <ArrowUpRight size={14} />
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={onSubmit} noValidate className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Name *" name="name" autoComplete="name" placeholder="Jane Doe" value={form.name} onChange={set("name")} error={errors.name} />
                <Field label="Company" name="company" autoComplete="organization" placeholder="Acme Inc." value={form.company_name} onChange={set("company_name")} />
              </div>
              <Field label="Email *" type="email" name="email" autoComplete="email" placeholder="jane@company.com" value={form.email} onChange={set("email")} error={errors.email} />
              <Field label="Subject" name="subject" placeholder="Frontend role / referral / project" value={form.subject} onChange={set("subject")} />
              <Field label="Message *" textarea name="message" placeholder="Tell me a bit about the role or project…" value={form.message} onChange={set("message")} error={errors.message} />
              <button
                type="submit"
                disabled={sending}
                className="group inline-flex w-full items-center justify-center gap-2 rounded-full bg-fg px-6 py-3.5 text-sm font-medium text-bg transition hover:opacity-90 disabled:opacity-60"
              >
                {sending ? <><Loader2 size={16} className="animate-spin" /> Sending…</> : <>Send message <Send size={15} className="transition group-hover:translate-x-0.5" /></>}
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 border-t border-line px-[5px] sm:px-6 py-8 sm:py-10 text-sm text-muted sm:flex-row">
      <p className="flex items-center gap-2"><Image src="/images/logo-mark.png" alt="" width={24} height={24} className="size-6 rounded-md" />© {new Date().getFullYear()} {site.name}. Built with Next.js, Tailwind CSS & Framer Motion.</p>
      <a href="#home" className="inline-flex items-center gap-1.5 hover:text-fg">
        Back to top <ArrowUp size={14} />
      </a>
    </footer>
  );
}
