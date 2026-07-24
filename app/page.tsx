"use client";

import { motion, type Variants } from "framer-motion";
import { useTranslations } from "next-intl";
import { useState } from "react";
import { Sparkles, Zap, Globe, Code, Layers, ArrowRight, Check, ChevronDown, Star, Terminal, Layout, GitBranch, Activity, Shield, Clock } from 'lucide-react';
import { Reveal } from "@/components/Reveal";
import { cn } from "@/lib/utils";
import { fadeInUp, staggerContainer, scaleIn } from "@/lib/motion";

// ─── Inline data ────────────────────────────────────────────────────────────

const FEATURES = [
  {
    icon: Sparkles,
    title: "AI-Powered Generation",
    description:
      "Describe your vision in plain English. Our AI writes production-ready Next.js code with TypeScript, Tailwind, and best practices baked in.",
  },
  {
    icon: Zap,
    title: "Instant Preview",
    description:
      "See your site live in seconds. Every change renders in a real Vercel sandbox so what you see is exactly what ships.",
  },
  {
    icon: Globe,
    title: "One-Click Deploy",
    description:
      "Push to production with a single click. Custom domains, SSL, and global CDN included. No DevOps required.",
  },
  {
    icon: Code,
    title: "Clean, Ownable Code",
    description:
      "Export the full source at any time. No lock-in, no black boxes. Your code is yours, readable and maintainable.",
  },
  {
    icon: Layers,
    title: "Component Library",
    description:
      "Built on shadcn/ui and Radix primitives. Every component is accessible, themeable, and production-tested.",
  },
  {
    icon: GitBranch,
    title: "Version History",
    description:
      "Every build is saved. Roll back to any previous version instantly, or branch off to experiment without risk.",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Describe your site",
    description:
      "Type what you want to build. Be as specific or as vague as you like. Our AI asks clarifying questions when it needs them.",
  },
  {
    number: "02",
    title: "Watch it build",
    description:
      "The AI writes components, wires up routes, and applies your brand palette in real time. Watch the preview update live.",
  },
  {
    number: "03",
    title: "Refine with prompts",
    description:
      "Tweak copy, swap layouts, adjust colors. Every follow-up prompt is a targeted edit, not a full regeneration.",
  },
  {
    number: "04",
    title: "Ship to production",
    description:
      "Deploy to Vercel in one click, or export the source and host anywhere. Your site is live in under a minute.",
  },
];

const TESTIMONIALS = [
  {
    quote:
      "I shipped a full SaaS landing page in 20 minutes. The code quality is better than what I write by hand on a Friday afternoon.",
    author: "Marcus T.",
    role: "Indie Hacker",
    stars: 5,
  },
  {
    quote:
      "We replaced a two-week agency sprint with a two-hour HotCode session. The client couldn't tell the difference.",
    author: "Priya S.",
    role: "Freelance Designer",
    stars: 5,
  },
  {
    quote:
      "Finally an AI builder that outputs real Next.js code I can actually maintain. Not some drag-and-drop blob.",
    author: "Daniel K.",
    role: "Senior Frontend Engineer",
    stars: 5,
  },
];

const PRICING_TIERS = [
  {
    name: "Starter",
    price: "$0",
    period: "forever",
    description: "Perfect for side projects and exploration.",
    features: [
      "3 active projects",
      "50 AI build credits / month",
      "Vercel preview deploys",
      "Community support",
      "Code export",
    ],
    highlighted: false,
    cta: "Start for free",
  },
  {
    name: "Pro",
    price: "$29",
    period: "per month",
    description: "For builders who ship regularly.",
    features: [
      "Unlimited projects",
      "500 AI build credits / month",
      "Custom domains",
      "Priority support",
      "Version history (30 days)",
      "Team sharing (up to 3)",
    ],
    highlighted: true,
    cta: "Start Pro trial",
  },
  {
    name: "Team",
    price: "$89",
    period: "per month",
    description: "For agencies and growing teams.",
    features: [
      "Unlimited projects",
      "Unlimited AI credits",
      "Custom domains",
      "Dedicated support",
      "Unlimited version history",
      "Unlimited team members",
      "White-label exports",
    ],
    highlighted: false,
    cta: "Talk to us",
  },
];

