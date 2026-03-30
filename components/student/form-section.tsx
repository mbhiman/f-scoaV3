import { ReactNode } from "react";

interface FormSectionProps {
  title: string;
  description?: string;
  children: ReactNode;
  /** Letter/number shown in the step indicator */
  step?: string;
}

export function FormSection({ title, description, children, step }: FormSectionProps) {
  return (
    <div className="rounded-xl border border-border bg-card overflow-hidden">
      {/* Section header */}
      <div className="flex items-start gap-3.5 px-6 py-4 border-b border-border bg-muted/40">
        {step && (
          <div className="flex-shrink-0 w-7 h-7 rounded-full bg-primary flex items-center justify-center text-xs font-bold text-primary-foreground mt-0.5">
            {step}
          </div>
        )}
        <div>
          <h3 className="text-sm font-semibold text-foreground">{title}</h3>
          {description && (
            <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
          )}
        </div>
      </div>

      {/* Fields */}
      <div className="px-6 py-5">{children}</div>
    </div>
  );
}

// ── Field label + input wrapper ────────────────────────────────────────────

interface FieldProps {
  label: string;
  required?: boolean;
  error?: string;
  children: ReactNode;
  hint?: string;
}

export function Field({ label, required, error, children, hint }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <label className="text-sm font-medium text-foreground">
        {label}
        {required && <span className="text-destructive ml-0.5">*</span>}
      </label>
      <div className="relative">{children}</div>
      {hint && !error && (
        <p className="text-[11px] text-muted-foreground">{hint}</p>
      )}
      {error && (
        <p className="text-[11px] text-destructive flex items-center gap-1">
          <span className="leading-none">⚠</span> {error}
        </p>
      )}
    </div>
  );
}

// ── Two-col grid ───────────────────────────────────────────────────────────

export function FieldGrid({ children }: { children: ReactNode }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-4">{children}</div>
  );
}

// ── Select with custom arrow ───────────────────────────────────────────────

interface SelectWrapperProps {
  children: ReactNode;
}

export function SelectWrapper({ children }: SelectWrapperProps) {
  return (
    <div className="relative">
      {children}
      {/* Custom chevron arrow */}
      <svg
        className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground"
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
