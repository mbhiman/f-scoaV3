"use client";

import { useState } from "react";
import Link from "next/link";
import { User, GraduationCap, Briefcase, BookOpen, Edit2, Award, CheckCircle2, Clock, Loader2, Save, X } from "lucide-react";
import { studentProfile, applications } from "@/lib/mock-data";

const statusConfig: Record<
  string,
  { label: string; color: string; bg: string; Icon: React.ElementType }
> = {
  completed: { label: "Completed", color: "#10b981", bg: "#ecfdf5", Icon: CheckCircle2 },
  in_progress: { label: "In Progress", color: "#f97316", bg: "#fff7ed", Icon: Loader2 },
  enrolled: { label: "Enrolled", color: "#3b82f6", bg: "#eff6ff", Icon: Clock },
};

function InfoRow({ label, value }: { label: string; value: string }) {
  return (
    <div
      className="flex items-start justify-between py-3 border-b last:border-0"
      style={{ borderColor: "var(--border)" }}
    >
      <span className="text-sm" style={{ color: "var(--muted-foreground)" }}>
        {label}
      </span>
      <span
        className="text-sm font-medium text-right max-w-[60%]"
        style={{ color: "var(--foreground)" }}
      >
        {value}
      </span>
    </div>
  );
}

function SectionCard({
  title,
  icon: Icon,
  iconColor,
  iconBg,
  children,
  action,
}: {
  title: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div
        className="flex items-center justify-between px-5 py-4 border-b"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="flex items-center gap-3">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: iconBg }}
          >
            <Icon className="w-4 h-4" style={{ color: iconColor }} />
          </div>
          <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            {title}
          </h3>
        </div>
        {action}
      </div>
      <div className="px-5 py-4">{children}</div>
    </div>
  );
}

