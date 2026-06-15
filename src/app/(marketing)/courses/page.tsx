"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { BookOpen, Users, Layers, Sparkles, GraduationCap } from "lucide-react";
import { corePrograms } from "@/content/school";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5 },
  }),
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function CoursesPage() {
  // Since we can't use prisma directly in a client component, we show the programs
  // from content and a CTA to sign up. The DB-powered version will work server-side.
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="geo-pattern" />
        <div className="orb orb-emerald absolute left-[10%] top-[20%] h-[300px] w-[300px] animate-float opacity-20" />

        <div className="container-page relative py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
              <GraduationCap className="h-3.5 w-3.5" /> Our programs
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold text-white sm:text-5xl">
              Courses
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/60">
              Explore our Islamic studies, moral education, Qur&apos;an and
              life-skills programs.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 1080 0 1440 30V60H0Z" fill="#fafdfb" />
          </svg>
        </div>
      </section>

      {/* Programs grid */}
      <section className="container-page py-20">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {corePrograms.map((p, i) => (
            <motion.article
              key={p.title}
              variants={fadeUp}
              custom={i}
              className="card group relative flex flex-col overflow-hidden"
            >
              {/* Accent top */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-400 via-brand-500 to-emerald-400 opacity-0 transition-opacity group-hover:opacity-100" />

              <div className="mb-3 flex items-center justify-between">
                <span className="badge-chip">
                  <BookOpen className="h-3 w-3" /> Program
                </span>
              </div>

              <h3 className="font-display text-lg font-bold text-brand-800">
                {p.title}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-500">
                {p.desc}
              </p>

              <Link
                href="/signup"
                className="btn-primary mt-5 w-full"
              >
                <Sparkles className="h-4 w-4" /> Enroll now
              </Link>
            </motion.article>
          ))}
        </motion.div>

        {/* Additional info */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12"
        >
          <div className="card mx-auto max-w-2xl text-center">
            <div className="mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-100 to-brand-50">
              <Users className="h-6 w-6 text-brand-600" />
            </div>
            <h3 className="mt-4 font-display text-lg font-bold text-brand-900">
              More courses coming soon
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Our catalog is expanding with new Islamic studies, character
              building, and life skills programs. Sign up to get notified.
            </p>
            <Link href="/signup" className="btn-primary mt-5 inline-flex">
              Get started
            </Link>
          </div>
        </motion.div>
      </section>
    </>
  );
}