const FAQS = [
  {
    q: "Do I need to know how to code?",
    a: "Not at all. HotCode AI handles the code. If you do know how to code, you can export the source and keep building in your own editor.",
  },
  {
    q: "What framework does HotCode use?",
    a: "Every site is built on Next.js 14 App Router with TypeScript and Tailwind CSS. You get a modern, production-grade stack by default.",
  },
  {
    q: "Can I export my code?",
    a: "Yes, on every plan. Your code is yours. Export a full zip of the Next.js project at any time and host it anywhere.",
  },
  {
    q: "How do AI credits work?",
    a: "Each prompt that triggers a build or edit consumes one credit. Browsing, previewing, and deploying are always free and never count against your credits.",
  },
  {
    q: "Is there a free trial for Pro?",
    a: "Yes. Pro comes with a 7-day free trial, no credit card required. Upgrade, downgrade, or cancel any time from your account settings.",
  },
  {
    q: "Can I use my own domain?",
    a: "Custom domains are available on Pro and Team plans. Point your DNS to our servers and we handle SSL automatically.",
  },
];

const STATS = [
  { value: "12,000+", label: "Sites shipped" },
  { value: "4 min", label: "Avg. time to first deploy" },
  { value: "98%", label: "Uptime SLA" },
  { value: "4.9 / 5", label: "Average rating" },
];

// ─── Hero variants ───────────────────────────────────────────────────────────

const heroHeading: Variants = {
  hidden: { opacity: 0, y: 32 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.65, ease: "easeOut" },
  },
};

const heroSub: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.55, ease: "easeOut", delay: 0.15 },
  },
};

const heroButtons: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut", delay: 0.28 },
  },
};

const heroBadge: Variants = {
  hidden: { opacity: 0, scale: 0.88 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut", delay: 0.05 },
  },
};

// ─── Sub-components ──────────────────────────────────────────────────────────

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <Star key={i} className="h-3.5 w-3.5 fill-[var(--accent)] text-[var(--accent)]" />
      ))}
    </div>
  );
}