export default function ProfilePage() {
  const [editing, setEditing] = useState(false);
  const [city, setCity] = useState(studentProfile.city);

  const certCount = applications.filter((a) => a.certificateId).length;
  const completedCount = applications.filter((a) => a.status === "completed").length;

  return (
    <div className="space-y-6 max-w-[900px]">
      {/* ── Header ────────────────────────────────────────────────────── */}
      <div>
        <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
          My Profile
        </h1>
        <p className="text-sm mt-1" style={{ color: "var(--muted-foreground)" }}>
          Manage your personal details and view your learning progress
        </p>
      </div>

      {/* ── Avatar + summary card ─────────────────────────────────────── */}
      <div
        className="rounded-xl border p-6 flex flex-col sm:flex-row items-start sm:items-center gap-5"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        {/* Avatar */}
        <div
          className="w-20 h-20 rounded-2xl flex items-center justify-center text-2xl font-bold text-white flex-shrink-0"
          style={{ background: "linear-gradient(135deg, #f97316 0%, #ea580c 100%)" }}
        >
          {studentProfile.initials}
        </div>

        <div className="flex-1 min-w-0">
          <h2 className="text-xl font-bold" style={{ color: "var(--foreground)" }}>
            {studentProfile.name}
          </h2>
          <p className="text-sm mt-0.5" style={{ color: "var(--muted-foreground)" }}>
            {studentProfile.email} · +91 {studentProfile.phone}
          </p>
          <div className="flex flex-wrap items-center gap-3 mt-2">
            <span
              className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-semibold"
              style={{ background: "#ecfdf5", color: "#10b981" }}
            >
              <div className="w-1.5 h-1.5 rounded-full bg-[#10b981]" />
              Active Student
            </span>
            <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              Student ID: <span className="font-mono font-semibold" style={{ color: "var(--foreground)" }}>{studentProfile.id}</span>
            </span>
            <span className="text-xs" style={{ color: "var(--muted-foreground)" }}>
              Joined: <span className="font-semibold" style={{ color: "var(--foreground)" }}>
                {new Date(studentProfile.joinedAt).toLocaleDateString("en-IN", { month: "long", year: "numeric" })}
              </span>
            </span>
          </div>
        </div>

        {/* Stats */}
        <div className="flex items-center gap-4 flex-shrink-0">
          {[
            { label: "Enrolled", value: String(applications.length), color: "#3b82f6" },
            { label: "Completed", value: String(completedCount), color: "#10b981" },
            { label: "Certs", value: String(certCount), color: "#8b5cf6" },
          ].map((s) => (
            <div key={s.label} className="text-center">
              <p className="text-2xl font-bold" style={{ color: s.color }}>
                {s.value}
              </p>
              <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                {s.label}
              </p>
            </div>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* ── Personal info ──────────────────────────────────────────── */}
        <SectionCard
          title="Personal Information"
          icon={User}
          iconColor="#3b82f6"
          iconBg="#eff6ff"
          action={
            <button
              onClick={() => setEditing(!editing)}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border hover:bg-[var(--muted)] transition-colors"
              style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
            >
              {editing ? (
                <>
                  <X className="w-3.5 h-3.5" /> Cancel
                </>
              ) : (
                <>
                  <Edit2 className="w-3.5 h-3.5" /> Edit
                </>
              )}
            </button>
          }
        >
          {editing ? (
            <div className="space-y-4">
              {/* Editable city field as example */}
              <div className="flex flex-col gap-1.5">
                <label className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
                  City
                </label>
                <input
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full rounded-lg px-3 py-2 text-sm border outline-none"
                  style={{
                    borderColor: "var(--primary)",
                    background: "var(--card)",
                    color: "var(--foreground)",
                    boxShadow: "0 0 0 3px rgba(249,115,22,0.12)",
                  }}
                />
              </div>
              <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
                Other fields require verification — contact support to update.
              </p>
              <button
                onClick={() => setEditing(false)}
                className="flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs font-semibold text-white hover:opacity-90 transition-opacity"
                style={{ background: "var(--primary)" }}
              >
                <Save className="w-3.5 h-3.5" /> Save Changes
              </button>
            </div>
          ) : (
            <div>
              <InfoRow label="Full Name" value={studentProfile.name} />
              <InfoRow label="Email" value={studentProfile.email} />
              <InfoRow label="Phone" value={`+91 ${studentProfile.phone}`} />
              <InfoRow label="Gender" value={studentProfile.gender} />
              <InfoRow
                label="Date of Birth"
                value={new Date(studentProfile.dob).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "long",
                  year: "numeric",
                })}
              />
              <InfoRow label="City" value={city} />
            </div>
          )}
        </SectionCard>

        {/* ── Education ─────────────────────────────────────────────── */}
        <SectionCard
          title="Education"
          icon={GraduationCap}
          iconColor="#10b981"
          iconBg="#ecfdf5"
        >
          <InfoRow label="Qualification" value={studentProfile.education.qualification} />
          <InfoRow label="Institution" value={studentProfile.education.institution} />
          <InfoRow label="Year of Passing" value={studentProfile.education.yearOfPassing} />
        </SectionCard>

        {/* ── Experience ────────────────────────────────────────────── */}
        <SectionCard
          title="Work Experience"
          icon={Briefcase}
          iconColor="#8b5cf6"
          iconBg="#f5f3ff"
        >
          <InfoRow
            label="Internship / Work Exp."
            value={studentProfile.experience.hasInternship ? "Yes" : "No"}
          />
          {studentProfile.experience.hasInternship && (
            <>
              <InfoRow label="Company" value={studentProfile.experience.company} />
              <InfoRow label="Duration" value={studentProfile.experience.duration} />
              <InfoRow label="Role" value={studentProfile.experience.role} />
            </>
          )}
        </SectionCard>

        {/* ── Registered Courses ────────────────────────────────────── */}
        <SectionCard
          title="Registered Courses"
          icon={BookOpen}
          iconColor="#f97316"
          iconBg="#fff7ed"
          action={
            <Link
              href="/student/courses"
              className="text-xs font-medium"
              style={{ color: "var(--primary)" }}
            >
              View all →
            </Link>
          }
        >
          <div className="space-y-3">
            {applications.map((app) => {
              const conf = statusConfig[app.status];
              const StatusIcon = conf.Icon;
              return (
                <div
                  key={app.id}
                  className="flex items-center gap-3 p-3 rounded-lg border"
                  style={{ borderColor: "var(--border)" }}
                >
                  <span className="text-lg">{app.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium truncate" style={{ color: "var(--foreground)" }}>
                      {app.courseTitle}
                    </p>
                    <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
                      {app.attempts}/{app.maxAttempts} attempts
                    </p>
                  </div>
                  {app.certificateId ? (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ color: "#10b981", background: "#ecfdf5" }}
                    >
                      <Award className="w-3 h-3" /> Certified
                    </span>
                  ) : (
                    <span
                      className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-semibold"
                      style={{ color: conf.color, background: conf.bg }}
                    >
                      <StatusIcon className="w-3 h-3" />
                      {conf.label}
                    </span>
                  )}
                </div>
              );
            })}
          </div>
        </SectionCard>
      </div>
    </div>
  );
}
