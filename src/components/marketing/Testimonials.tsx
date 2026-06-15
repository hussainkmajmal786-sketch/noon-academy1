"use client";

import { motion } from "framer-motion";
import { Quote, Star } from "lucide-react";
import { testimonials } from "@/content/school";

function initials(name: string) {
  return name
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
    transition: { delay: i * 0.1, duration: 0.5, ease: "easeOut" },
  }),
};

export function Testimonials() {
  return (
    <section className="bg-[#f5faf7] py-20">
      <div className="container-page">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={0}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="badge-chip mb-4 inline-flex">
            <Star className="h-3 w-3 text-gold-500" /> Loved by families
          </span>
          <h2 className="section-heading">What parents say</h2>
          <p className="section-subheading mx-auto">
            Families around the world trust Noon with their children&apos;s moral education.
          </p>
        </motion.header>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t, i) => (
            <motion.figure
              key={t.name}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-40px" }}
              variants={fadeUp}
              custom={i}
              className="card flex h-full flex-col"
            >
              <Quote className="h-7 w-7 text-brand-200" />
              <blockquote className="mt-3 flex-1 text-sm italic leading-relaxed text-gray-600">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <div className="mt-5 flex items-center gap-1 text-gold-500">
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <figcaption className="mt-4 flex items-center gap-3 border-t border-brand-50 pt-4">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-brand-100 to-brand-200/60 font-display text-sm font-bold text-brand-600">
                  {initials(t.name)}
                </span>
                <span>
                  <span className="block text-sm font-semibold text-brand-900">
                    {t.name}
                  </span>
                  <span className="block text-xs text-gray-400">{t.role}</span>
                </span>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>
    </section>
  );
}
