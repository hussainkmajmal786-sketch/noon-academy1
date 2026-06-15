"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type Span = "1x1" | "2x1" | "2x2" | "full";
type Tone = "light" | "gold" | "dark";

const SPAN: Record<Span, string> = {
  "1x1": "col-span-1",
  "2x1": "col-span-2",
  "2x2": "col-span-2 row-span-2",
  full: "col-span-2 lg:col-span-4",
};

const TONE: Record<Tone, string> = {
  light: "glass",
  gold: "glass-gold",
  dark: "glass-dark text-white",
};

/**
 * Frosted-glass Bento tile. Animates in on view; respects the global
 * reduced-motion rule (framer reads prefers-reduced-motion automatically for
 * whileInView opacity/translate).
 */
export function GlassCard({
  children,
  span = "1x1",
  tone = "light",
  className,
  index = 0,
  decorative = false,
}: {
  children: React.ReactNode;
  span?: Span;
  tone?: Tone;
  className?: string;
  index?: number;
  decorative?: boolean;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ delay: index * 0.06, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        "relative overflow-hidden p-5 sm:p-6",
        TONE[tone],
        SPAN[span],
        className
      )}
    >
      {decorative && (
        <span className="star-overlay -right-8 -top-8 h-32 w-32" />
      )}
      <div className="relative h-full">{children}</div>
    </motion.div>
  );
}
