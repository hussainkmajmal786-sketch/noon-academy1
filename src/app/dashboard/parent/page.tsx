import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  CalendarCheck,
  MessageSquare,
  BarChart3,
  Flame,
  BookOpen,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";

const nav = [
  { href: "/dashboard/parent", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/parent/children", label: "My Children", icon: Users },
  { href: "/dashboard/parent/attendance", label: "Attendance", icon: CalendarCheck },
  { href: "/dashboard/parent/reports", label: "Reports", icon: BarChart3 },
  { href: "/dashboard/parent/messages", label: "Messages", icon: MessageSquare },
];

export default async function ParentDashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  const parent = await db.parentProfile
    .findUnique({
      where: { userId: session.sub },
      include: {
        children: {
          include: {
            student: { include: { user: true } },
          },
        },
      },
    })
    .catch(() => null);

  const children = parent?.children ?? [];

  return (
    <DashboardShell name={session.name} role={session.role} nav={nav}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <StatCard icon={Users} label="Children linked" value={children.length} index={0} />
        <StatCard
          icon={Flame}
          label="Best streak"
          value={
            children.length
              ? Math.max(...children.map((c) => c.student.streakDays), 0)
              : 0
          }
          hint="days"
          index={1}
        />
        <StatCard
          icon={BookOpen}
          label="Total XP"
          value={children.reduce((s, c) => s + c.student.xp, 0)}
          index={2}
        />
      </div>

      <div className="card-solid mt-6">
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-brand-900">My Children</h3>
          <button className="btn-primary text-xs">
            <Users className="h-4 w-4" /> Link a child
          </button>
        </div>

        {children.length === 0 ? (
          <p className="mt-4 text-sm text-gray-400">
            No children linked yet. Use the &ldquo;Link a child&rdquo; button and a
            student&apos;s email to connect their account.
          </p>
        ) : (
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {children.map((c) => (
              <div
                key={c.id}
                className="group rounded-xl border border-brand-100/60 p-4 transition-all duration-300 hover:shadow-sm hover:border-brand-200/60"
              >
                <div className="flex items-center gap-3">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-gradient-to-br from-brand-100 to-brand-200/50 font-bold text-brand-600 transition-all duration-300 group-hover:from-brand-500 group-hover:to-brand-600 group-hover:text-white group-hover:shadow-glow">
                    {c.student.user.name.charAt(0)}
                  </span>
                  <div>
                    <p className="font-medium text-brand-900">{c.student.user.name}</p>
                    <p className="text-xs text-gray-400">
                      {c.student.gradeLevel ?? "Student"} · Level {c.student.level}
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex gap-4 text-xs text-gray-400">
                  <span className="inline-flex items-center gap-1">
                    <Flame className="h-3.5 w-3.5 text-gold-500" />
                    {c.student.streakDays}d streak
                  </span>
                  <span className="font-semibold text-brand-500">{c.student.xp} XP</span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </DashboardShell>
  );
}
