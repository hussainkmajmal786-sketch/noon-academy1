"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Clock, Users, Radio, Star, CheckCircle2, GraduationCap } from "lucide-react";
import { enrollPrograms } from "@/content/school";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.07, duration: 0.5, ease: "easeOut" },
  }),
};

export function ProgramsGrid() {
  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/40 to-transparent" />
      <div className="container-page relative">
        <motion.header
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div className="max-w-2xl">
            <span className="badge-chip mb-4 inline-flex">
              <GraduationCap className="h-3 w-3" /> Admissions open
            </span>
            <h2 className="section-heading">Explore our programs</h2>
            <p className="section-subheading">
              Choose the right batch for your child — from Qur&apos;an foundations to
              advanced Islamic sciences.
            </p>
          </div>
          <Link href="/courses" className="btn-ghost shrink-0">
            View all courses <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.header>

        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {enrollPrograms.map((p, i) => (
            <motion.article
              key={p.title}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              custom={i}
              className={`group relative flex flex-col overflow-hidden rounded-2xl border bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(6,78,59,0.18)] ${
                p.popular ? "border-brand-300 ring-1 ring-brand-200" : "border-brand-100"
              }`}
            >
              {/* top accent */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-500 via-emerald-400 to-gold-400 opacity-0 transition-opacity group-hover:opacity-100" />

              {p.popular && (
                <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-gold-400/20 to-gold-500/10 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-gold-600 ring-1 ring-gold-400/30">
                  <Star className="h-2.5 w-2.5 fill-current" /> Popular
                </span>
              )}

              <span className="badge-chip self-start">{p.tag}</span>
              <h3 className="mt-3 font-display text-lg font-bold text-brand-900">
                {p.title}
              </h3>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-gray-500">
                <span className="inline-flex items-center gap-1">
                  <Users className="h-3.5 w-3.5 text-brand-500" /> {p.audience}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5 text-brand-500" /> {p.duration}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Radio className="h-3.5 w-3.5 text-brand-500" /> {p.mode}
                </span>
              </div>

              <ul className="mt-4 flex-1 space-y-2">
                {p.highlights.map((h) => (
                  <li key={h} className="flex items-start gap-2 text-sm text-gray-600">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                    {h}
                  </li>
                ))}
              </ul>

              <Link
                href="/signup"
                className="btn-primary mt-5 w-full justify-center"
              >
                Enroll now <ArrowRight className="h-4 w-4" />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
