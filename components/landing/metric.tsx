import type { LucideIcon } from "lucide-react";

type MetricProps = {
  label: string;
  value: string;
  note: string;
  icon?: LucideIcon;
  compact?: boolean;
};

export function Metric({ label, value, note, icon: Icon, compact = false }: MetricProps) {
  return (
    <div className={`rounded-lg border border-border/80 bg-white/70 shadow-sm backdrop-blur ${compact ? "p-3" : "p-4"}`}>
      <div className={`flex items-center justify-between gap-3 ${compact ? "mb-3" : "mb-5"}`}>
        <span className={`${compact ? "text-xs" : "text-sm"} font-medium text-muted-foreground`}>{label}</span>
        {Icon ? (
          <span className={`flex shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary ${compact ? "h-7 w-7" : "h-8 w-8"}`}>
            <Icon className={compact ? "h-3.5 w-3.5" : "h-4 w-4"} aria-hidden="true" />
          </span>
        ) : null}
      </div>
      <p className={`${compact ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl"} font-semibold tracking-normal text-foreground`}>{value}</p>
      <p className={`mt-2 text-muted-foreground ${compact ? "text-xs" : "text-sm"}`}>{note}</p>
    </div>
  );
}
