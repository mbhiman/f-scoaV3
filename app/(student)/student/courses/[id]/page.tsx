"use client";

import { useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, Send } from "lucide-react";
import { courses, studentProfile } from "@/lib/mock-data";

// ─── Types ────────────────────────────────────────────────────────────────────

type FormData = {
  // A. Basic
  fullName: string;
  email: string;
  phone: string;
  gender: string;
  dob: string;
  // B. Education
  qualification: string;
  institution: string;
  yearOfPassing: string;
  // C. Experience
  hasInternship: string;
  company: string;
  duration: string;
  role: string;
};

type Errors = Partial<Record<keyof FormData, string>>;

// ─── Shared field components ─────────────────────────────────────────────────

function Label({ children, required }: { children: React.ReactNode; required?: boolean }) {
  return (
    <label className="text-sm font-medium" style={{ color: "var(--foreground)" }}>
      {children}
      {required && <span style={{ color: "var(--destructive)" }}> *</span>}
    </label>
  );
}

function FieldWrap({
  label,
  required,
  error,
  children,
}: {
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label required={required}>{label}</Label>
      {children}
      {error && (
        <p className="text-xs" style={{ color: "var(--destructive)" }}>
          ⚠ {error}
        </p>
      )}
    </div>
  );
}

function Input({
  value,
  onChange,
  type = "text",
  placeholder,
  hasError,
  ...rest
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  type?: string;
  placeholder?: string;
  hasError?: boolean;
  [key: string]: unknown;
}) {
  return (
    <input
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      {...rest}
      style={{
        width: "100%",
        borderRadius: "calc(var(--radius) - 2px)",
        border: `1.5px solid ${hasError ? "var(--destructive)" : "var(--border)"}`,
        background: "var(--card)",
        padding: "0.625rem 0.875rem",
        color: "var(--foreground)",
        fontSize: "0.9rem",
        outline: "none",
        transition: "border-color 0.15s",
      }}
      onFocus={(e) => {
        e.currentTarget.style.borderColor = hasError ? "var(--destructive)" : "var(--primary)";
        e.currentTarget.style.boxShadow = `0 0 0 3px ${hasError ? "rgba(239,68,68,0.1)" : "rgba(249,115,22,0.12)"}`;
      }}
      onBlur={(e) => {
        e.currentTarget.style.borderColor = hasError ? "var(--destructive)" : "var(--border)";
        e.currentTarget.style.boxShadow = "none";
      }}
    />
  );
}

function Select({
  value,
  onChange,
  options,
  placeholder,
  hasError,
}: {
  value: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: { value: string; label: string }[];
  placeholder?: string;
  hasError?: boolean;
}) {
  return (
    <div style={{ position: "relative" }}>
      <select
        value={value}
        onChange={onChange}
        style={{
          width: "100%",
          borderRadius: "calc(var(--radius) - 2px)",
          border: `1.5px solid ${hasError ? "var(--destructive)" : "var(--border)"}`,
          background: "var(--card)",
          padding: "0.625rem 2.25rem 0.625rem 0.875rem",
          color: value ? "var(--foreground)" : "var(--muted-foreground)",
          fontSize: "0.9rem",
          outline: "none",
          appearance: "none",
          cursor: "pointer",
          transition: "border-color 0.15s",
        }}
        onFocus={(e) => {
          e.currentTarget.style.borderColor = hasError ? "var(--destructive)" : "var(--primary)";
          e.currentTarget.style.boxShadow = `0 0 0 3px ${hasError ? "rgba(239,68,68,0.1)" : "rgba(249,115,22,0.12)"}`;
        }}
        onBlur={(e) => {
          e.currentTarget.style.borderColor = hasError ? "var(--destructive)" : "var(--border)";
          e.currentTarget.style.boxShadow = "none";
        }}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
      {/* Chevron */}
      <svg
        style={{
          position: "absolute",
          right: "0.75rem",
          top: "50%",
          transform: "translateY(-50%)",
          width: "16px",
          height: "16px",
          pointerEvents: "none",
          color: "var(--muted-foreground)",
        }}
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </div>
  );
}

