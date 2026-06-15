"use client";

import { useEffect, useRef, useState } from "react";
import {
  motion,
  useInView,
  useMotionValue,
  useReducedMotion,
  animate,
} from "framer-motion";
import { Globe, Users, Heart, GraduationCap } from "lucide-react";
import { stats } from "@/content/school";

const ICONS = [Globe, Users, Heart, GraduationCap];

function CountUp({
  to,
  decimals = 0,
  suffix = "",
}: {
  to: number;
  decimals?: number;
  suffix?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduce = useReducedMotion();
  const mv = useMotionValue(0);
  const [display, setDisplay] = useState("0");

  useEffect(() => {
    if (!inView) return;
    if (reduce) {
      setDisplay(to.toFixed(decimals));
      return;
    }
    const controls = animate(mv, to, {
      duration: 1.4,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(v.toFixed(decimals)),
    });
    return controls.stop;
  }, [inView, to, decimals, mv, reduce]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export function StatsBand() {
  return (
    <section className="relative overflow-hidden border-y border-brand-100 bg-gradient-to-br from-brand-900 via-brand-800 to-brand-950 py-14">
      <div className="geo-pattern" />
      <div className="container-page relative">
        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
          {stats.map((s, i) => {
            const Icon = ICONS[i] ?? Globe;
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="text-center"
              >
                <span className="mx-auto mb-3 grid h-11 w-11 place-items-center rounded-xl border border-white/10 bg-white/5 text-emerald-300 backdrop-blur-sm">
                  <Icon className="h-5 w-5" />
                </span>
                <div className="font-display text-3xl font-extrabold text-white sm:text-4xl">
                  <CountUp to={s.value} decimals={s.decimals ?? 0} suffix={s.suffix} />
                </div>
                <div className="mt-1 text-xs font-medium text-white/50">{s.label}</div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
