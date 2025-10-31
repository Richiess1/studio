"use client";

import Link from "next/link";
import {
  Home,
  Calendar,
  Shield,
  GanttChartSquare,
  GraduationCap,
  LogOut,
} from "lucide-react";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarInset,
  SidebarFooter,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { UserNav } from "@/components/user-nav";
import { Logo } from "@/components/logo";
import { DashboardNav } from "@/components/dashboard-nav";
import { useUser, useDoc, useMemoFirebase } from "@/firebase";
import { doc, getFirestore } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";
import { getAuth } from "firebase/auth";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const { user, isUserLoading } = useUser();

  const userDocRef = useMemoFirebase(() => {
    if (!user) return null;
    return doc(getFirestore(), "users", user.uid);
  }, [user]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const navItems = [
    { label: "Panel", href: "/dashboard", icon: <Home /> },
    { label: "Horario", href: "/schedule", icon: <Calendar /> },
    {
      label: "Conviértete en Tutor",
      href: "/tutor-application",
      icon: <GraduationCap />,
    },
    { label: "Admin", href: "/admin", icon: <Shield />, role: "admin" },
    {
      label: "Asignación IA",
      href: "/admin/tutor-requests",
      icon: <GanttChartSquare />,
      role: "admin",
    },
  ];

  const handleLogout = () => {
    getAuth().signOut();
  };

  const isLoading = isUserLoading || isProfileLoading;

  if (isLoading) {
    return (
      <div className="flex min-h-screen w-full">
        <div className="hidden w-64 flex-col border-r bg-gray-100 p-4 dark:bg-gray-800 md:flex">
          <div className="mb-8 flex items-center gap-2">
            <Skeleton className="h-8 w-8" />
            <Skeleton className="h-6 w-32" />
          </div>
          <div className="space-y-4">
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
            <Skeleton className="h-8 w-full" />
          </div>
        </div>
        <div className="flex-1">
          <header className="flex h-14 items-center justify-between border-b px-4 md:px-6">
            <Skeleton className="h-8 w-8 md:hidden" />
            <div className="flex-1" />
            <Skeleton className="h-9 w-9 rounded-full" />
          </header>
          <main className="p-4 md:p-6">
            <Skeleton className="h-96 w-full" />
          </main>
        </div>
      </div>
    );
  }

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <div className="flex items-center gap-2 p-2">
            <Logo />
          </div>
        </SidebarHeader>
        <SidebarContent>
          <DashboardNav items={navItems} userRole={userProfile?.role} />
        </SidebarContent>
        <SidebarFooter>
          <Button variant="ghost" onClick={handleLogout} className="m-2">
            <LogOut className="mr-2" /> Cerrar Sesión
          </Button>
        </SidebarFooter>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
          <SidebarTrigger className="sm:hidden" />
          <div className="flex-1" />
          {user && (
            <UserNav
              user={{
                id: user.uid,
                email: user.email!,
                name: user.displayName || "Usuario",
                role: userProfile?.role || "student",
                avatar: "student-1",
                year: 1,
              }}
            />
          )}
        </header>
        <main className="flex flex-1 flex-col gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
          {children}
        </main>
      </SidebarInset>
    </SidebarProvider>
  );
}