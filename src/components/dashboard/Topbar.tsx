"use client";

import { useRouter } from "next/navigation";
import { Bell, LogOut, Sparkles } from "lucide-react";

export function Topbar({ name, role }: { name: string; role: string }) {
  const router = useRouter();
  async function logout() {
    await fetch("/api/auth/logout", { method: "POST" });
    router.push("/login");
    router.refresh();
  }
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-white/50 bg-white/50 backdrop-blur-2xl px-4 sm:px-6 lg:px-8">
      <div>
        <p className="text-[11px] font-medium uppercase tracking-[0.12em] text-gray-400">
          Welcome back
        </p>
        <p className="font-display text-sm font-semibold text-brand-900">{name}</p>
      </div>
      <div className="flex items-center gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-gold-200/70 bg-gold-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-gold-600">
          <Sparkles className="h-3 w-3" />
          {role.toLowerCase()}
        </span>
        <button
          className="relative grid h-9 w-9 place-items-center rounded-xl text-gray-400 transition-all duration-300 hover:bg-brand-50 hover:text-brand-600"
          aria-label="Notifications"
        >
          <Bell className="h-[18px] w-[18px]" />
          {/* Notification dot */}
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-brand-500 ring-2 ring-white" />
        </button>
        <button
          onClick={logout}
          className="grid h-9 w-9 place-items-center rounded-xl text-gray-400 transition-all duration-300 hover:bg-red-50 hover:text-red-500"
        >
          <LogOut className="h-[18px] w-[18px]" />
        </button>
      </div>
    </header>
  );
}
