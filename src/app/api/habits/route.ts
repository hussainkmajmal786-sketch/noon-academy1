import { NextRequest, NextResponse } from "next/server";
import { db } from "@/lib/db";
import { getSession } from "@/lib/auth";
import { habitToggleSchema } from "@/lib/validators";
import { awardXp, touchStreak } from "@/lib/gamification";

function dayOnly(iso?: string) {
  const d = iso ? new Date(iso) : new Date();
  d.setHours(0, 0, 0, 0);
  return d;
}

// GET: today's habits with completion state for the logged-in student
export async function GET() {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const today = dayOnly();
  const [habits, logs] = await Promise.all([
    db.habit.findMany({ where: { active: true }, orderBy: { label: "asc" } }),
    db.habitLog.findMany({ where: { userId: session.sub, day: today } }),
  ]);

  const doneSet = new Set(logs.filter((l) => l.done).map((l) => l.habitId));
  return NextResponse.json({
    habits: habits.map((h) => ({ ...h, done: doneSet.has(h.id) })),
  });
}

// POST: toggle a habit for a day
export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = habitToggleSchema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid input" }, { status: 400 });
  }
  const { habitId, day, done } = parsed.data;
  const d = dayOnly(day);

  const habit = await db.habit.findUnique({ where: { id: habitId } });
  if (!habit) return NextResponse.json({ error: "Habit not found" }, { status: 404 });

  await db.habitLog.upsert({
    where: { habitId_userId_day: { habitId, userId: session.sub, day: d } },
    update: { done },
    create: { habitId, userId: session.sub, day: d, done },
  });

  let reward = null;
  if (done) {
    await touchStreak(session.sub);
    reward = await awardXp(session.sub, habit.xpReward);
  }

  return NextResponse.json({ ok: true, reward });
}
