"use client";

import { motion } from "framer-motion";
import { BadgeCheck, Users2 } from "lucide-react";
import { mentors } from "@/content/school";

function initials(name: string) {
  return name
    .replace(/^Ustadh\s+/i, "")
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.08, duration: 0.5, ease: "easeOut" },
  }),
};

export function Mentors() {
  return (
    <section className="container-page py-20">
      <motion.header
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.5 }}
        className="mx-auto max-w-2xl text-center"
      >
        <span className="badge-chip mb-4 inline-flex">
          <Users2 className="h-3 w-3" /> Learn from the best
        </span>
        <h2 className="section-heading">Our qualified mentors</h2>
        <p className="section-subheading mx-auto">
          Experienced male & female scholars and certified Huffaz guiding every learner.
        </p>
      </motion.header>

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {mentors.map((m, i) => (
          <motion.div
            key={m.name}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            custom={i}
            className="group relative overflow-hidden rounded-2xl border border-brand-100 bg-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_16px_40px_-12px_rgba(6,78,59,0.18)]"
          >
            {/* gradient ring avatar */}
            <div className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-gradient-to-br from-brand-500 to-brand-700 p-[3px]">
              <div className="grid h-full w-full place-items-center rounded-full bg-white font-display text-xl font-extrabold text-brand-700">
                {initials(m.name)}
              </div>
            </div>
            <h3 className="mt-4 inline-flex items-center gap-1.5 font-display text-base font-bold text-brand-900">
              {m.name}
              <BadgeCheck className="h-4 w-4 text-brand-500" />
            </h3>
            <p className="mt-1 text-sm text-gray-500">{m.subject}</p>
            <span className="mt-3 inline-block rounded-full bg-brand-50 px-3 py-1 text-[11px] font-semibold text-brand-600">
              {m.credential}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
