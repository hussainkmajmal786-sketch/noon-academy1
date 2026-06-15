import { Sidebar, type NavItem } from "@/components/dashboard/Sidebar";
import { Topbar } from "@/components/dashboard/Topbar";

export function DashboardShell({
  name,
  role,
  nav,
  children,
}: {
  name: string;
  role: string;
  nav: NavItem[];
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen aurora-bg">
      <Sidebar items={nav} />
      <div className="relative flex min-w-0 flex-1 flex-col">
        <Topbar name={name} role={role} />
        <main className="flex-1 p-4 sm:p-6 lg:p-8">{children}</main>
      </div>
    </div>
  );
}
