import { COMING_LABEL } from "@/content/features";

export function ComingTag({ className = "" }: { className?: string }) {
  return (
    <span className={`inline-flex shrink-0 items-center whitespace-nowrap rounded-sm border border-rule-strong bg-card px-2 py-1 text-13 leading-none text-ink-2 ${className}`}>
      {COMING_LABEL}
    </span>
  );
}
