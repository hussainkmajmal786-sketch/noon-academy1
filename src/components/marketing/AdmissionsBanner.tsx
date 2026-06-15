"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, CalendarCheck, PhoneCall } from "lucide-react";

export function AdmissionsBanner() {
  return (
    <section className="container-page py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-700 via-brand-600 to-emerald-600 px-6 py-10 shadow-xl shadow-brand-700/20 sm:px-12"
      >
        <div className="geo-pattern" />
        <div className="orb orb-gold absolute -right-10 -top-10 h-56 w-56 opacity-30" />

        <div className="relative flex flex-col items-center gap-8 lg:flex-row lg:justify-between">
          <div className="text-center lg:text-left">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-bold text-white backdrop-blur-sm">
              <Sparkles className="h-3.5 w-3.5 text-gold-300" /> Admissions open 2026
            </span>
            <h2 className="mt-4 font-display text-2xl font-extrabold text-white sm:text-3xl">
              Book a{" "}
              <span className="bg-gradient-to-r from-gold-200 to-gold-400 bg-clip-text text-transparent">
                free trial class
              </span>{" "}
              today
            </h2>
            <p className="mt-2 max-w-xl text-sm text-white/70">
              Experience a live Noon class before you enroll — no cost, no commitment.
              Flexible timings for families worldwide.
            </p>
          </div>

          <div className="flex shrink-0 flex-col gap-3 sm:flex-row">
            <Link
              href="/signup"
              className="group inline-flex items-center justify-center gap-2 rounded-xl bg-white px-6 py-3.5 text-sm font-bold text-brand-700 shadow-lg transition-all duration-300 hover:bg-brand-50 active:scale-[0.97]"
            >
              <CalendarCheck className="h-4 w-4" />
              Book free trial
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white/20"
            >
              <PhoneCall className="h-4 w-4" />
              Talk to us
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
