import Link from "next/link";
import Navbar from "@/components/public/navbar";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Flipkart SCOA — Supply Chain Operations Academy",
};

const stats = [
  { value: "10,000+", label: "Trained Students" },
  { value: "51", label: "Cities Covered" },
  { value: "Free", label: "Certification" },
  { value: "4", label: "Courses" },
];

const features = [
  {
    icon: "🏭",
    title: "6-Day Classroom Training",
    desc: "Intensive hands-on sessions at Flipkart facilities with expert trainers.",
  },
  {
    icon: "💼",
    title: "45-Day Paid OJT",
    desc: "Earn while you learn with real on-the-job training at Flipkart warehouses.",
  },
  {
    icon: "🎓",
    title: "Free Certification",
    desc: "Industry-recognised certificate from Flipkart upon successful completion.",
  },
  {
    icon: "🤝",
    title: "Placement Support",
    desc: "Priority consideration for Flipkart full-time roles post certification.",
  },
];

export default function HomePage() {
  return (
    <main className="min-h-screen flex flex-col bg-[var(--bg)]">
      <Navbar />

      {/* ── Hero ──────────────────────────────────────────────────────── */}
      <section className="relative flex flex-1 items-center justify-center px-4 pt-24 pb-16 overflow-hidden">
        {/* Background blobs */}
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.12] blur-3xl pointer-events-none bg-[radial-gradient(circle,#2874F0_0%,transparent_70%)]" />
        <div className="absolute bottom-0 left-0 w-[350px] h-[350px] rounded-full opacity-[0.08] blur-3xl pointer-events-none bg-[radial-gradient(circle,#FF6B35_0%,transparent_70%)]" />

        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <div className="inline-block mb-5 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase bg-[rgba(40,116,240,0.1)] text-[#2874F0]">
            🎓 Free Certification Program — Batch 2024
          </div>

          <h1 className="text-4xl md:text-6xl font-bold mb-5 leading-[1.1] font-display text-[var(--text)]">
            Build Your Career in{" "}
            <span className="text-[#2874F0]">Supply Chain</span>
          </h1>

          <p className="text-lg md:text-xl text-[var(--text-muted)] mb-8 max-w-2xl mx-auto leading-relaxed">
            Free training &amp; certification in e-commerce logistics, warehousing,
            and delivery operations — backed by Flipkart and Skill India.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <Link
              href="/login"
              className="btn btn-primary px-8 py-3.5 text-base rounded-xl"
            >
              Get Started — It&apos;s Free
            </Link>
            <Link
              href="/courses"
              className="btn btn-ghost px-8 py-3.5 text-base rounded-xl text-[var(--text)]"
            >
              Explore Courses →
            </Link>
          </div>

          {/* Stats row */}
          <div className="mt-14 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-2xl mx-auto">
            {stats.map((s) => (
              <div key={s.label} className="flex flex-col items-center gap-1">
                <span className="text-3xl font-bold font-display text-[#2874F0]">
                  {s.value}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)] text-center">
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── Features grid ─────────────────────────────────────────────── */}
      <section className="px-4 py-16 bg-[var(--bg-card)] border-t border-[var(--pub-border)]">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="text-2xl md:text-3xl font-bold font-display text-[var(--text)] mb-2">
              Why Choose SCOA?
            </h2>
            <p className="text-[var(--text-muted)]">
              Everything you need to launch a career in supply chain operations.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {features.map((f) => (
              <div
                key={f.title}
                className="flex flex-col gap-3 p-5 rounded-xl border border-[var(--pub-border)] bg-[var(--bg)] hover:border-[#2874F0]/30 hover:shadow-[0_4px_20px_rgba(40,116,240,0.08)] transition-all duration-200"
              >
                <span className="text-3xl">{f.icon}</span>
                <h3 className="font-semibold text-sm text-[var(--text)] font-display">
                  {f.title}
                </h3>
                <p className="text-xs text-[var(--text-muted)] leading-relaxed">
                  {f.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA banner ────────────────────────────────────────────────── */}
      <section className="px-4 py-14">
        <div className="max-w-3xl mx-auto text-center rounded-2xl bg-[#2874F0] p-10">
          <h2 className="text-2xl md:text-3xl font-bold font-display text-white mb-3">
            Ready to start your journey?
          </h2>
          <p className="text-white/80 mb-6">
            Join 10,000+ students who have launched careers with Flipkart SCOA.
          </p>
          <Link
            href="/login"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-xl bg-white text-[#2874F0] font-semibold text-base hover:bg-white/90 transition-colors"
          >
            Apply Now — Free Enrollment
          </Link>
        </div>
      </section>

      {/* ── Footer ────────────────────────────────────────────────────── */}
      <footer className="px-4 py-6 border-t border-[var(--pub-border)] text-center text-xs text-[var(--text-muted)]">
        <p>
          A{" "}
          <span className="font-semibold text-[#2874F0]">Flipkart</span>{" "}
          Initiative · Supported by Skill India ·{" "}
          <Link href="/admin/dashboard" className="hover:underline opacity-50">
            Admin
          </Link>
        </p>
      </footer>
    </main>
  );
}
