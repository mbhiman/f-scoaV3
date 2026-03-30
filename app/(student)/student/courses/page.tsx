"use client";

import Link from "next/link";
import { ArrowRight, Award, BookOpen, Clock, CheckCircle2, Loader2, Plus } from "lucide-react";
import { applications, courses, studentProfile } from "@/lib/mock-data";

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string; Icon: React.ElementType }
> = {
  completed: { label: "Completed", color: "#10b981", bg: "#ecfdf5", Icon: CheckCircle2 },
  in_progress: { label: "In Progress", color: "#f97316", bg: "#fff7ed", Icon: Loader2 },
  enrolled: { label: "Enrolled", color: "#3b82f6", bg: "#eff6ff", Icon: Clock },
};

export default function StudentCoursesPage() {
  const enrolledIds = applications.map((a) => a.courseId);
  const availableCourses = courses.filter((c) => !enrolledIds.includes(c.id));

  return (
    <div className="space-y-6 max-w-[1100px]">
      {/* ── Header ────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
            My Courses
          </h1>
          <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
            Track your progress across {applications.length} enrolled courses
          </p>
        </div>
        <Link
          href="/courses"
          className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-sm font-semibold text-white hover:opacity-90 transition-opacity"
          style={{ background: "var(--primary)" }}
        >
          <Plus className="w-4 h-4" /> Browse Courses
        </Link>
      </div>

      {/* ── Enrolled courses ──────────────────────────────────────────── */}
      <div
        className="rounded-xl border overflow-hidden"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
          <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            Enrolled Courses
          </h2>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
            {applications.length} active enrollments for {studentProfile.name}
          </p>
        </div>

        <div className="divide-y" style={{ borderColor: "var(--border)" }}>
          {applications.map((app) => {
            const conf = statusConfig[app.status];
            const StatusIcon = conf.Icon;

            return (
              <div
                key={app.id}
                className="group flex items-center gap-5 px-5 py-4 hover:bg-[var(--muted)] transition-colors"
              >
                {/* Icon */}
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "var(--muted)" }}
                >
                  {app.icon}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <p className="text-sm font-semibold truncate" style={{ color: "var(--foreground)" }}>
                      {app.courseTitle}
                    </p>
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ color: conf.color, background: conf.bg }}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {conf.label}
                    </span>
                  </div>
                  <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                    {app.category} · Enrolled {new Date(app.enrolledAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                    {app.nextExamDate && (
                      <>
                        {" · "}
                        <span className="font-medium" style={{ color: "var(--foreground)" }}>
                          Next exam:{" "}
                          {new Date(app.nextExamDate).toLocaleDateString("en-IN", {
                            day: "numeric",
                            month: "short",
                          })}
                        </span>
                      </>
                    )}
                  </p>
                </div>

                {/* Attempts */}
                <div className="flex flex-col items-center flex-shrink-0">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: app.maxAttempts }).map((_, i) => (
                      <div
                        key={i}
                        className="w-2.5 h-2.5 rounded-full border"
                        style={{
                          background:
                            i < app.attempts
                              ? app.status === "completed"
                                ? "#10b981"
                                : "#f97316"
                              : "transparent",
                          borderColor:
                            i < app.attempts
                              ? app.status === "completed"
                                ? "#10b981"
                                : "#f97316"
                              : "var(--border)",
                        }}
                      />
                    ))}
                  </div>
                  <p className="text-[10px] mt-1" style={{ color: "var(--muted-foreground)" }}>
                    {app.attempts}/{app.maxAttempts} attempts
                  </p>
                </div>

                {/* Score / certificate */}
                <div className="flex-shrink-0 text-right w-20">
                  {app.score !== null ? (
                    <>
                      <p
                        className="text-lg font-bold"
                        style={{ color: app.score >= app.passingScore ? "#10b981" : "#ef4444" }}
                      >
                        {app.score}%
                      </p>
                      <p className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>
                        Pass: {app.passingScore}%
                      </p>
                    </>
                  ) : (
                    <>
                      <p className="text-sm font-medium" style={{ color: "var(--muted-foreground)" }}>
                        —
                      </p>
                      <p className="text-[10px]" style={{ color: "var(--muted-foreground)" }}>
                        Not taken
                      </p>
                    </>
                  )}
                </div>

                {/* CTA */}
                <div className="flex-shrink-0">
                  {app.certificateId ? (
                    <button
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border hover:bg-[var(--muted)] transition-colors"
                      style={{ borderColor: "var(--border)", color: "#10b981" }}
                    >
                      <Award className="w-3.5 h-3.5" />
                      Certificate
                    </button>
                  ) : (
                    <Link
                      href={`/student/courses/${app.courseId}`}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                      style={{ background: "var(--primary)" }}
                    >
                      Continue <ArrowRight className="w-3 h-3" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* ── Available to enroll ───────────────────────────────────────── */}
      {availableCourses.length > 0 && (
        <div
          className="rounded-xl border overflow-hidden"
          style={{ background: "var(--card)", borderColor: "var(--border)" }}
        >
          <div className="px-5 py-4 border-b" style={{ borderColor: "var(--border)" }}>
            <h2 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
              Available to Enroll
            </h2>
            <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
              Free certification courses you haven&apos;t enrolled in yet
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-0">
            {availableCourses.map((course, i) => (
              <div
                key={course.id}
                className={[
                  "flex items-start gap-4 p-5 hover:bg-[var(--muted)] transition-colors",
                  i % 2 === 0 && availableCourses.length > 1 ? "sm:border-r" : "",
                  i >= 2 ? "border-t" : "",
                ].join(" ")}
                style={{ borderColor: "var(--border)" }}
              >
                <div
                  className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
                  style={{ background: "var(--accent)" }}
                >
                  {course.icon}
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
                    {course.title}
                  </p>
                  <p className="text-xs mt-0.5 leading-snug" style={{ color: "var(--muted-foreground)" }}>
                    {course.shortDescription}
                  </p>
                  <div className="flex items-center gap-3 mt-2">
                    <span className="flex items-center gap-1 text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                      <BookOpen className="w-3 h-3" />
                      {course.level}
                    </span>
                    <span className="flex items-center gap-1 text-[11px]" style={{ color: "var(--muted-foreground)" }}>
                      <Clock className="w-3 h-3" />
                      {course.duration.split(" ")[0]} days
                    </span>
                  </div>
                  <Link
                    href={`/student/courses/${course.id}`}
                    className="mt-2.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                    style={{ background: "var(--primary)" }}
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
