import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  BookOpen,
  CreditCard,
  Settings,
  ShieldCheck,
  TrendingUp,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";
import { EnrollmentChart } from "@/components/dashboard/EnrollmentChart";
import { formatCurrency } from "@/lib/utils";

const nav = [
  { href: "/dashboard/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/dashboard/admin/users", label: "Users", icon: Users },
  { href: "/dashboard/admin/courses", label: "Courses", icon: BookOpen },
  { href: "/dashboard/admin/payments", label: "Payments", icon: CreditCard },
  { href: "/dashboard/admin/moderation", label: "Moderation", icon: ShieldCheck },
  { href: "/dashboard/admin/settings", label: "Settings", icon: Settings },
];

const CATEGORY_LABELS: Record<string, string> = {
  ISLAMIC_STUDIES: "Islamic",
  MORAL_EDUCATION: "Moral",
  CHARACTER_BUILDING: "Character",
  QURAN_STUDIES: "Qur'an",
  HADITH_LEARNING: "Hadith",
  LIFE_SKILLS: "Life Skills",
  LEADERSHIP: "Leadership",
  COMMUNICATION: "Comm.",
  DIGITAL_CITIZENSHIP: "Digital",
  FAMILY_VALUES: "Family",
};

export default async function AdminDashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  const [
    studentCount,
    teacherCount,
    parentCount,
    courseCount,
    enrollmentCount,
    paidPayments,
    coursesByCategory,
  ] = await Promise.all([
    db.user.count({ where: { role: "STUDENT" } }).catch(() => 0),
    db.user.count({ where: { role: "TEACHER" } }).catch(() => 0),
    db.user.count({ where: { role: "PARENT" } }).catch(() => 0),
    db.course.count().catch(() => 0),
    db.enrollment.count().catch(() => 0),
    db.payment
      .aggregate({ where: { status: "PAID" }, _sum: { amountCents: true } })
      .catch(() => ({ _sum: { amountCents: 0 } })),
    db.course
      .groupBy({ by: ["category"], _count: { _all: true } })
      .catch(() => [] as { category: string; _count: { _all: number } }[]),
  ]);

  const revenue = paidPayments._sum.amountCents ?? 0;

  const chartData = (coursesByCategory as { category: string; _count: { _all: number } }[]).map(
    (c) => ({
      label: CATEGORY_LABELS[c.category] ?? c.category,
      value: c._count._all,
    })
  );

  return (
    <DashboardShell name={session.name} role={session.role} nav={nav}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Users} label="Students" value={studentCount} index={0} />
        <StatCard icon={GraduationCap} label="Teachers" value={teacherCount} index={1} />
        <StatCard icon={Users} label="Parents" value={parentCount} index={2} />
        <StatCard icon={BookOpen} label="Courses" value={courseCount} index={3} />
      </div>

      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={TrendingUp} label="Enrollments" value={enrollmentCount} index={0} />
        <StatCard
          icon={CreditCard}
          label="Revenue"
          value={formatCurrency(revenue)}
          hint="Paid total"
          index={1}
        />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {chartData.length > 0 ? (
          <EnrollmentChart data={chartData} />
        ) : (
          <div className="card-solid flex items-center justify-center text-sm text-gray-400">
            No course data yet — run the seed script.
          </div>
        )}

        <div className="card-solid">
          <h3 className="font-display text-lg font-bold text-brand-900">
            Platform health
          </h3>
          <p className="mt-1 text-xs text-gray-400">Key metrics at a glance</p>
          <ul className="mt-4 space-y-3 text-sm">
            <HealthRow label="Active students" value={studentCount} />
            <HealthRow label="Total enrollments" value={enrollmentCount} />
            <HealthRow
              label="Avg enrollments / course"
              value={courseCount ? (enrollmentCount / courseCount).toFixed(1) : "0"}
            />
            <HealthRow label="Published catalog" value={courseCount} />
          </ul>
        </div>
      </div>
    </DashboardShell>
  );
}

function HealthRow({ label, value }: { label: string; value: string | number }) {
  return (
    <li className="flex items-center justify-between border-b border-brand-50/80 pb-2.5">
      <span className="text-gray-400">{label}</span>
      <span className="font-semibold text-brand-900">{value}</span>
    </li>
  );
}
