"use client";

import Image from "next/image";
import { motion } from "framer-motion";

/**
 * Official Noon promotional banner — the exact flat artwork from
 * /public/promo-banner.jpg, displayed responsively in a rounded card.
 */
export function PromoBanner() {
  return (
    <section className="container-page py-12">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-60px" }}
        transition={{ duration: 0.5 }}
        className="overflow-hidden rounded-3xl border border-brand-100 shadow-[0_16px_48px_-16px_rgba(6,78,59,0.25)]"
      >
        <Image
          src="/promo-banner.jpg"
          alt="Noon Virtual Moral School — Let's make our children's religious learning smart too. Our Features: structured 3-level courses, public-exam & madrasa support, special Hifz courses, one-to-one & group classes. Contact: 9539 415 313, 9539 915 313, 9562 115 313."
          width={1600}
          height={700}
          className="h-auto w-full"
          sizes="(max-width: 1280px) 100vw, 1280px"
          priority={false}
        />
      </motion.div>
    </section>
  );
}