function FaqItem({
  item,
  index,
  open,
  onToggle,
}: {
  item: { q: string; a: string };
  index: number;
  open: boolean;
  onToggle: () => void;
}) {
  return (
    <div className="border-b border-white/8 last:border-0">
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between gap-4 py-5 text-left transition-colors hover:text-[var(--accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
        aria-expanded={open}
      >
        <span className="font-medium leading-snug">{item.q}</span>
        <ChevronDown
          className={cn(
            "h-4 w-4 shrink-0 text-white/40 transition-transform duration-300",
            open && "rotate-180 text-[var(--accent)]"
          )}
        />
      </button>
      <motion.div
        initial={false}
        animate={{ height: open ? "auto" : 0, opacity: open ? 1 : 0 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className="overflow-hidden"
      >
        <p className="pb-5 text-sm leading-relaxed text-white/60">{item.a}</p>
      </motion.div>
    </div>
  );
}

// ─── Page ────────────────────────────────────────────────────────────────────

export default function HomePage() {
  const t = useTranslations();
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  return (
    <main className="overflow-x-hidden">
      {/* ── HERO ─────────────────────────────────────────────────────────── */}
      <section
        id="hero"
        className="relative flex min-h-[92vh] flex-col items-center justify-center px-4 pb-24 pt-32 text-center"
      >
        {/* Background glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center"
        >
          <div className="h-[600px] w-[900px] rounded-full bg-[var(--accent)]/10 blur-[120px]" />
        </div>
        {/* Subtle grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
        />

        <motion.div
          variants={heroBadge}
          initial="hidden"
          animate="visible"
          className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-4 py-1.5 text-xs font-medium text-[var(--accent)]"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {t("hero.badge")}
        </motion.div>

        <motion.h1
          variants={heroHeading}
          initial="hidden"
          animate="visible"
          className="max-w-4xl text-balance text-5xl font-bold tracking-tight text-white sm:text-6xl lg:text-7xl"
        >
          {t("hero.heading")}
        </motion.h1>

        <motion.p
          variants={heroSub}
          initial="hidden"
          animate="visible"
          className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-white/60"
        >
          {t("hero.subheading")}
        </motion.p>

        <motion.div
          variants={heroButtons}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <motion.a
            href="#pricing"
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-7 py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(var(--accent-rgb),0.35)] transition-all duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {t("hero.cta.primary")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
          <motion.a
            href="#how-it-works"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/12 bg-white/5 px-7 py-3.5 text-sm font-semibold text-white/80 backdrop-blur-sm transition-all duration-300 hover:border-white/20 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/30"
          >
            {t("hero.cta.secondary")}
          </motion.a>
        </motion.div>

        {/* Mock terminal preview */}
        <motion.div
          variants={scaleIn}
          initial="hidden"
          animate="visible"
          transition={{ delay: 0.45, duration: 0.6, ease: "easeOut" }}
          className="mt-16 w-full max-w-3xl overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-[0_1px_2px_rgba(0,0,0,0.08),0_24px_64px_-16px_rgba(0,0,0,0.5)] backdrop-blur-sm"
        >
          {/* Window chrome */}
          <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
            <span className="h-3 w-3 rounded-full bg-red-500/70" />
            <span className="h-3 w-3 rounded-full bg-yellow-500/70" />
            <span className="h-3 w-3 rounded-full bg-green-500/70" />
            <span className="ml-3 flex items-center gap-1.5 text-xs text-white/30">
              <Terminal className="h-3 w-3" aria-hidden="true" />
              hotcode.ai — builder
            </span>
          </div>
          {/* Fake prompt */}
          <div className="p-6 text-left font-mono text-sm">
            <p className="text-white/30">
              <span className="text-[var(--accent)]">you</span> &gt; Build me a SaaS landing page for a project management tool. Dark theme, modern, with pricing and FAQ.
            </p>
            <p className="mt-4 text-white/50">
              <span className="text-green-400">ai</span> &gt; Generating your site...
            </p>
            <div className="mt-3 space-y-1 text-white/30">
              <p>✓ Scaffolding Next.js 14 App Router</p>
              <p>✓ Writing Hero, Features, Pricing, FAQ sections</p>
              <p>✓ Applying dark palette + accent tokens</p>
              <p>✓ Adding framer-motion scroll reveals</p>
              <p className="text-[var(--accent)]">✓ Preview ready — 18 seconds</p>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ── STATS ────────────────────────────────────────────────────────── */}
      <Reveal>
        <section className="border-y border-white/8 bg-white/[0.02] py-14">
          <div className="mx-auto max-w-5xl px-4">
            <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
              {STATS.map((stat, i) => (
                <Reveal key={stat.label} delay={i * 0.08}>
                  <div className="text-center">
                    <div className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-sm text-white/50">{stat.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      </Reveal>

      {/* ── FEATURES ─────────────────────────────────────────────────────── */}
      <section id="features" className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {t("features.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {t("features.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
                {t("features.subheading")}
              </p>
            </div>
          </Reveal>

          {/* Bento-style asymmetric grid */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURES.map((feat, i) => {
              const Icon = feat.icon;
              return (
                <Reveal key={feat.title} delay={i * 0.07}>
                  <motion.div
                    whileHover={{ y: -4, scale: 1.01 }}
                    transition={{ duration: 0.25, ease: "easeOut" }}
                    className={cn(
                      "group relative overflow-hidden rounded-2xl border border-white/8 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-[var(--accent)]/25 hover:bg-white/[0.055]",
                      i === 0 && "lg:col-span-2"
                    )}
                  >
                    <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--accent)]/12 text-[var(--accent)]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mb-2 text-base font-semibold text-white">{feat.title}</h3>
                    <p className="text-sm leading-relaxed text-white/55">{feat.description}</p>
                    {/* Subtle glow on hover */}
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 rounded-full bg-[var(--accent)]/0 blur-2xl transition-all duration-500 group-hover:bg-[var(--accent)]/8"
                    />
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── HOW IT WORKS ─────────────────────────────────────────────────── */}
      <section id="how-it-works" className="bg-white/[0.015] py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal>
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {t("howItWorks.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {t("howItWorks.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
                {t("howItWorks.subheading")}
              </p>
            </div>
          </Reveal>

          <div className="relative">
            {/* Vertical connector line */}
            <div
              aria-hidden="true"
              className="absolute left-[27px] top-8 hidden h-[calc(100%-4rem)] w-px bg-gradient-to-b from-[var(--accent)]/40 via-[var(--accent)]/15 to-transparent sm:block lg:left-1/2"
            />

            <div className="space-y-10">
              {STEPS.map((step, i) => (
                <Reveal key={step.number} delay={i * 0.1}>
                  <div
                    className={cn(
                      "relative flex gap-6 lg:gap-12",
                      i % 2 === 1 && "lg:flex-row-reverse"
                    )}
                  >
                    {/* Number bubble */}
                    <div className="flex shrink-0 flex-col items-center lg:w-1/2 lg:items-end">
                      <div
                        className={cn(
                          "flex h-14 w-14 items-center justify-center rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 text-lg font-bold text-[var(--accent)] shadow-[0_0_16px_rgba(var(--accent-rgb),0.15)]",
                          i % 2 === 1 && "lg:order-last"
                        )}
                      >
                        {step.number}
                      </div>
                    </div>
                    {/* Content */}
                    <div
                      className={cn(
                        "flex-1 rounded-2xl border border-white/8 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.14)]",
                        i % 2 === 1 && "lg:order-first"
                      )}
                    >
                      <h3 className="mb-2 text-lg font-semibold text-white">{step.title}</h3>
                      <p className="text-sm leading-relaxed text-white/55">{step.description}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {t("testimonials.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {t("testimonials.heading")}
              </h2>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((item, i) => (
              <Reveal key={item.author} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className="flex h-full flex-col rounded-2xl border border-white/8 bg-white/[0.03] p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.18)] transition-all duration-300 hover:border-white/14"
                >
                  <StarRating count={item.stars} />
                  <blockquote className="mt-4 flex-1 text-sm leading-relaxed text-white/70">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)]/15 text-sm font-bold text-[var(--accent)]">
                      {item.author.charAt(0)}
                    </div>
                    <div>
                      <div className="text-sm font-semibold text-white">{item.author}</div>
                      <div className="text-xs text-white/45">{item.role}</div>
                    </div>
                  </div>
                </motion.div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING ──────────────────────────────────────────────────────── */}
      <section id="pricing" className="bg-white/[0.015] py-24 md:py-32">
        <div className="mx-auto max-w-5xl px-4">
          <Reveal>
            <div className="mb-16 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {t("pricing.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {t("pricing.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
                {t("pricing.subheading")}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {PRICING_TIERS.map((tier, i) => (
              <Reveal key={tier.name} delay={i * 0.1}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                  className={cn(
                    "relative flex h-full flex-col rounded-2xl border p-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.22)] transition-all duration-300",
                    tier.highlighted
                      ? "border-[var(--accent)]/50 bg-[var(--accent)]/8 ring-1 ring-[var(--accent)]/20"
                      : "border-white/8 bg-white/[0.03] hover:border-white/14"
                  )}
                >
                  {tier.highlighted && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <span className="rounded-full bg-[var(--accent)] px-3 py-1 text-xs font-semibold text-black">
                        Most popular
                      </span>
                    </div>
                  )}
                  <div>
                    <h3 className="text-base font-semibold text-white">{tier.name}</h3>
                    <p className="mt-1 text-xs text-white/45">{tier.description}</p>
                    <div className="mt-4 flex items-end gap-1">
                      <span className="text-4xl font-bold tracking-tight text-white">
                        {tier.price}
                      </span>
                      <span className="mb-1 text-sm text-white/40">/ {tier.period}</span>
                    </div>
                  </div>

                  <ul className="mt-6 flex-1 space-y-2.5">
                    {tier.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm text-white/65">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]"
                          aria-hidden="true"
                        />
                        {f}
                      </li>
                    ))}
                  </ul>

                  <motion.a
                    href="#hero"
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    className={cn(
                      "mt-8 block rounded-xl px-5 py-3 text-center text-sm font-semibold transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]",
                      tier.highlighted
                        ? "bg-[var(--accent)] text-black shadow-[0_0_16px_rgba(var(--accent-rgb),0.3)] hover:brightness-110"
                        : "border border-white/12 bg-white/5 text-white/80 hover:border-white/20 hover:bg-white/10"
                    )}
                  >
                    {tier.cta}
                  </motion.a>
                </motion.div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={0.3}>
            <p className="mt-8 text-center text-xs text-white/35">
              All plans include SSL, global CDN, and automatic backups. No hidden fees.
            </p>
          </Reveal>
        </div>
      </section>

      {/* ── WHY HOTCODE — value props strip ──────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-6xl px-4">
          <Reveal>
            <div className="mb-16 text-center">
              <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {t("why.heading")}
              </h2>
              <p className="mx-auto mt-4 max-w-xl text-pretty text-base leading-relaxed text-white/55">
                {t("why.subheading")}
              </p>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: Shield,
                title: "Production-grade code",
                body: "TypeScript strict mode, ESLint, Prettier, and accessibility checks run on every build.",
              },
              {
                icon: Clock,
                title: "Ship in minutes",
                body: "From blank canvas to live URL in under five minutes. No setup, no config, no waiting.",
              },
              {
                icon: Layout,
                title: "Design system included",
                body: "Every site ships with a coherent token-based design system you can retheme in seconds.",
              },
              {
                icon: Activity,
                title: "Always improving",
                body: "The AI learns from every build. The more you use it, the better your results get.",
              },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={i * 0.08}>
                  <motion.div
                    whileHover={{ y: -3 }}
                    transition={{ duration: 0.22, ease: "easeOut" }}
                    className="rounded-2xl border border-white/8 bg-white/[0.03] p-5 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.14)] transition-all duration-300 hover:border-[var(--accent)]/20"
                  >
                    <div className="mb-3 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[var(--accent)]/12 text-[var(--accent)]">
                      <Icon className="h-4.5 w-4.5" aria-hidden="true" />
                    </div>
                    <h3 className="mb-1.5 text-sm font-semibold text-white">{item.title}</h3>
                    <p className="text-xs leading-relaxed text-white/50">{item.body}</p>
                  </motion.div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* ── FAQ ──────────────────────────────────────────────────────────── */}
      <section id="faq" className="bg-white/[0.015] py-24 md:py-32">
        <div className="mx-auto max-w-2xl px-4">
          <Reveal>
            <div className="mb-12 text-center">
              <span className="mb-3 inline-block rounded-full border border-[var(--accent)]/25 bg-[var(--accent)]/10 px-3 py-1 text-xs font-medium text-[var(--accent)]">
                {t("faq.eyebrow")}
              </span>
              <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                {t("faq.heading")}
              </h2>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-2xl border border-white/8 bg-white/[0.03] px-6 shadow-[0_1px_2px_rgba(0,0,0,0.04),0_8px_24px_-8px_rgba(0,0,0,0.18)]">
              {FAQS.map((item, i) => (
                <FaqItem
                  key={item.q}
                  item={item}
                  index={i}
                  open={openFaq === i}
                  onToggle={() => setOpenFaq(openFaq === i ? null : i)}
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── FINAL CTA ────────────────────────────────────────────────────── */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-4xl px-4">
          <Reveal>
            <div className="relative overflow-hidden rounded-3xl border border-[var(--accent)]/20 bg-[var(--accent)]/6 px-8 py-16 text-center shadow-[0_1px_2px_rgba(0,0,0,0.04),0_24px_64px_-16px_rgba(0,0,0,0.4)]">
              {/* Glow */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 flex items-center justify-center"
              >
                <div className="h-64 w-96 rounded-full bg-[var(--accent)]/15 blur-[80px]" />
              </div>

              <div className="relative">
                <h2 className="text-balance text-4xl font-bold tracking-tight text-white sm:text-5xl">
                  {t("cta.heading")}
                </h2>
                <p className="mx-auto mt-4 max-w-lg text-pretty text-base leading-relaxed text-white/60">
                  {t("cta.subheading")}
                </p>
                <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
                  <motion.a
                    href="#hero"
                    whileHover={{ scale: 1.04 }}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-8 py-3.5 text-sm font-semibold text-black shadow-[0_0_24px_rgba(var(--accent-rgb),0.35)] transition-all duration-300 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {t("cta.button")}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                  <p className="text-xs text-white/35">{t("cta.note")}</p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </main>
  );
}