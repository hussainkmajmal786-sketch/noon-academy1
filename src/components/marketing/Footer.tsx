import Link from "next/link";
import { Logo } from "@/components/Logo";
import { Instagram, Facebook, Youtube, Heart } from "lucide-react";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-brand-950 to-[#011a14] text-white">
      {/* Gold hairline top border */}
      <div className="h-px bg-gradient-to-r from-transparent via-gold-400/50 to-transparent" />

      {/* Subtle geometric pattern */}
      <div className="geo-pattern" style={{ opacity: 0.02 }} />

      {/* Decorative orbs */}
      <div className="orb orb-emerald absolute -left-20 top-20 h-60 w-60 opacity-20" />
      <div className="orb orb-gold absolute -right-20 bottom-10 h-40 w-40 opacity-10" />

      <div className="container-page relative grid gap-10 py-14 md:grid-cols-4">
        <div className="md:col-span-1">
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-white/50">
            Quality Islamic education through innovative, engaging, and accessible learning.
          </p>
          <div className="mt-5 flex gap-3">
            {[
              { icon: Instagram, label: "Instagram" },
              { icon: Facebook, label: "Facebook" },
              { icon: Youtube, label: "YouTube" },
            ].map(({ icon: Icon, label }) => (
              <a
                key={label}
                href="#"
                aria-label={label}
                className="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-white/50 transition-all duration-300 hover:bg-brand-600/30 hover:text-white hover:scale-110"
              >
                <Icon className="h-4 w-4" />
              </a>
            ))}
          </div>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300/90">
            Programs
          </h4>
          <ul className="space-y-2.5 text-sm text-white/45">
            <li className="transition-colors hover:text-white/80">Basic Level</li>
            <li className="transition-colors hover:text-white/80">Mid Level</li>
            <li className="transition-colors hover:text-white/80">Higher Level 1 & 2</li>
            <li className="transition-colors hover:text-white/80">Qur&apos;an with Tajweed</li>
            <li className="transition-colors hover:text-white/80">Thajheez Course</li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300/90">
            Platform
          </h4>
          <ul className="space-y-2.5 text-sm text-white/45">
            <li>
              <Link href="/courses" className="transition-colors hover:text-white/80">Courses</Link>
            </li>
            <li>
              <Link href="/about" className="transition-colors hover:text-white/80">About</Link>
            </li>
            <li>
              <Link href="/contact" className="transition-colors hover:text-white/80">Contact</Link>
            </li>
            <li>
              <Link href="/login" className="transition-colors hover:text-white/80">Log in</Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="mb-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300/90">
            For Families
          </h4>
          <ul className="space-y-2.5 text-sm text-white/45">
            <li className="transition-colors hover:text-white/80">Flexible scheduling</li>
            <li className="transition-colors hover:text-white/80">Progress monitoring</li>
            <li className="transition-colors hover:text-white/80">Parent dashboard</li>
            <li className="transition-colors hover:text-white/80">Certificates</li>
          </ul>
        </div>
      </div>

      <div className="relative border-t border-white/5 py-5">
        <div className="container-page flex flex-col items-center justify-between gap-2 text-center text-xs text-white/30 sm:flex-row">
          <p>© {new Date().getFullYear()} Noon: The Virtual Moral School. All rights reserved.</p>
          <p className="inline-flex items-center gap-1">
            Made with <Heart className="h-3 w-3 text-rose-400/60" /> for the Ummah
          </p>
        </div>
      </div>
    </footer>
  );
}
