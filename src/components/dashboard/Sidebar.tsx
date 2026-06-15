"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "@/components/Logo";
import type { LucideIcon } from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
}

export function Sidebar({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  return (
    <aside className="hidden w-64 shrink-0 border-r border-white/50 bg-white/55 backdrop-blur-2xl md:flex md:flex-col">
      <div className="border-b border-white/50 p-5">
        <Logo />
      </div>
      <nav className="flex-1 space-y-1 p-3">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`group relative flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-all duration-300 ${
                active
                  ? "bg-gradient-to-r from-brand-800 to-brand-700 text-white shadow-[0_8px_24px_-10px_rgba(6,78,59,0.5)]"
                  : "text-gray-500 hover:bg-white/70 hover:text-brand-800"
              }`}
            >
              {active && (
                <span className="absolute left-0 top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-gold-400" />
              )}
              <Icon
                className={`h-[18px] w-[18px] transition-transform duration-300 ${
                  active ? "text-gold-300" : "group-hover:scale-110"
                }`}
              />
              {label}
            </Link>
          );
        })}
      </nav>

      {/* Bottom decorative accent */}
      <div className="border-t border-white/50 p-4">
        <div className="glass-gold relative overflow-hidden rounded-2xl p-3 text-center">
          <span className="star-overlay -right-4 -top-4 h-20 w-20" />
          <p className="relative text-xs font-semibold text-brand-800">Noon Academy</p>
          <p className="relative text-[10px] text-gold-600">Virtual Moral School</p>
        </div>
      </div>
    </aside>
  );
}
