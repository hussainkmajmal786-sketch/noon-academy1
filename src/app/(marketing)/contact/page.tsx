"use client";

import { motion } from "framer-motion";
import { Mail, Phone, MessageCircle, MapPin, Send } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    transition: { delay: i * 0.1, duration: 0.5 },
  }),
};

export default function ContactPage() {
  return (
    <>
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden">
        <div className="geo-pattern" />
        <div className="orb orb-emerald absolute right-[10%] top-[20%] h-[250px] w-[250px] animate-float opacity-20" />

        <div className="container-page relative py-20 lg:py-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur-sm">
              <MessageCircle className="h-3.5 w-3.5" /> Reach out
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold text-white sm:text-5xl">
              Get in touch
            </h1>
            <p className="mt-5 text-lg leading-relaxed text-white/60">
              Have a question about admissions, programs, or scheduling?
              We&apos;d love to help your family begin.
            </p>
          </motion.div>
        </div>

        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1440 60" fill="none" className="w-full">
            <path d="M0 60V30C360 0 1080 0 1440 30V60H0Z" fill="#fafdfb" />
          </svg>
        </div>
      </section>

      {/* Content */}
      <section className="container-page grid gap-10 py-20 lg:grid-cols-2">
        {/* Contact cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="space-y-4"
        >
          {[
            {
              icon: Mail,
              label: "Email us",
              value: "hello@noonschool.academy",
              href: "mailto:hello@noonschool.academy",
              gradient: "from-brand-500 to-brand-600",
            },
            {
              icon: Phone,
              label: "Call us",
              value: "+91 9539 415 313",
              href: "tel:+919539415313",
              gradient: "from-emerald-500 to-teal-500",
            },
            {
              icon: MessageCircle,
              label: "WhatsApp",
              value: "Chat on WhatsApp",
              href: "https://wa.me/919539415313",
              gradient: "from-green-500 to-emerald-600",
            },
            {
              icon: MapPin,
              label: "Location",
              value: "Available worldwide — 100% online",
              href: "#",
              gradient: "from-brand-600 to-brand-700",
            },
          ].map((item, i) => (
            <motion.a
              key={item.label}
              href={item.href}
              variants={fadeUp}
              custom={i}
              className="card group flex items-center gap-4"
            >
              <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-gradient-to-br ${item.gradient} text-white shadow-md transition-all duration-300 group-hover:scale-110 group-hover:shadow-glow`}>
                <item.icon className="h-5 w-5" />
              </span>
              <div>
                <p className="text-xs font-semibold text-gray-400">{item.label}</p>
                <p className="text-sm font-medium text-brand-900">{item.value}</p>
              </div>
            </motion.a>
          ))}
        </motion.div>

        {/* Contact form */}
        <motion.form
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2, duration: 0.6 }}
          className="card space-y-5"
          action="#"
        >
          <h3 className="font-display text-xl font-bold text-brand-900">
            Send us a message
          </h3>
          <div>
            <label
              htmlFor="contact-name"
              className="mb-1.5 block text-sm font-medium text-gray-600"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              autoComplete="name"
              className="input"
              placeholder="Your name"
              required
            />
          </div>
          <div>
            <label
              htmlFor="contact-email"
              className="mb-1.5 block text-sm font-medium text-gray-600"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              className="input"
              placeholder="you@example.com"
              required
            />
          </div>
          <div>
            <label
              htmlFor="contact-message"
              className="mb-1.5 block text-sm font-medium text-gray-600"
            >
              Message
            </label>
            <textarea
              id="contact-message"
              name="message"
              className="input min-h-32 resize-none"
              placeholder="How can we help?"
              required
            />
          </div>
          <button type="submit" className="btn-primary w-full">
            <Send className="h-4 w-4" /> Send message
          </button>
        </motion.form>
      </section>
    </>
  );
}
