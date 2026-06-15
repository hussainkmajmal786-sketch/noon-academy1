"use client";

import { Quote, Star } from "lucide-react";
import { motion } from "framer-motion";
import { directors, vision } from "@/content/school";
import { DirectorAvatar } from "@/components/marketing/DirectorAvatar";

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

/** Shared leadership / directors block used on About (full) and Home (compact). */
export function Leadership({ withVision = true }: { withVision?: boolean }) {
  const founder = directors.find((d) => d.founder);
  const team = directors.filter((d) => !d.founder);

  return (
    <section className="relative overflow-hidden py-20">
      <div className="absolute inset-0 bg-gradient-to-b from-brand-50/50 to-transparent" />
      <div className="orb orb-gold absolute left-[5%] top-[30%] h-[200px] w-[200px] opacity-15" />

      <div className="container-page relative">
        <motion.header
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-80px" }}
          variants={fadeUp}
          custom={0}
          className="mx-auto max-w-2xl text-center"
        >
          <span className="badge-chip mb-4 inline-flex">
            <Star className="h-3 w-3 text-gold-500" /> Our Core Team
          </span>
          <h2 className="section-heading">Founder & Directors</h2>
          <p className="section-subheading mx-auto">
            A team of qualified scholars and educators guiding Noon&apos;s mission.
          </p>
        </motion.header>

        {/* Vision & Mission */}
        {withVision && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={stagger}
            className="mx-auto mt-12 grid max-w-4xl gap-5 md:grid-cols-2"
          >
            {[
              { title: "Our Vision", text: vision.statement },
              { title: "Our Mission", text: vision.mission },
            ].map((item, i) => (
              <motion.div key={item.title} variants={fadeUp} custom={i}>
                <div className="card h-full border-brand-200/50">
                  <h3 className="font-display text-xs font-bold uppercase tracking-wider text-brand-600">
                    {item.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-gray-600">
                    {item.text}
                  </p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Founder — highlighted */}
        {founder && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-40px" }}
            variants={fadeUp}
            custom={0}
            className="mx-auto mt-12 max-w-3xl"
          >
            <div className="card relative overflow-hidden border-brand-200/50 bg-gradient-to-br from-white/80 to-brand-50/50">
              {/* Gold accent line */}
              <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-gold-400 via-gold-500 to-brand-500" />

              <span className="absolute right-4 top-5 inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-400/15 to-gold-500/10 px-3 py-1 text-xs font-bold text-gold-600 border border-gold-400/20">
                <Star className="h-3 w-3" /> Founder
              </span>

              <div className="flex flex-col items-center gap-6 text-center sm:flex-row sm:text-left">
                <DirectorAvatar
                  name={founder.name}
                  photo={founder.photo}
                  size={96}
                  className="h-24 w-24 shrink-0 rounded-2xl shadow-lg shadow-brand-600/25"
                  textClass="text-3xl"
                />
                <div>
                  <h3 className="font-display text-2xl font-extrabold text-brand-900">
                    {founder.name}
                  </h3>
                  <p className="mt-1 text-sm font-semibold text-brand-600">
                    {founder.role}
                  </p>
                  <p className="mt-3 flex gap-2 text-sm italic leading-relaxed text-gray-500">
                    <Quote className="h-4 w-4 shrink-0 text-brand-300" />
                    {founder.vision}
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        )}

        {/* Directors grid */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-40px" }}
          variants={stagger}
          className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4"
        >
          {team.map((d, i) => (
            <motion.div key={d.name} variants={fadeUp} custom={i}>
              <div className="card group flex h-full flex-col text-center transition-all hover:shadow-elevated">
                <DirectorAvatar
                  name={d.name}
                  photo={d.photo}
                  className="mx-auto h-16 w-16 rounded-2xl transition-all duration-300 group-hover:shadow-glow"
                  textClass="text-xl"
                />
                <div className="mt-3 font-semibold text-brand-900">{d.name}</div>
                <div className="text-xs text-gray-400">{d.role}</div>
                <div className="mt-2">
                  <span className="badge-chip text-[10px]">{d.focus}</span>
                </div>
                {d.vision && (
                  <p className="mt-3 flex-1 text-xs leading-relaxed text-gray-400 group-hover:text-gray-500 transition-colors">
                    &ldquo;{d.vision}&rdquo;
                  </p>
                )}
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
