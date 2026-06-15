import { redirect } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  Video,
  ClipboardCheck,
  Megaphone,
  Users,
  CalendarPlus,
} from "lucide-react";
import { getSession } from "@/lib/auth";
import { db } from "@/lib/db";
import { DashboardShell } from "@/components/dashboard/DashboardShell";
import { StatCard } from "@/components/dashboard/StatCard";

const nav = [
  { href: "/dashboard/teacher", label: "Dashboard", icon: LayoutDashboard },
  { href: "/dashboard/teacher/courses", label: "My Courses", icon: BookOpen },
  { href: "/dashboard/teacher/live", label: "Live Classes", icon: Video },
  { href: "/dashboard/teacher/grading", label: "Grading", icon: ClipboardCheck },
  { href: "/dashboard/teacher/students", label: "Students", icon: Users },
  { href: "/dashboard/teacher/announcements", label: "Announcements", icon: Megaphone },
];

export default async function TeacherDashboard() {
  const session = await getSession();
  if (!session) redirect("/login");

  const courses = await db.course
    .findMany({
      where: { instructorId: session.sub },
      include: { _count: { select: { enrollments: true } } },
    })
    .catch(() => []);

  const totalStudents = courses.reduce((s, c) => s + c._count.enrollments, 0);

  const pendingSubmissions = await db.submission
    .count({
      where: {
        gradedAt: null,
        assignment: {
          lesson: { module: { course: { instructorId: session.sub } } },
        },
      },
    })
    .catch(() => 0);

  return (
    <DashboardShell name={session.name} role={session.role} nav={nav}>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={BookOpen} label="Courses" value={courses.length} index={0} />
        <StatCard icon={Users} label="Students" value={totalStudents} index={1} />
        <StatCard
          icon={ClipboardCheck}
          label="To grade"
          value={pendingSubmissions}
          hint="Pending submissions"
          index={2}
        />
        <StatCard icon={Video} label="Live classes" value="—" hint="This week" index={3} />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        <div className="card-solid lg:col-span-2">
          <div className="flex items-center justify-between">
            <h3 className="font-display text-lg font-bold text-brand-900">My Courses</h3>
            <button className="btn-primary text-xs">
              <BookOpen className="h-4 w-4" /> New course
            </button>
          </div>
          {courses.length === 0 ? (
            <p className="mt-4 text-sm text-gray-400">
              You haven&apos;t created any courses yet.
            </p>
          ) : (
            <ul className="mt-4 divide-y divide-brand-50/80">
              {courses.map((c) => (
                <li key={c.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-brand-900">{c.title}</p>
                    <p className="text-xs text-gray-400">
                      {c.published ? (
                        <span className="text-emerald-500">Published</span>
                      ) : (
                        "Draft"
                      )}
                    </p>
                  </div>
                  <span className="badge-chip">{c._count.enrollments} enrolled</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="card-solid">
          <h3 className="font-display text-lg font-bold text-brand-900">Quick actions</h3>
          <div className="mt-4 space-y-2">
            <button className="btn-ghost w-full justify-start">
              <CalendarPlus className="h-4 w-4" /> Schedule live class
            </button>
            <button className="btn-ghost w-full justify-start">
              <ClipboardCheck className="h-4 w-4" /> Create quiz
            </button>
            <button className="btn-ghost w-full justify-start">
              <Megaphone className="h-4 w-4" /> Post announcement
            </button>
          </div>
        </div>
      </div>
    </DashboardShell>
  );
}
