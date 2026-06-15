"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  GraduationCap,
  CalendarClock,
  Trophy,
  HeartHandshake,
} from "lucide-react";
import { whyUs, levels } from "@/content/school";
import { Leadership } from "@/components/marketing/Leadership";
import { StatsBand } from "@/components/marketing/StatsBand";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { Testimonials } from "@/components/marketing/Testimonials";
import { Faq } from "@/components/marketing/Faq";
import { ScrollProgress } from "@/components/marketing/ScrollProgress";
import { TiltCard } from "@/components/marketing/TiltCard";
import { Mandala } from "@/components/marketing/Mandala";
import { ProgramsGrid } from "@/components/marketing/ProgramsGrid";
import { Mentors } from "@/components/marketing/Mentors";
import { AdmissionsBanner } from "@/components/marketing/AdmissionsBanner";
import { PromoBanner } from "@/components/marketing/PromoBanner";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.6, ease: "easeOut" },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.08 } },
};

const cardHover = {
  rest: { y: 0, scale: 1 },
  hover: { y: -4, scale: 1.01, transition: { duration: 0.3 } },
};

// Per-word headline reveal — each word rises + un-blurs into place.
const wordReveal = {
  hidden: { opacity: 0, y: "0.5em", filter: "blur(8px)" },
  visible: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] as const },
  },
};

