"use client";

import { usePathname } from "next/navigation";
import { Bell, Moon, Sun, ChevronDown, LogOut, User, BookOpen } from "lucide-react";
import { useTheme } from "next-themes";
import { useStudentAuthStore } from "@/store/student-store";
import { useState } from "react";
import Link from "next/link";

const routeLabels: Record<string, string> = {
  "/student/dashboard": "Dashboard",
  "/student/courses": "My Courses",
  "/student/profile": "Profile",
};

export function StudentTopbar() {
  const pathname = usePathname();
  const { theme, setTheme } = useTheme();
  const { user } = useStudentAuthStore();
  const [userOpen, setUserOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);

  const currentLabel =
    Object.entries(routeLabels).find(([key]) => pathname.startsWith(key))?.[1] ??
    "Student Portal";

  // Determine if we're on a course detail page
  const isCourseDetail =
    pathname.startsWith("/student/courses/") &&
    pathname !== "/student/courses";

  return (
    <header className="flex items-center justify-between h-16 px-6 border-b border-border bg-card shrink-0">
      {/* ── Breadcrumb ───────────────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        <span className="text-sm text-muted-foreground">Student</span>
        <span className="text-muted-foreground">/</span>
        {isCourseDetail ? (
          <>
            <Link
              href="/student/courses"
              className="text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              My Courses
            </Link>
            <span className="text-muted-foreground">/</span>
            <span className="text-sm font-semibold text-foreground">Enroll</span>
          </>
        ) : (
          <span className="text-sm font-semibold text-foreground">{currentLabel}</span>
        )}
      </div>

      {/* ── Actions ──────────────────────────────────────────────────── */}
      <div className="flex items-center gap-2">
        {/* Theme */}
        <button
          onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
          className="w-9 h-9 flex items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted transition-colors"
        >
          {theme === "dark" ? (
            <Sun className="w-4 h-4" />
          ) : (
            <Moon className="w-4 h-4" />
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setNotifOpen(!notifOpen)}
            className="relative w-9 h-9 flex items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted transition-colors"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute -top-1 -right-1 w-4 h-4 text-[10px] font-bold rounded-full flex items-center justify-center text-white bg-primary">
              2
            </span>
          </button>

          {notifOpen && (
            <div className="absolute right-0 top-11 w-72 rounded-xl border border-border shadow-xl z-50 bg-popover">
              <div className="p-4 border-b border-border">
                <p className="text-sm font-semibold text-foreground">Notifications</p>
              </div>
              <div className="max-h-64 overflow-y-auto">
                {[
                  { text: "Exam scheduled: Supply Chain — Apr 28", time: "1h ago", unread: true },
                  { text: "Certificate ready for download", time: "2 days ago", unread: true },
                  { text: "New course available: Inventory Mgmt", time: "1 week ago", unread: false },
                ].map((n, i) => (
                  <div
                    key={i}
                    className="flex items-start gap-3 px-4 py-3 border-b border-border hover:bg-muted cursor-pointer"
                  >
                    {n.unread ? (
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 bg-primary" />
                    ) : (
                      <div className="mt-1.5 w-1.5 h-1.5 flex-shrink-0" />
                    )}
                    <div>
                      <p className="text-xs text-foreground">{n.text}</p>
                      <p className="text-[10px] mt-0.5 text-muted-foreground">{n.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User menu */}
        <div className="relative">
          <button
            onClick={() => setUserOpen(!userOpen)}
            className="flex items-center gap-2 pl-2 pr-3 py-1.5 rounded-md border border-border hover:bg-muted transition-colors"
          >
            <div className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold text-white bg-primary">
              {user?.initials ?? "RV"}
            </div>
            <span className="text-sm font-medium text-foreground">
              {user?.name?.split(" ")[0] ?? "Student"}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-muted-foreground" />
          </button>

          {userOpen && (
            <div className="absolute right-0 top-11 w-52 rounded-xl border border-border shadow-xl z-50 py-1 bg-popover">
              <div className="px-4 py-3 border-b border-border">
                <p className="text-sm font-medium text-foreground">{user?.name}</p>
                <p className="text-xs text-muted-foreground">{user?.email}</p>
              </div>
              <Link
                href="/student/profile"
                className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors text-foreground"
                onClick={() => setUserOpen(false)}
              >
                <User className="w-4 h-4 text-muted-foreground" />
                My Profile
              </Link>
              <Link
                href="/student/courses"
                className="flex items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors text-foreground"
                onClick={() => setUserOpen(false)}
              >
                <BookOpen className="w-4 h-4 text-muted-foreground" />
                My Courses
              </Link>
              <div className="border-t border-border mt-1 pt-1">
                <Link
                  href="/login"
                  className="flex w-full items-center gap-3 px-4 py-2 text-sm hover:bg-muted transition-colors text-destructive"
                >
                  <LogOut className="w-4 h-4" />
                  Sign Out
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
