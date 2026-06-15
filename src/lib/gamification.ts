import { db } from "@/lib/db";
import { levelFromXp } from "@/lib/utils";

/**
 * Award XP to a student, recompute their level, and unlock any badges whose
 * threshold has been crossed. Returns the new xp/level.
 */
export async function awardXp(userId: string, amount: number) {
  const profile = await db.studentProfile.findUnique({ where: { userId } });
  if (!profile) return null;

  const xp = profile.xp + amount;
  const level = levelFromXp(xp);

  await db.studentProfile.update({
    where: { userId },
    data: { xp, level },
  });

  // unlock badges
  const eligible = await db.badge.findMany({
    where: { xpThreshold: { lte: xp } },
  });
  for (const badge of eligible) {
    await db.studentBadge
      .create({ data: { studentId: profile.id, badgeId: badge.id } })
      .catch(() => {}); // ignore unique-constraint (already earned)
  }

  return { xp, level };
}

/**
 * Update the daily streak for a student. If they were active yesterday the
 * streak increments; if they skipped a day it resets to 1.
 */
export async function touchStreak(userId: string) {
  const profile = await db.studentProfile.findUnique({ where: { userId } });
  if (!profile) return null;

  const today = startOfDay(new Date());
  const last = profile.lastActiveDay ? startOfDay(profile.lastActiveDay) : null;

  if (last && last.getTime() === today.getTime()) {
    return profile.streakDays; // already counted today
  }

  const yesterday = new Date(today);
  yesterday.setDate(yesterday.getDate() - 1);

  const streakDays =
    last && last.getTime() === yesterday.getTime() ? profile.streakDays + 1 : 1;

  await db.studentProfile.update({
    where: { userId },
    data: { streakDays, lastActiveDay: today },
  });
  return streakDays;
}

function startOfDay(d: Date) {
  const x = new Date(d);
  x.setHours(0, 0, 0, 0);
  return x;
}