export default function HomePage() {
  return (
    <>
      <ScrollProgress />

      {/* ─── Hero ─────────────────────────────────────────── */}
      <section className="hero-gradient relative min-h-[90vh] flex items-center">
        {/* Subtle decorative glow — restrained for a premium feel */}
        <div className="orb orb-gold absolute right-[8%] bottom-[18%] h-[320px] w-[320px] animate-float-slow opacity-15" />
        <div className="orb orb-emerald absolute left-[6%] top-[22%] h-[360px] w-[360px] animate-float opacity-15" />

        {/* Geometric pattern overlay */}
        <div className="geo-pattern" />

        <div className="container-page relative grid items-center gap-12 py-20 lg:grid-cols-2 lg:py-28">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <span className="flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-300">
                <span className="h-px w-10 bg-gradient-to-r from-gold-400/70 to-transparent" />
                Quality Islamic Education
              </span>
            </motion.div>

            <motion.h1
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
              }}
              className="mt-6 font-display text-[2.6rem] font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-[3.75rem]"
            >
              {"Nurturing faith, character &".split(" ").map((word, i) => (
                <motion.span key={i} variants={wordReveal} className="mr-[0.25em] inline-block">
                  {word}
                </motion.span>
              ))}
              <motion.span
                variants={wordReveal}
                className="mr-[0.25em] inline-block accent-serif bg-gradient-to-r from-gold-200 via-gold-300 to-gold-400 bg-clip-text text-transparent"
              >
                good habits
              </motion.span>
              <motion.span variants={wordReveal} className="inline-block text-white/90">
                — every day.
              </motion.span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="mt-7 max-w-xl font-serif text-xl leading-relaxed text-white/70"
            >
              A structured 4½-year moral &amp; Islamic studies journey with live
              classes, daily habit tracking, progress monitoring, and recognized
              certifications — crafted for the discerning modern family.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.6 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 rounded-lg bg-gradient-to-b from-gold-400 to-gold-500 px-7 py-3.5 text-sm font-semibold tracking-wide text-brand-950 shadow-[0_10px_30px_-10px_rgba(201,162,39,0.6)] transition-all duration-500 ease-out hover:brightness-[1.05] active:scale-[0.98]"
              >
                Begin the journey
                <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/courses"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 px-7 py-3.5 text-sm font-medium tracking-wide text-white transition-all duration-500 ease-out hover:border-gold-300/70 hover:text-gold-200"
              >
                Explore programs
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="mt-10 flex flex-wrap gap-8"
            >
              <HeroStat value="3-Level" label="Curriculum" />
              <span className="h-10 w-px bg-white/15" />
              <HeroStat value="1-to-1" label="Live classes" />
              <span className="h-10 w-px bg-white/15" />
              <HeroStat value="Certified" label="Huffaz mentors" />
            </motion.div>
          </div>

          {/* Right side — feature grid with rotating mandala + 3D tilt */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="relative"
          >
            {/* Rotating Islamic geometric mandala behind the card */}
            <Mandala className="absolute -right-10 -top-16 h-72 w-72 opacity-40 lg:-right-16 lg:h-96 lg:w-96" />

            <TiltCard className="rounded-3xl" intensity={7}>
              <div
                className="rounded-3xl border border-white/10 bg-white/5 p-6 backdrop-blur-xl shadow-2xl"
                style={{ transform: "translateZ(40px)" }}
              >
                <div className="grid grid-cols-2 gap-4">
                  <HeroFeature icon={GraduationCap} title="3-Level Studies" desc="Basic · Mid · Higher" delay={0.4} />
                  <HeroFeature icon={CalendarClock} title="Flexible" desc="Scheduling for families" delay={0.5} />
                  <HeroFeature icon={Trophy} title="Gamified" desc="XP, badges, streaks" delay={0.6} />
                  <HeroFeature icon={HeartHandshake} title="Moral Diary" desc="Daily habit tracking" delay={0.7} />
                </div>

                {/* Live indicator */}
                <div className="mt-4 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 px-4 py-3 backdrop-blur-sm">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400" />
                  </span>
                  <span className="text-xs font-medium text-white/70">
                    Families across the world learning right now
                  </span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 1080 0 1440 30V60H0Z" fill="#fafdfb" />
          </svg>
        </div>
      </section>

      {/* ─── Impact stats ──────────────────────────────────── */}
      <StatsBand />

      {/* ─── Official promotional banner ───────────────────── */}
      <PromoBanner />

      {/* ─── Programs / batches (Xylem-style enroll grid) ──── */}
      <ProgramsGrid />

      {/* ─── Why Us ────────────────────────────────────────── */}
      <section className="container-page py-20">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={0}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow eyebrow-center mb-5">Why families choose us</span>
          <h2 className="section-heading">
            Everything for consistent{" "}
            <span className="accent-serif text-brand-600">moral growth</span>
          </h2>
          <span className="rule-gold mt-6 block" />
          <p className="section-subheading mx-auto">
            A holistic system designed to help families nurture strong Islamic values and good habits.
          </p>
        </motion.header>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-60px" }}
          variants={stagger}
          className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          {whyUs.map((item, i) => (
            <motion.div
              key={item}
              variants={fadeUp}
              custom={i}
              whileHover="hover"
              initial="rest"
            >
              <motion.div variants={cardHover} className="card group flex items-start gap-3 h-full">
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm leading-relaxed text-gray-600 group-hover:text-gray-800 transition-colors">
                  {item}
                </p>
              </motion.div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── Admissions / free-trial banner ────────────────── */}
      <AdmissionsBanner />

      {/* ─── Three-Level Curriculum ────────────────────────── */}
      <section className="container-page py-20">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={0}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="eyebrow eyebrow-center mb-5">Progressive journey</span>
          <h2 className="section-heading">
            The <span className="accent-serif text-brand-600">Three-Level</span> Curriculum
          </h2>
          <span className="rule-gold mt-6 block" />
          <p className="section-subheading mx-auto">
            A progressive 4½-year journey from foundations to mastery.
          </p>
        </motion.header>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          className="mt-12 grid gap-6 lg:grid-cols-2"
        >
          {levels.map((lvl, i) => (
            <motion.div key={lvl.name} variants={fadeUp} custom={i}>
              <div className="card group relative overflow-hidden">
                {/* Level number badge */}
                <div className="absolute -right-3 -top-3 grid h-16 w-16 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50 font-display text-2xl font-extrabold text-brand-300 opacity-60 transition-all group-hover:opacity-100 group-hover:text-brand-400">
                  {i + 1}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <h3 className="font-display text-xl font-bold text-brand-800">
                    {lvl.name}
                  </h3>
                  <span className="rounded-full bg-gradient-to-r from-brand-500 to-brand-600 px-3 py-0.5 text-xs font-bold text-white shadow-sm">
                    {lvl.duration}
                  </span>
                  <span className="badge-chip">{lvl.forClasses}</span>
                </div>

                <ul className="mt-5 space-y-2.5">
                  {lvl.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-2.5 text-sm text-gray-600"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ─── How it works ──────────────────────────────────── */}
      <HowItWorks />

      {/* ─── Mentors showcase (learn from the best) ────────── */}
      <Mentors />

      {/* ─── Team / Leadership ─────────────────────────────── */}
      <Leadership withVision={false} />

      {/* ─── Testimonials (social proof before CTA) ────────── */}
      <Testimonials />

      {/* ─── FAQ ───────────────────────────────────────────── */}
      <Faq />

      {/* ─── CTA ───────────────────────────────────────────── */}
      <section className="hero-gradient relative overflow-hidden py-24">
        <div className="geo-pattern" />
        <div className="orb orb-gold absolute right-[15%] bottom-[20%] h-[240px] w-[240px] opacity-10" />

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          custom={0}
          className="container-page relative flex flex-col items-center justify-between gap-10 text-center md:flex-row md:text-left"
        >
          <div>
            <span className="eyebrow mb-5 text-gold-300">Admissions open</span>
            <h2 className="font-display text-3xl font-semibold leading-tight text-white sm:text-[2.6rem]">
              Begin your child&apos;s{" "}
              <span className="accent-serif bg-gradient-to-r from-gold-200 to-gold-400 bg-clip-text text-transparent">
                moral journey
              </span>{" "}
              today
            </h2>
            <p className="mt-4 max-w-lg font-serif text-xl text-white/65">
              Join families learning Qur&apos;an, character &amp; good habits —
              anywhere in the world.
            </p>
          </div>
          <Link
            href="/signup"
            className="group inline-flex shrink-0 items-center gap-2 rounded-lg bg-gradient-to-b from-gold-400 to-gold-500 px-8 py-4 font-semibold tracking-wide text-brand-950 shadow-[0_12px_36px_-12px_rgba(201,162,39,0.6)] transition-all duration-500 ease-out hover:brightness-[1.05] active:scale-[0.98]"
          >
            Get started
            <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" />
          </Link>
        </motion.div>
      </section>
    </>
  );
}

/* ─── Sub-components ──────────────────────────────────────── */

function HeroStat({ value, label }: { value: string; label: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-semibold text-gold-300">{value}</div>
      <div className="mt-0.5 text-[11px] font-medium uppercase tracking-[0.15em] text-white/45">
        {label}
      </div>
    </div>
  );
}

function HeroFeature({
  icon: Icon,
  title,
  desc,
  delay,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  desc: string;
  delay: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      className="group rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm transition-all duration-300 hover:bg-white/10 hover:border-white/20"
    >
      <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-400/30 to-brand-600/20 text-emerald-300">
        <Icon className="h-5 w-5" />
      </span>
      <div className="mt-3 text-sm font-semibold text-white">{title}</div>
      <div className="text-xs text-white/40">{desc}</div>
    </motion.div>
  );
}



