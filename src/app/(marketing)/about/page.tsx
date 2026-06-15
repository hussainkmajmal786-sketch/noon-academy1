"use client";

import { whyUs, vision } from "@/content/school";
import { CheckCircle2, Heart, BookOpen, Award, Lightbulb, Users } from "lucide-react";
import { motion } from "framer-motion";
import { Leadership } from "@/components/marketing/Leadership";

export default function AboutPage() {
  const valueIcons = [Lightbulb, Heart, Award, Users];

  const fadeUp = {
    hidden: { opacity: 0, y: 20 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: { delay: i * 0.1, duration: 0.5 },
    }),
  };

  const stagger = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.08 } },
  };

  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="geo-pattern" />
        <div className="orb orb-emerald absolute left-[10%] top-[20%] h-[300px] w-[300px] animate-float opacity-20" />
        <div className="orb orb-gold absolute right-[10%] bottom-[20%] h-[200px] w-[200px] animate-float-slow opacity-15" />

        <div className="container-page relative py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
              <BookOpen className="h-3.5 w-3.5" /> About us
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold text-white sm:text-5xl">
              About{" "}
              <span className="bg-gradient-to-r from-emerald-300 to-gold-400 bg-clip-text text-transparent">
                Noon
              </span>
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/60">
              Noon: The Virtual Moral School delivers quality Islamic education
              in innovative ways. We combine a structured, three-level curriculum
              with live mentorship, daily habit-building, and continuous progress
              monitoring — helping students grow in knowledge and character,
              wherever they are.
            </p>
          </motion.div>
        </div>

        {/* Bottom curve */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 1080 0 1440 30V60H0Z" fill="#fafdfb" />
          </svg>
        </div>
      </section>

      {/* Values */}
      <section className="container-page py-20">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          What we stand for
        </motion.h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {vision.values.map((v, i) => {
            const Icon = valueIcons[i] || Heart;
            return (
              <motion.div key={v.title} variants={fadeUp} custom={i}>
                <div className="card group h-full">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-50 text-brand-600 transition-all duration-300 group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white group-hover:shadow-glow">
                    <Icon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-3 font-display font-bold text-brand-800">
                    {v.title}
                  </h3>
                  <p className="mt-1 text-sm text-gray-500">{v.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </section>

      {/* Promise */}
      <section className="container-page pb-20">
        <motion.h2
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="section-heading"
        >
          Our promise
        </motion.h2>
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          className="mt-8 grid gap-4 sm:grid-cols-2"
        >
          {whyUs.map((w, i) => (
            <motion.div key={w} variants={fadeUp} custom={i}>
              <div className="flex items-start gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-brand-500 text-white">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                </span>
                <p className="text-sm text-gray-600">{w}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* Founder & Directors with vision */}
      <Leadership withVision />
    </>
  );
}
