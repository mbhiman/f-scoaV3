"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  BookOpen,
  User,
  ChevronLeft,
  GraduationCap,
  LogOut,
} from "lucide-react";
import { useStudentUIStore, useStudentAuthStore } from "@/store/student-store";

const navItems = [
  { href: "/student/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/student/courses", label: "My Courses", icon: BookOpen },
  { href: "/student/profile", label: "Profile", icon: User },
];

export function StudentSidebar() {
  const pathname = usePathname();
  const { sidebarCollapsed, toggleSidebar } = useStudentUIStore();
  const { user } = useStudentAuthStore();

  return (
    <aside
      className={[
        "relative flex flex-col h-full border-r transition-all duration-300 ease-in-out bg-sidebar border-sidebar-border",
        sidebarCollapsed ? "w-[60px]" : "w-[220px]",
      ].join(" ")}
    >
      {/* ── Logo ─────────────────────────────────────────────────────── */}
      <div className="flex items-center gap-3 px-4 h-16 border-b border-sidebar-border shrink-0">
        <div className="flex-shrink-0 w-8 h-8 rounded-lg flex items-center justify-center bg-primary">
          <GraduationCap className="w-4 h-4 text-white" />
        </div>
        {!sidebarCollapsed && (
          <div className="overflow-hidden">
            <p className="text-sm font-bold leading-none truncate text-sidebar-foreground">
              SCOA Portal
            </p>
            <p className="text-xs mt-0.5 text-muted-foreground">
              Student Dashboard
            </p>
          </div>
        )}
      </div>

      {/* ── Navigation ───────────────────────────────────────────────── */}
      <nav className="flex-1 overflow-y-auto py-4 px-2">
        {!sidebarCollapsed && (
          <p className="px-2 mb-2 text-[10px] font-semibold uppercase tracking-widest text-muted-foreground">
            Navigation
          </p>
        )}
        <ul className="space-y-0.5">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive =
              pathname === item.href || pathname.startsWith(item.href + "/");

            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  title={sidebarCollapsed ? item.label : undefined}
                  className={[
                    "flex items-center gap-3 px-2 py-2 rounded-md text-sm font-medium transition-all duration-150",
                    sidebarCollapsed ? "justify-center" : "",
                    isActive
                      ? "bg-primary text-primary-foreground"
                      : "text-sidebar-foreground hover:bg-sidebar-accent",
                  ].join(" ")}
                >
                  <Icon className="w-4 h-4 flex-shrink-0" />
                  {!sidebarCollapsed && (
                    <span className="truncate">{item.label}</span>
                  )}
                </Link>
              </li>
            );
          })}
        </ul>

        {/* ── Quick enroll CTA ──────────────────────────────────────── */}
        {!sidebarCollapsed && (
          <div className="mt-6 mx-1 p-3 rounded-xl bg-accent border border-border">
            <p className="text-xs font-semibold text-accent-foreground mb-1">
              Explore Courses
            </p>
            <p className="text-[11px] text-muted-foreground leading-snug mb-2">
              Free certification programs available now
            </p>
            <Link
              href="/courses"
              className="block text-center text-xs font-semibold py-1.5 rounded-md bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
            >
              Browse →
            </Link>
          </div>
        )}
      </nav>

      {/* ── User + collapse ──────────────────────────────────────────── */}
      <div className="border-t border-sidebar-border">
        {/* User info */}
        {!sidebarCollapsed && user && (
          <div className="flex items-center gap-2.5 px-3 py-3 border-b border-sidebar-border">
            <div className="w-7 h-7 rounded-full bg-primary flex items-center justify-center text-[10px] font-bold text-white flex-shrink-0">
              {user.initials}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold truncate text-sidebar-foreground">
                {user.name}
              </p>
              <p className="text-[10px] truncate text-muted-foreground">
                {user.email}
              </p>
            </div>
            <Link
              href="/login"
              title="Sign out"
              className="text-muted-foreground hover:text-destructive transition-colors"
            >
              <LogOut className="w-3.5 h-3.5" />
            </Link>
          </div>
        )}

        {/* Collapse toggle */}
        <div className="p-3">
          <button
            onClick={toggleSidebar}
            className={[
              "w-full flex items-center gap-2 px-2 py-2 rounded-md text-sm transition-colors text-muted-foreground hover:bg-sidebar-accent",
              sidebarCollapsed ? "justify-center" : "",
            ].join(" ")}
          >
            <ChevronLeft
              className={[
                "w-4 h-4 transition-transform duration-300",
                sidebarCollapsed ? "rotate-180" : "",
              ].join(" ")}
            />
            {!sidebarCollapsed && <span>Collapse</span>}
          </button>
        </div>
      </div>
    </aside>
  );
}
