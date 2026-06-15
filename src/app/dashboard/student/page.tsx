import { redirect } from "next/navigation";
import Link from "next/link";
import {
  LayoutDashboard,
  BookOpen,
  Video,
  ClipboardList,
  Flame,
  Trophy,
  Award,
  Users,
  ArrowRight,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { GlassCard } from "@/components/dashboard/GlassCard";
import { HabitTracker } from "@/components/dashboard/HabitTracker";
import { MoralMentor } from "@/components/dashboard/MoralMentor";
import { PrayerTimes } from "@/components/dashboard/PrayerTimes";
import { QuranProgress } from "@/components/dashboard/QuranProgress";
import { xpForLevel } from "@/lib/utils";

const nav = [
  { href: "/dashboard/student", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/student/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/student/live", label: "Live Classes", icon: Video },
  { href: "/dashboard/student/assignments", label: "Assignments", icon: ClipboardList },
  { href: "/dashboard/student/community", label: "Community", icon: Users },
  { href: "/dashboard/student/badges", label: "Badges", icon: Award },
];

export default async function StudentDashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  const profile = await db.studentProfile
    .findUnique({
      where: { userId: session.sub },
      include: { badges: { include: { badge: true } } },
    })
    .catch(() => null);

  const enrollments = await db.enrollment
    .findMany({
      where: { userId: session.sub },
      include: { course: true },
      take: 4,
    })
    .catch(() => []);

  const xp = profile?.xp ?? 0;
  const level = profile?.level ?? 1;
  const nextLevelXp = xpForLevel(level + 1);
  const progressToNext = Math.min(100, Math.round((xp / nextLevelXp) * 100));
  const firstName = session.name.split(" ")[0];

  return (
    <DashboardShell name={session.name} role={session.role} nav={nav}>
      {/* Welcome banner */}
      <div className="relative mb-6 overflow-hidden rounded-3xl bg-gradient-to-br from-brand-800 via-brand-700 to-brand-900 p-6 text-white sm:p-8">
        <div className="geo-pattern" />
        <span className="star-overlay -right-6 -top-6 h-40 w-40" />
        <div className="relative">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-300">
            Assalamu alaikum
          </p>
          <h1 className="mt-1 font-display text-2xl font-semibold sm:text-3xl">
            Welcome back, {firstName}
          </h1>
          <p className="mt-2 max-w-md font-serif text-lg text-white/70">
            May your day be filled with knowledge, barakah, and good habits.
          </p>
          <div className="mt-4 flex items-center gap-3">
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15">
              Level {level}
            </span>
            <span className="rounded-full bg-white/10 px-3 py-1 text-xs font-medium ring-1 ring-white/15">
              {profile?.streakDays ?? 0}-day streak
            </span>
          </div>
        </div>
      </div>

      {/* Bento grid */}
      <div className="bento">
        {/* XP / Level — gold prestige tile */}
        <GlassCard tone="gold" span="1x1" index={0} decorative>
          <div className="flex h-full flex-col justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-gold-400/20 text-gold-600">
              <Trophy className="h-5 w-5" />
            </span>
            <div className="mt-4">
              <div className="font-display text-3xl font-bold text-brand-900">{xp}</div>
              <div className="text-xs text-gray-500">XP · Level {level}</div>
              <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/60">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-brand-500 to-gold-400"
                  style={{ width: `${progressToNext}%` }}
                />
              </div>
            </div>
          </div>
        </GlassCard>

        {/* Streak */}
        <GlassCard span="1x1" index={1}>
          <div className="flex h-full flex-col justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-orange-50 text-orange-500">
              <Flame className="h-5 w-5" />
            </span>
            <div className="mt-4">
              <div className="font-display text-3xl font-bold text-brand-900">
                {profile?.streakDays ?? 0}
              </div>
              <div className="text-xs text-gray-500">Day streak</div>
            </div>
          </div>
        </GlassCard>

        {/* Prayer times — dark glass, tall */}
        <GlassCard tone="dark" span="1x1" index={2} className="bg-gradient-to-br from-navy-700 to-navy-900 row-span-2">
          <PrayerTimes />
        </GlassCard>

        {/* Badges */}
        <GlassCard span="1x1" index={3}>
          <div className="flex h-full flex-col justify-between">
            <span className="grid h-10 w-10 place-items-center rounded-2xl bg-brand-50 text-brand-600">
              <Award className="h-5 w-5" />
            </span>
            <div className="mt-4">
              <div className="font-display text-3xl font-bold text-brand-900">
                {profile?.badges.length ?? 0}
              </div>
              <div className="text-xs text-gray-500">Badges earned</div>
            </div>
          </div>
        </GlassCard>

        {/* Quran progress — wide */}
        <GlassCard span="2x1" index={4}>
          <QuranProgress surahsMemorized={profile?.badges.length ? 12 : 8} />
        </GlassCard>

        {/* Habit tracker — tall */}
        <GlassCard span="2x2" index={5}>
          <HabitTracker initialStreak={profile?.streakDays ?? 0} />
        </GlassCard>

        {/* Continue learning */}
        <GlassCard span="2x1" index={6}>
          <div className="flex items-center justify-between">
            <p className="font-display text-lg font-semibold text-brand-900">
              Continue learning
            </p>
            <Link
              href="/dashboard/student/courses"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
            >
              All courses <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          {enrollments.length === 0 ? (
            <p className="mt-4 text-sm text-gray-500">
              You&apos;re not enrolled in any courses yet.
            </p>
          ) : (
            <ul className="mt-4 space-y-3">
              {enrollments.map((e) => (
                <li key={e.id}>
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-brand-900">{e.course.title}</span>
                    <span className="text-xs text-gray-400">{e.progressPercent}%</span>
                  </div>
                  <div className="mt-1.5 h-1.5 overflow-hidden rounded-full bg-brand-50">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-brand-400 to-brand-600"
                      style={{ width: `${e.progressPercent}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </GlassCard>

        {/* Certificate tile — gold */}
        <GlassCard tone="gold" span="2x1" index={7} decorative>
          <div className="flex h-full items-center justify-between gap-4">
            <div>
              <p className="eyebrow">Recognition</p>
              <p className="mt-1 font-display text-lg font-semibold text-brand-900">
                Earn your certificate
              </p>
              <p className="mt-1 text-sm text-gray-500">
                Complete your current level to unlock a verified certificate.
              </p>
              <Link
                href="/dashboard/student/badges"
                className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-gold-600 hover:text-gold-700"
              >
                View achievements <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
            <span className="grid h-16 w-16 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-gold-300 to-gold-500 text-white shadow-lg">
              <Award className="h-8 w-8" />
            </span>
          </div>
        </GlassCard>

        {/* AI Tutor — full width */}
        <GlassCard span="full" index={8} decorative>
          <MoralMentor />
        </GlassCard>
      </div>
    </DashboardShell>
  );
}
