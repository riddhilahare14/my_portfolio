import { Download } from "lucide-react";
import { profile } from "@content/profile/profile";
import { RESUME_URL } from "@/lib/assets";
import { cn } from "@/lib/utils";

/** Every Resume button on the site uses this one component → one file: portfolio-content/profile/resume.pdf */
export function ResumeButton({
  available, className, children = "Download Resume", variant = "ghost",
}: { available: boolean; className?: string; children?: React.ReactNode; variant?: "primary" | "ghost" | "plain" }) {
  const base = variant === "plain" ? "" : cn("btn", variant === "primary" ? "btn-primary" : "btn-ghost");
  if (!available) {
    return (
      <span aria-disabled="true" title="Resume will be available soon"
        className={cn(base, "cursor-not-allowed opacity-60", className)}>
        <Download size={16} aria-hidden /> Resume coming soon
      </span>
    );
  }
  return (
    <a href={RESUME_URL} download={profile.resumeFileName} className={cn(base, className)}>
      <Download size={16} aria-hidden /> {children}
    </a>
  );
}
