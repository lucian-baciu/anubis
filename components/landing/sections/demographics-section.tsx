import { sectionClass } from "@/components/landing/layout";
import { SectionTitle } from "@/components/landing/section-title";

const demographics = [
  { label: "Femei", value: "55%", color: "#0f8b7f" },
  { label: "Barbati", value: "45%", color: "#f06f55" },
  { label: "Adulti", value: "82%", color: "#72b6f0" },
  { label: "Copii", value: "18%", color: "#f2b84b" }
];

export function DemographicsSection() {
  return (
    <section className={`${sectionClass} border-t border-border/70 pb-20`}>
      <SectionTitle title="6. Demografie clienti" />
      <div className="grid grid-cols-2 gap-4">
        {demographics.map((item) => (
          <div key={item.label} className="rounded-lg border border-border/80 bg-white p-4 shadow-sm">
            <div className="mb-5 flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-muted-foreground">{item.label}</span>
            </div>
            <p className="text-3xl font-semibold tracking-normal text-foreground">{item.value}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
