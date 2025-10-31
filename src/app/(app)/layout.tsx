import Link from "next/link";
import {
  Home,
  Users,
  Calendar,
  Settings,
  Shield,
  BookOpen,
  GanttChartSquare,
  GraduationCap,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { Logo } from "@/components/logo";
import { DashboardNav } from "@/components/dashboard-nav";
import { users } from "@/lib/data";

// For demonstration, we'll use a hardcoded admin user.
// In a real app, you'd get this from your auth provider.
const loggedInUser = users.find(user => user.role === 'admin')!;

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const navItems = [
    { label: "Dashboard", href: "/dashboard", icon: <Home /> },
    { label: "Schedule", href: "/schedule", icon: <Calendar /> },
    { label: "Become a Tutor", href: "/tutor-application", icon: <GraduationCap /> },
    { label: "Admin", href: "/admin", icon: <Shield />, role: "admin" },
    { label: "AI Matching", href: "/admin/tutor-requests", icon: <GanttChartSquare />, role: "admin"},
  ];

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <Logo />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <DashboardNav items={navItems} userRole={loggedInUser.role} />
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <SidebarTrigger className="sm:hidden" />
          <div className="flex-1" />
          <UserNav user={loggedInUser} />
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}
