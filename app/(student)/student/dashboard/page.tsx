"use client";

import Link from "next/link";
import { Award, BookOpen, ClipboardList, TrendingUp, ArrowRight, CheckCircle2, Clock, Loader2 } from "lucide-react";
import { studentProfile, applications, recentActivity, courses } from "@/lib/mock-data";

const statusConfig = {
  completed: { label: "Completed", color: "#10b981", bg: "#ecfdf5", icon: CheckCircle2 },
  in_progress: { label: "In Progress", color: "#f97316", bg: "#fff7ed", icon: Loader2 },
  enrolled: { label: "Enrolled", color: "#3b82f6", bg: "#eff6ff", icon: Clock },
};

export default function StudentDashboard() {
  const completedCount = applications.filter((a) => a.status === "completed").length;
  const inProgressCount = applications.filter((a) => a.status === "in_progress").length;
  const totalAttempts = applications.reduce((sum, a) => sum + a.attempts, 0);
  const certCount = applications.filter((a) => a.certificateId).length;

  const kpis = [
    {
      label: "Courses Enrolled",
      value: String(applications.length),
      sub: "Total enrollments",
      icon: BookOpen,
      color: "#3b82f6",
      bg: "#eff6ff",
    },
    {
      label: "Completed",
      value: String(completedCount),
      sub: `${inProgressCount} in progress`,
      icon: CheckCircle2,
      color: "#10b981",
      bg: "#ecfdf5",
    },
    {
      label: "Exam Attempts",
      value: String(totalAttempts),
      sub: "Across all courses",
      icon: ClipboardList,
      color: "#f97316",
      bg: "#fff7ed",
    },
    {
      label: "Certificates",
      value: String(certCount),
      sub: "Earned so far",
      icon: Award,
      color: "#8b5cf6",
      bg: "#f5f3ff",
    },
  ];

  // Courses not yet enrolled
  const enrolledIds = applications.map((a) => a.courseId);
  const availableCourses = courses.filter((c) => !enrolledIds.includes(c.id)).slice(0, 2);

  return (
    <div className="space-y-6 max-w-[1200px]">
      {/* ── Welcome card ──────────────────────────────────────────────── */}
      <div
        className="relative rounded-xl overflow-hidden p-6"
        style={{
          background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)",
        }}
      >
        {/* decorative circles */}
        <div className="absolute top-0 right-0 w-64 h-64 rounded-full opacity-10 -translate-y-1/2 translate-x-1/2 bg-white" />
        <div className="absolute bottom-0 right-24 w-32 h-32 rounded-full opacity-10 translate-y-1/2 bg-white" />

        <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-white/80 text-sm font-medium mb-1">Welcome back,</p>
            <h1 className="text-2xl font-bold text-white leading-tight">
              {studentProfile.name} 👋
            </h1>
            <p className="text-white/70 text-sm mt-1">
              Student ID: {studentProfile.id} · Joined {new Date(studentProfile.joinedAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="text-center px-4 py-2.5 rounded-xl bg-white/20">
              <p className="text-white text-xl font-bold">{completedCount}/{applications.length}</p>
              <p className="text-white/70 text-xs">Courses done</p>
            </div>
            <Link
              href="/student/courses"
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white text-[#f97316] text-sm font-semibold hover:bg-white/90 transition-colors"
            >
              My Courses <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </div>

      {/* ── KPI row ───────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div
              key={kpi.label}
              className="rounded-xl border p-5 transition-all hover:shadow-md"
              style={{ background: "var(--card)", borderColor: "var(--border)" }}
            >
              <div className="flex items-start justify-between mb-3">
                <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
                  {kpi.label}
                </p>
                <div
                  className="w-9 h-9 rounded-lg flex items-center justify-center"
                  style={{ background: kpi.bg }}
                >
                  <Icon className="w-4 h-4" style={{ color: kpi.color }} />
                </div>
              </div>
              <p className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
                {kpi.value}
              </p>
              <p className="text-xs mt-1" style={{ color: "var(--muted-foreground)" }}>
                {kpi.sub}
              </p>
            </div>
          );
        })}
      </div>

      {/* ── Enrolled courses + Activity ───────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Enrolled list — 2/3 width */}
        <div
          className="lg:col-span-2 rounded-xl border"
          style={{ background: "var(--card)", borderColor: "var(--border)" }}
        >
          <div
            className="flex items-center justify-between px-5 py-4 border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                My Courses
              </h3>
              <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                Current enrollments &amp; progress
              </p>
            </div>
            <Link
              href="/student/courses"
              className="text-xs font-medium"
              style={{ color: "var(--primary)" }}
            >
              View all →
            </Link>
          </div>

          <div className="divide-y" style={{ borderColor: "var(--border)" }}>
            {applications.map((app) => {
              const conf = statusConfig[app.status];
              const StatusIcon = conf.icon;
              return (
                <div key={app.id} className="flex items-center gap-4 px-5 py-4">
                  <span className="text-2xl flex-shrink-0">{app.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold truncate" style={{ color: "var(--foreground)" }}>
                      {app.courseTitle}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                      {app.category} · Enrolled {new Date(app.enrolledAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    </p>
                  </div>

                  {/* Attempt pips */}
                  <div className="flex items-center gap-0.5 flex-shrink-0">
                    {Array.from({ length: app.maxAttempts }).map((_, i) => (
                      <div
                        key={i}
                        className="w-2 h-2 rounded-full"
                        style={{
                          background: i < app.attempts
                            ? (app.status === "completed" ? "#10b981" : "#f97316")
                            : "var(--border)",
                        }}
                      />
                    ))}
                    <span className="ml-1.5 text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                      {app.attempts}/{app.maxAttempts}
                    </span>
                  </div>

                  <span
                    className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-medium flex-shrink-0"
                    style={{ color: conf.color, background: conf.bg }}
                  >
                    <StatusIcon className="w-3 h-3" />
                    {conf.label}
                  </span>

                  {app.score !== null && (
                    <div className="flex-shrink-0 text-right">
                      <p className="text-sm font-bold" style={{ color: app.score >= app.passingScore ? "#10b981" : "#ef4444" }}>
                        {app.score}%
                      </p>
                      <p className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>Score</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Right column */}
        <div className="flex flex-col gap-4">
          {/* Next exam */}
          <div
            className="rounded-xl border p-5"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            <h3 className="text-sm font-semibold mb-3" style={{ color: "var(--foreground)" }}>
              Upcoming Exam
            </h3>
            {applications.filter((a) => a.nextExamDate).slice(0, 1).map((a) => (
              <div key={a.id} className="flex items-start gap-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 text-lg"
                  style={{ background: "var(--accent)" }}
                >
                  {a.icon}
                </div>
                <div>
                  <p className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                    {a.courseTitle}
                  </p>
                  <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                    Scheduled:{" "}
                    <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                      {a.nextExamDate
                        ? new Date(a.nextExamDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })
                        : "TBD"}
                    </span>
                  </p>
                  <Link
                    href={`/student/courses/${a.courseId}`}
                    className="mt-2 inline-block text-xs font-semibold"
                    style={{ color: "var(--primary)" }}
                  >
                    Prepare →
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {/* Activity feed */}
          <div
            className="rounded-xl border flex-1"
            style={{ background: "var(--card)", borderColor: "var(--border)" }}
          >
            <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
              <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                Recent Activity
              </h3>
            </div>
            <div className="p-4 space-y-3">
              {recentActivity.map((item) => {
                const variantColors = {
                  success: { dot: "#10b981", text: "#10b981" },
                  pass: { dot: "#10b981", text: "#10b981" },
                  info: { dot: "#3b82f6", text: "#3b82f6" },
                };
                const c = variantColors[item.variant];
                return (
                  <div key={item.id} className="flex items-start gap-3">
                    <div
                      className="mt-1.5 w-2 h-2 rounded-full flex-shrink-0"
                      style={{ background: c.dot }}
                    />
                    <div>
                      <p className="text-xs leading-snug" style={{ color: "var(--foreground)" }}>
                        {item.message}
                      </p>
                      <p className="text-[10px] mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                        {item.time}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* ── Available courses CTA ─────────────────────────────────────── */}
      {availableCourses.length > 0 && (
        <div
          className="rounded-xl border"
          style={{ background: "var(--card)", borderColor: "var(--border)" }}
        >
          <div
            className="flex items-center justify-between px-5 py-4 border-b"
            style={{ borderColor: "var(--border)" }}
          >
            <div>
              <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                Explore More Courses
              </h3>
              <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                Free certifications you haven&apos;t enrolled in yet
              </p>
            </div>
            <Link
              href="/courses"
              className="text-xs font-medium"
              style={{ color: "var(--primary)" }}
            >
              Browse all →
            </Link>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0 divide-y sm:divide-y-0 sm:divide-x" style={{ borderColor: "var(--border)" }}>
            {availableCourses.map((course) => (
              <div key={course.id} className="flex items-start gap-4 p-5">
                <span className="text-2xl flex-shrink-0">{course.icon}</span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                    {course.title}
                  </p>
                  <p className="text-xs mt-0.5 leading-snug" style={{ color: "var(--muted-foreground)" }}>
                    {course.shortDescription}
                  </p>
                  <Link
                    href={`/student/courses/${course.id}`}
                    className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold"
                    style={{ color: "var(--primary)" }}
                  >
                    Enroll Now <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