function SectionCard({
  step,
  title,
  description,
  children,
}: {
  step: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className="rounded-xl border overflow-hidden"
      style={{ background: "var(--card)", borderColor: "var(--border)" }}
    >
      <div
        className="flex items-start gap-3.5 px-6 py-4 border-b"
        style={{
          borderColor: "var(--border)",
          background: "var(--muted)",
        }}
      >
        <div
          className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold text-white flex-shrink-0 mt-0.5"
          style={{ background: "var(--primary)" }}
        >
          {step}
        </div>
        <div>
          <h3 className="text-sm font-semibold" style={{ color: "var(--foreground)" }}>
            {title}
          </h3>
          <p className="text-xs mt-0.5" style={{ color: "var(--muted-foreground)" }}>
            {description}
          </p>
        </div>
      </div>
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────────────────────

export default function CourseFormPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();

  const course = courses.find((c) => c.id === params.id) ?? courses[0];

  const [form, setForm] = useState<FormData>({
    fullName: studentProfile.name,
    email: studentProfile.email,
    phone: studentProfile.phone,
    gender: studentProfile.gender,
    dob: studentProfile.dob,
    qualification: studentProfile.education.qualification,
    institution: studentProfile.education.institution,
    yearOfPassing: studentProfile.education.yearOfPassing,
    hasInternship: studentProfile.experience.hasInternship ? "yes" : "no",
    company: studentProfile.experience.company,
    duration: studentProfile.experience.duration,
    role: studentProfile.experience.role,
  });

  const [errors, setErrors] = useState<Errors>({});
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    setErrors((prev) => ({ ...prev, [field]: "" }));
  };

  const validate = (): Errors => {
    const e: Errors = {};
    if (!form.fullName.trim()) e.fullName = "Full name is required";
    if (!form.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email))
      e.email = "Valid email address required";
    if (!form.phone || !/^[6-9]\d{9}$/.test(form.phone))
      e.phone = "Enter a valid 10-digit mobile number";
    if (!form.gender) e.gender = "Please select gender";
    if (!form.dob) e.dob = "Date of birth is required";
    if (!form.qualification) e.qualification = "Please select qualification";
    if (!form.institution.trim()) e.institution = "Institution name is required";
    if (!form.yearOfPassing) e.yearOfPassing = "Year of passing is required";
    if (!form.hasInternship) e.hasInternship = "Please select an option";
    if (form.hasInternship === "yes") {
      if (!form.company.trim()) e.company = "Company name is required";
      if (!form.duration.trim()) e.duration = "Duration is required";
      if (!form.role.trim()) e.role = "Role/designation is required";
    }
    return e;
  };

  const handleSubmit = async () => {
    const e = validate();
    if (Object.keys(e).length) {
      setErrors(e);
      // Scroll to first error
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1600));
    setLoading(false);
    setSubmitted(true);
  };

  // ── Success state ──────────────────────────────────────────────────────────
  if (submitted) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div
          className="w-16 h-16 rounded-full flex items-center justify-center mb-5"
          style={{ background: "#ecfdf5" }}
        >
          <CheckCircle2 className="w-8 h-8" style={{ color: "#10b981" }} />
        </div>
        <h2 className="text-2xl font-bold mb-2" style={{ color: "var(--foreground)" }}>
          Application Submitted!
        </h2>
        <p className="text-sm mb-1" style={{ color: "var(--muted-foreground)" }}>
          You&apos;ve successfully enrolled in
        </p>
        <p className="text-base font-semibold mb-6" style={{ color: "var(--foreground)" }}>
          {course.title}
        </p>
        <p className="text-sm max-w-md mb-8" style={{ color: "var(--muted-foreground)" }}>
          Our team will review your application and reach out within 2–3 working
          days with next steps and training schedule details.
        </p>
        <div className="flex items-center gap-3">
          <Link
            href="/student/dashboard"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white hover:opacity-90 transition-opacity"
            style={{ background: "var(--primary)" }}
          >
            Go to Dashboard
          </Link>
          <Link
            href="/student/courses"
            className="flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold border hover:bg-[var(--muted)] transition-colors"
            style={{ borderColor: "var(--border)", color: "var(--foreground)" }}
          >
            My Courses
          </Link>
        </div>
      </div>
    );
  }

  // ── Form ───────────────────────────────────────────────────────────────────
  return (
    <div className="max-w-[760px] space-y-6">
      {/* Header */}
      <div>
        <Link
          href="/student/courses"
          className="inline-flex items-center gap-1.5 text-sm mb-4 hover:opacity-70 transition-opacity"
          style={{ color: "var(--muted-foreground)" }}
        >
          <ArrowLeft className="w-4 h-4" /> Back to My Courses
        </Link>

        <div className="flex items-start gap-4">
          <div
            className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl flex-shrink-0"
            style={{ background: "var(--accent)" }}
          >
            {course.icon}
          </div>
          <div>
            <h1 className="text-2xl font-bold" style={{ color: "var(--foreground)" }}>
              Enroll in {course.title}
            </h1>
            <p className="text-sm mt-0.5" style={{ color: "var(--muted-foreground)" }}>
              {course.category} · {course.level} · {course.duration}
            </p>
          </div>
        </div>
      </div>

      {/* Progress stepper */}
      <div
        className="flex items-center gap-2 p-4 rounded-xl border"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        {["Basic Details", "Education", "Experience", "Submit"].map((s, i) => (
          <div key={s} className="flex items-center gap-2 flex-1">
            <div
              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
              style={{
                background: "var(--primary)",
                color: "white",
              }}
            >
              {i + 1}
            </div>
            <span className="text-xs font-medium hidden sm:block" style={{ color: "var(--foreground)" }}>
              {s}
            </span>
            {i < 3 && (
              <div
                className="flex-1 h-px ml-2 hidden sm:block"
                style={{ background: "var(--border)" }}
              />
            )}
          </div>
        ))}
      </div>

      {/* ── A. Basic Details ──────────────────────────────────────────── */}
      <SectionCard
        step="A"
        title="Basic Details"
        description="Your personal information for enrollment"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
          <FieldWrap label="Full Name" required error={errors.fullName}>
            <Input
              value={form.fullName}
              onChange={set("fullName")}
              placeholder="Enter your full name"
              hasError={!!errors.fullName}
            />
          </FieldWrap>

          <FieldWrap label="Email Address" required error={errors.email}>
            <Input
              type="email"
              value={form.email}
              onChange={set("email")}
              placeholder="you@example.com"
              hasError={!!errors.email}
            />
          </FieldWrap>

          <FieldWrap label="Mobile Number" required error={errors.phone}>
            <Input
              type="tel"
              value={form.phone}
              onChange={set("phone")}
              placeholder="10-digit mobile number"
              hasError={!!errors.phone}
            />
          </FieldWrap>

          <FieldWrap label="Gender" required error={errors.gender}>
            <Select
              value={form.gender}
              onChange={set("gender")}
              placeholder="Select gender"
              hasError={!!errors.gender}
              options={[
                { value: "Male", label: "Male" },
                { value: "Female", label: "Female" },
                { value: "Other", label: "Other" },
                { value: "Prefer not to say", label: "Prefer not to say" },
              ]}
            />
          </FieldWrap>

          <div className="sm:col-span-2">
            <FieldWrap label="Date of Birth" required error={errors.dob}>
              <Input
                type="date"
                value={form.dob}
                onChange={set("dob")}
                hasError={!!errors.dob}
              />
            </FieldWrap>
          </div>
        </div>
      </SectionCard>

      {/* ── B. Education ──────────────────────────────────────────────── */}
      <SectionCard
        step="B"
        title="Education Background"
        description="Your highest qualification and institution details"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">
          <FieldWrap label="Highest Qualification" required error={errors.qualification}>
            <Select
              value={form.qualification}
              onChange={set("qualification")}
              placeholder="Select qualification"
              hasError={!!errors.qualification}
              options={[
                { value: "10th Pass", label: "10th Pass" },
                { value: "12th Pass", label: "12th Pass" },
                { value: "ITI", label: "ITI" },
                { value: "Diploma", label: "Diploma" },
                { value: "B.Com (Honours)", label: "B.Com (Honours)" },
                { value: "B.A.", label: "B.A." },
                { value: "B.Sc.", label: "B.Sc." },
                { value: "B.E. / B.Tech", label: "B.E. / B.Tech" },
                { value: "MBA", label: "MBA" },
                { value: "Other Graduate", label: "Other Graduate" },
              ]}
            />
          </FieldWrap>

          <FieldWrap label="Year of Passing" required error={errors.yearOfPassing}>
            <Select
              value={form.yearOfPassing}
              onChange={set("yearOfPassing")}
              placeholder="Select year"
              hasError={!!errors.yearOfPassing}
              options={Array.from({ length: 15 }, (_, i) => {
                const y = String(2024 - i);
                return { value: y, label: y };
              })}
            />
          </FieldWrap>

          <div className="sm:col-span-2">
            <FieldWrap label="Institution / College Name" required error={errors.institution}>
              <Input
                value={form.institution}
                onChange={set("institution")}
                placeholder="Name of school, college or university"
                hasError={!!errors.institution}
              />
            </FieldWrap>
          </div>
        </div>
      </SectionCard>

      {/* ── C. Experience ─────────────────────────────────────────────── */}
      <SectionCard
        step="C"
        title="Work Experience"
        description="Any prior internship or work experience"
      >
        <div className="space-y-4">
          <FieldWrap
            label="Have you completed any internship or work experience?"
            required
            error={errors.hasInternship}
          >
            <Select
              value={form.hasInternship}
              onChange={set("hasInternship")}
              placeholder="Select an option"
              hasError={!!errors.hasInternship}
              options={[
                { value: "yes", label: "Yes, I have work/internship experience" },
                { value: "no", label: "No, I am a fresher" },
              ]}
            />
          </FieldWrap>

          {form.hasInternship === "yes" && (
            <div
              className="rounded-xl p-4 border grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4"
              style={{ borderColor: "var(--border)", background: "var(--muted)" }}
            >
              <p
                className="sm:col-span-2 text-xs font-semibold uppercase tracking-wider"
                style={{ color: "var(--muted-foreground)" }}
              >
                Experience Details
              </p>

              <FieldWrap label="Company / Organisation" required error={errors.company}>
                <Input
                  value={form.company}
                  onChange={set("company")}
                  placeholder="Company or organisation name"
                  hasError={!!errors.company}
                />
              </FieldWrap>

              <FieldWrap label="Duration" required error={errors.duration}>
                <Select
                  value={form.duration}
                  onChange={set("duration")}
                  placeholder="Select duration"
                  hasError={!!errors.duration}
                  options={[
                    { value: "Less than 1 month", label: "Less than 1 month" },
                    { value: "1-2 months", label: "1–2 months" },
                    { value: "3 months", label: "3 months" },
                    { value: "4-6 months", label: "4–6 months" },
                    { value: "6-12 months", label: "6–12 months" },
                    { value: "1-2 years", label: "1–2 years" },
                    { value: "2+ years", label: "2+ years" },
                  ]}
                />
              </FieldWrap>

              <div className="sm:col-span-2">
                <FieldWrap label="Role / Designation" required error={errors.role}>
                  <Input
                    value={form.role}
                    onChange={set("role")}
                    placeholder="E.g. Warehouse Associate, Delivery Agent"
                    hasError={!!errors.role}
                  />
                </FieldWrap>
              </div>
            </div>
          )}
        </div>
      </SectionCard>

      {/* ── Submit ────────────────────────────────────────────────────── */}
      <div
        className="rounded-xl border p-5"
        style={{ background: "var(--card)", borderColor: "var(--border)" }}
      >
        <div className="flex items-start gap-3 mb-5">
          <input
            type="checkbox"
            id="consent"
            defaultChecked
            className="mt-0.5 w-4 h-4 accent-[var(--primary)]"
          />
          <label htmlFor="consent" className="text-sm" style={{ color: "var(--muted-foreground)" }}>
            I confirm that the information provided is accurate. I agree to the{" "}
            <a href="#" className="font-medium" style={{ color: "var(--primary)" }}>
              Terms &amp; Conditions
            </a>{" "}
            of the Flipkart SCOA program.
          </label>
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-xs" style={{ color: "var(--muted-foreground)" }}>
            You will receive a confirmation call within 2–3 working days.
          </p>
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center gap-2 px-6 py-2.5 rounded-lg text-sm font-semibold text-white hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed w-full sm:w-auto justify-center"
            style={{ background: "var(--primary)" }}
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                Submitting…
              </>
            ) : (
              <>
                <Send className="w-4 h-4" />
                Submit Application
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
