"use client";

import { useEffect, useState } from "react";
import { Moon, Sunrise, Sun, Sunset, CloudSun, Clock } from "lucide-react";

// Representative daily schedule (24h "HH:MM"). In production these would be
// computed from the user's geolocation via an astronomical prayer-time library.
const SCHEDULE = [
  { key: "Fajr", time: "05:10", icon: Sunrise },
  { key: "Dhuhr", time: "12:30", icon: Sun },
  { key: "Asr", time: "15:45", icon: CloudSun },
  { key: "Maghrib", time: "18:40", icon: Sunset },
  { key: "Isha", time: "20:00", icon: Moon },
];

function toMinutes(t: string) {
  const [h, m] = t.split(":").map(Number);
  return h * 60 + m;
}

export function PrayerTimes() {
  const [now, setNow] = useState<Date | null>(null);

  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 30_000);
    return () => clearInterval(id);
  }, []);

  // figure out the next prayer + countdown
  let nextIndex = 0;
  let countdown = "";
  if (now) {
    const cur = now.getHours() * 60 + now.getMinutes();
    const idx = SCHEDULE.findIndex((p) => toMinutes(p.time) > cur);
    nextIndex = idx === -1 ? 0 : idx; // wrap to Fajr next day
    const target = idx === -1 ? toMinutes(SCHEDULE[0].time) + 1440 : toMinutes(SCHEDULE[idx].time);
    const diff = target - cur;
    const h = Math.floor(diff / 60);
    const m = diff % 60;
    countdown = h > 0 ? `${h}h ${m}m` : `${m}m`;
  }

  return (
    <div className="flex h-full flex-col text-white">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white/60">
            Prayer Times
          </p>
          <p className="mt-1 font-display text-lg font-semibold">Today&apos;s Salah</p>
        </div>
        <span className="grid h-10 w-10 place-items-center rounded-2xl bg-white/10 text-gold-300">
          <Clock className="h-5 w-5" />
        </span>
      </div>

      {/* Next prayer highlight */}
      <div className="mt-4 rounded-2xl bg-white/10 p-3 ring-1 ring-white/15">
        <div className="flex items-center justify-between">
          <span className="text-xs text-white/60">Next prayer</span>
          <span className="text-xs font-semibold text-gold-300">
            {now ? `in ${countdown}` : "—"}
          </span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="font-display text-xl font-bold">{SCHEDULE[nextIndex].key}</span>
          <span className="font-display text-xl font-bold tabular-nums text-gold-200">
            {SCHEDULE[nextIndex].time}
          </span>
        </div>
      </div>

      {/* All prayers */}
      <ul className="mt-3 space-y-1">
        {SCHEDULE.map((p, i) => {
          const Icon = p.icon;
          const active = i === nextIndex;
          return (
            <li
              key={p.key}
              className={`flex items-center justify-between rounded-xl px-3 py-1.5 text-sm transition-colors ${
                active ? "bg-white/10 text-white" : "text-white/55"
              }`}
            >
              <span className="flex items-center gap-2">
                <Icon className="h-4 w-4" /> {p.key}
              </span>
              <span className="tabular-nums">{p.time}</span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}
