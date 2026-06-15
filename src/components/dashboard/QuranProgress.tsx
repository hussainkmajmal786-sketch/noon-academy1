"use client";

import { motion, useReducedMotion } from "framer-motion";
import { BookOpenText } from "lucide-react";

/**
 * Circular Qur'an progress ring (memorized surahs + last-read marker).
 * Pure SVG ring with an animated stroke-dashoffset reveal.
 */
export function QuranProgress({
  surahsMemorized = 12,
  surahsTotal = 114,
  lastRead = "Al-Mulk · Ayah 12",
}: {
  surahsMemorized?: number;
  surahsTotal?: number;
  lastRead?: string;
}) {
  const reduce = useReducedMotion();
  const pct = Math.round((surahsMemorized / surahsTotal) * 100);
  const R = 52;
  const C = 2 * Math.PI * R;
  const offset = C - (pct / 100) * C;

  return (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between">
        <div>
          <p className="eyebrow">Qur&apos;an Journey</p>
          <p className="mt-1 font-display text-lg font-semibold text-brand-900">
            Memorization
          </p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-600">
          <BookOpenText className="h-5 w-5" />
        </span>
      </div>

      <div className="mt-2 flex flex-1 items-center gap-5">
        <div className="relative h-32 w-32 shrink-0">
          <svg viewBox="0 0 128 128" className="h-full w-full -rotate-90">
            <circle cx="64" cy="64" r={R} fill="none" stroke="#ecfdf5" strokeWidth="10" />
            <defs>
              <linearGradient id="quran-grad" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#10b981" />
                <stop offset="100%" stopColor="#c9a227" />
              </linearGradient>
            </defs>
            <motion.circle
              cx="64"
              cy="64"
              r={R}
              fill="none"
              stroke="url(#quran-grad)"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={C}
              initial={{ strokeDashoffset: reduce ? offset : C }}
              whileInView={{ strokeDashoffset: offset }}
              viewport={{ once: true }}
              transition={{ duration: 1.4, ease: "easeOut" }}
            />
          </svg>
          <div className="absolute inset-0 grid place-items-center">
            <div className="text-center">
              <div className="font-display text-2xl font-bold text-brand-900">{pct}%</div>
              <div className="text-[10px] uppercase tracking-wider text-gray-400">
                complete
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <div>
            <div className="font-display text-xl font-bold text-brand-800">
              {surahsMemorized}
              <span className="text-sm font-normal text-gray-400">/{surahsTotal}</span>
            </div>
            <div className="text-xs text-gray-500">Surahs memorized</div>
          </div>
          <div className="rounded-xl bg-cream-100 px-3 py-2">
            <div className="text-[10px] uppercase tracking-wider text-gold-600">
              Last read
            </div>
            <div className="text-sm font-medium text-brand-900">{lastRead}</div>
          </div>
        </div>
      </div>
    </div>
  );
}
