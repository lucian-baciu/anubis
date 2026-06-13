type MetricProps = {
  label: string;
  value: string;
  note: string;
  icon?: unknown;
};

export function Metric({ label, value, note }: MetricProps) {
  return (
    <div className="rounded-lg border border-border/80 bg-white/70 p-4 shadow-sm backdrop-blur">
      <div className="mb-5">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
      </div>
      <p className="text-3xl font-semibold tracking-normal text-foreground">{value}</p>
      <p className="mt-2 text-sm text-muted-foreground">{note}</p>
    </div>
  );
}
