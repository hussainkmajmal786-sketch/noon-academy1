"use client";

import { motion } from "framer-motion";
import { Route } from "lucide-react";
import { howItWorks } from "@/content/school";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export function HowItWorks() {
  return (
    <section className="container-page py-20">
      <motion.header
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, margin: "-80px" }}
        variants={fadeUp}
        custom={0}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="badge-chip mb-4 inline-flex">
          <Route className="h-3 w-3" /> Simple to start
        </span>
        <h2 className="section-heading">How it works</h2>
        <p className="section-subheading mx-auto">
          From first lesson to certification in four simple steps.
        </p>
      </motion.header>

      <div className="relative mt-14">
        {/* Connecting line (desktop) */}
        <div className="absolute left-0 right-0 top-7 hidden h-px bg-gradient-to-r from-transparent via-brand-200 to-transparent lg:block" />

        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {howItWorks.map((s, i) => (
            <motion.div
              key={s.step}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              custom={i}
              className="relative text-center"
            >
              <span className="relative z-10 mx-auto grid h-14 w-14 place-items-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 font-display text-lg font-extrabold text-white shadow-lg shadow-brand-600/25">
                {s.step}
              </span>
              <h3 className="mt-5 font-display text-lg font-bold text-brand-900">
                {s.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{s.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
