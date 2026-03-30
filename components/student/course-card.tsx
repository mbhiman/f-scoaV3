import Link from "next/link";
import { Clock, Users, ArrowRight, Award } from "lucide-react";

interface CourseCardProps {
  id: string;
  title: string;
  category: string;
  shortDescription: string;
  duration: string;
  level: string;
  enrolled: number;
  badge: string;
  badgeVariant: "orange" | "blue" | "purple" | "green";
  icon: string;
  /**
   * "public"  → card links to /courses/[id]
   * "student" → card links to /student/courses/[id]
   * "enrolled" → shows status pill instead of enroll CTA
   */
  variant?: "public" | "student" | "enrolled";
  status?: "enrolled" | "in_progress" | "completed";
}

const badgeClasses: Record<string, string> = {
  orange: "bg-accent text-accent-foreground",
  blue: "bg-[#eff6ff] text-[#2563eb]",
  purple: "bg-[#f5f3ff] text-[#7c3aed]",
  green: "bg-[#ecfdf5] text-[#059669]",
};

const statusClasses: Record<string, string> = {
  enrolled: "bg-[#eff6ff] text-[#2563eb]",
  in_progress: "bg-accent text-accent-foreground",
  completed: "bg-[#ecfdf5] text-[#059669]",
};

const statusLabels: Record<string, string> = {
  enrolled: "Enrolled",
  in_progress: "In Progress",
  completed: "Completed",
};

export function CourseCard({
  id,
  title,
  category,
  shortDescription,
  duration,
  level,
  enrolled,
  badge,
  badgeVariant,
  icon,
  variant = "public",
  status,
}: CourseCardProps) {
  const href =
    variant === "student" || variant === "enrolled"
      ? `/student/courses/${id}`
      : `/courses/${id}`;

  return (
    <div className="group relative flex flex-col rounded-xl border border-border bg-card hover:border-primary/40 hover:shadow-[0_8px_32px_rgba(0,0,0,0.08)] transition-all duration-200 overflow-hidden">
      {/* ── Top accent strip ──────────────────────────────────────── */}
      <div className="h-1 w-full bg-gradient-to-r from-primary to-accent-foreground opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

      <div className="flex flex-col flex-1 p-5">
        {/* Header row */}
        <div className="flex items-start justify-between gap-3 mb-3">
          <div className="flex items-center gap-3">
            <span className="text-2xl leading-none">{icon}</span>
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-widest text-muted-foreground mb-0.5">
                {category}
              </p>
              <h3 className="text-sm font-bold text-foreground leading-snug">{title}</h3>
            </div>
          </div>

          {/* Badge */}
          {status ? (
            <span
              className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold ${statusClasses[status]}`}
            >
              {statusLabels[status]}
            </span>
          ) : (
            <span
              className={`flex-shrink-0 px-2 py-0.5 rounded-full text-[10px] font-semibold ${badgeClasses[badgeVariant]}`}
            >
              {badge}
            </span>
          )}
        </div>

        {/* Description */}
        <p className="text-xs text-muted-foreground leading-relaxed mb-4 flex-1">
          {shortDescription}
        </p>

        {/* Meta */}
        <div className="flex items-center gap-4 mb-4 text-[11px] text-muted-foreground">
          <span className="flex items-center gap-1">
            <Clock className="w-3 h-3" />
            {duration.split(" ")[0]} days
          </span>
          <span className="flex items-center gap-1">
            <Users className="w-3 h-3" />
            {enrolled.toLocaleString("en-IN")} enrolled
          </span>
          <span className="px-1.5 py-0.5 rounded bg-muted text-[10px] font-medium text-muted-foreground">
            {level}
          </span>
        </div>

        {/* CTA */}
        {variant === "enrolled" && status === "completed" ? (
          <Link
            href={href}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-xs font-semibold border border-border text-muted-foreground hover:bg-muted transition-colors"
          >
            <Award className="w-3.5 h-3.5" />
            View Certificate
          </Link>
        ) : (
          <Link
            href={href}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-lg text-xs font-semibold bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
          >
            {variant === "public" ? "Enroll Now" : "Continue"}
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </div>
  );
}
