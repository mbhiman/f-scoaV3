import { Metadata } from "next";
import Navbar from "@/components/public/navbar";
import { CourseCard } from "@/components/student/course-card";
import { courses } from "@/lib/mock-data";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Courses — Flipkart SCOA",
};

export default function PublicCoursesPage() {
  return (
    <main className="min-h-screen bg-[var(--bg)]">
      <Navbar />

      {/* ── Header ──────────────────────────────────────────────────── */}
      <section className="relative pt-28 pb-14 px-4 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(40,116,240,0.06)_0%,transparent_60%)]" />
        <div className="relative max-w-5xl mx-auto text-center">
          <div className="inline-block mb-4 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[rgba(40,116,240,0.1)] text-[#2874F0]">
            Free Certification
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-display text-[var(--text)] mb-3">
            Choose Your Training Path
          </h1>
          <p className="text-[var(--text-muted)] max-w-xl mx-auto">
            All courses include 6 days of classroom training, 45 days of paid
            on-the-job experience, and a free Flipkart-backed certificate.
          </p>

          {/* Programme highlights */}
          <div className="mt-8 flex flex-wrap items-center justify-center gap-6 text-sm">
            {[
              { icon: "📅", text: "6-day classroom" },
              { icon: "🏭", text: "45-day paid OJT" },
              { icon: "🎓", text: "Free certificate" },
              { icon: "💰", text: "₹0 enrollment fee" },
            ].map((item) => (
              <div
                key={item.text}
                className="flex items-center gap-1.5 text-[var(--text-muted)]"
              >
                <span>{item.icon}</span>
                <span className="font-medium text-[var(--text)]">{item.text}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Course grid ─────────────────────────────────────────────── */}
      <section className="px-4 pb-20">
        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-5">
            {courses.map((course) => (
              <CourseCard
                key={course.id}
                {...course}
                variant="public"
              />
            ))}
          </div>

          {/* CTA strip */}
          <div className="mt-12 rounded-2xl bg-[var(--bg-card)] border border-[var(--pub-border)] p-8 text-center">
            <h3 className="text-lg font-bold font-display text-[var(--text)] mb-2">
              Not sure which course to pick?
            </h3>
            <p className="text-sm text-[var(--text-muted)] mb-5">
              You can enroll in multiple courses. Create a free account and
              start whenever you&apos;re ready.
            </p>
            <Link
              href="/login"
              className="btn btn-primary px-8 py-3 text-sm rounded-xl inline-block"
            >
              Create Free Account
            </Link>
          </div>
        </div>
      </section>

      {/* ── Footer ──────────────────────────────────────────────────── */}
      <footer className="px-4 py-6 border-t border-[var(--pub-border)] text-center text-xs text-[var(--text-muted)]">
        <p>
          A <span className="font-semibold text-[#2874F0]">Flipkart</span>{" "}
          Initiative · Supported by Skill India
        </p>
      </footer>
    </main>
  );
}
