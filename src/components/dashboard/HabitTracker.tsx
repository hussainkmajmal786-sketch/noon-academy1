"use client";

import { useEffect, useState } from "react";
import { Check, Flame, Loader2, Star } from "lucide-react";

interface Habit {
  id: string;
  label: string;
  icon?: string | null;
  xpReward: number;
  done: boolean;
}

export function HabitTracker({ initialStreak }: { initialStreak: number }) {
  const [habits, setHabits] = useState<Habit[]>([]);
  const [loading, setLoading] = useState(true);
  const [streak, setStreak] = useState(initialStreak);
  const [busy, setBusy] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/habits")
      .then((r) => r.json())
      .then((d) => setHabits(d.habits ?? []))
      .finally(() => setLoading(false));
  }, []);

  async function toggle(h: Habit) {
    if (busy) return;
    setBusy(h.id);
    const nextDone = !h.done;
    setHabits((prev) =>
      prev.map((x) => (x.id === h.id ? { ...x, done: nextDone } : x))
    );
    const res = await fetch("/api/habits", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ habitId: h.id, done: nextDone }),
    });
    if (res.ok && nextDone) setStreak((s) => Math.max(s, s + 0)); // refreshed below
    const data = await res.json().catch(() => ({}));
    if (data?.reward) {
      // optional: could surface XP toast here
    }
    setBusy(null);
  }

  const completed = habits.filter((h) => h.done).length;
  const progress = habits.length ? (completed / habits.length) * 100 : 0;
  const allDone = habits.length > 0 && completed === habits.length;

  return (
    <div className="relative h-full overflow-hidden">
      {/* Celebration glow when all done */}
      {allDone && (
        <div className="absolute inset-0 bg-gradient-to-br from-brand-50/40 to-gold-50/20 pointer-events-none" />
      )}

      <div className="relative flex items-center justify-between">
        <div>
          <h3 className="font-display text-lg font-bold text-brand-900">
            Daily Habit Tracker
          </h3>
          <p className="text-xs text-gray-400">Your Moral Diary for today</p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-gold-400/15 to-gold-500/10 border border-gold-400/20 px-3 py-1.5 text-sm font-bold text-gold-600">
          <Flame className="h-4 w-4" /> {streak} day streak
        </span>
      </div>

      {loading ? (
        <div className="mt-6 flex justify-center py-8">
          <Loader2 className="h-5 w-5 animate-spin text-brand-500" />
        </div>
      ) : (
        <div className="relative">
          {/* Progress bar */}
          <div className="mt-5 h-2.5 overflow-hidden rounded-full bg-brand-50">
            <div
              className={`h-full rounded-full transition-all duration-700 ease-out ${
                allDone
                  ? "bg-gradient-to-r from-brand-400 via-brand-500 to-gold-400"
                  : "bg-gradient-to-r from-brand-400 to-brand-600"
              }`}
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="mt-2 flex items-center justify-between">
            <p className="text-xs text-gray-400">
              {completed}/{habits.length} completed today
            </p>
            {allDone && (
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-gold-600">
                <Star className="h-3 w-3" /> All done!
              </span>
            )}
          </div>

          <ul className="mt-4 space-y-2">
            {habits.map((h) => (
              <li key={h.id}>
                <button
                  onClick={() => toggle(h)}
                  disabled={busy === h.id}
                  className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm transition-all duration-300 ${
                    h.done
                      ? "border-brand-200/60 bg-gradient-to-r from-brand-50/80 to-emerald-50/50"
                      : "border-brand-100/60 hover:bg-brand-50/30 hover:border-brand-200/40"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <span
                      className={`grid h-6 w-6 place-items-center rounded-full border-2 transition-all duration-300 ${
                        h.done
                          ? "border-brand-500 bg-gradient-to-br from-brand-500 to-brand-600 text-white shadow-sm shadow-brand-400/30 scale-110"
                          : "border-brand-200"
                      }`}
                    >
                      {h.done && <Check className="h-3 w-3" />}
                    </span>
                    <span
                      className={`transition-colors ${
                        h.done ? "text-brand-800 font-medium" : "text-gray-600"
                      }`}
                    >
                      {h.label}
                    </span>
                  </span>
                  <span className={`rounded-md px-2 py-0.5 text-xs font-bold transition-colors ${
                    h.done
                      ? "bg-brand-100/60 text-brand-600"
                      : "text-brand-400"
                  }`}>
                    +{h.xpReward} XP
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
