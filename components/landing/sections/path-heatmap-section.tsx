import Image from "next/image";

import { sectionClass } from "@/components/landing/layout";
import { SectionTitle } from "@/components/landing/section-title";

const routeLegend = [
  {
    color: "#f06f55",
    label: "Traseu principal",
    value: "46%",
    note: "intrare - zona centrala - casa"
  },
  {
    color: "#0f8b7f",
    label: "Traseu rapid",
    value: "31%",
    note: "intrare - ridicare - iesire"
  },
  {
    color: "#f2b84b",
    label: "Traseu explorare",
    value: "23%",
    note: "intrare - vitrine - rafturi laterale"
  }
];

export function PathHeatmapSection() {
  return (
    <section className={`${sectionClass} border-t border-border/70`}>
      <SectionTitle title="5. Trasee clienti" />
      <div className="relative min-h-[320px] overflow-hidden rounded-lg border border-border bg-white shadow-soft sm:min-h-[520px]">
        <Image
          src="/paths.png"
          alt="Trasee frecvente clienti"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
      <div className="grid gap-4 sm:grid-cols-3">
        {routeLegend.map((item) => (
          <div key={item.label} className="rounded-lg border border-border/80 bg-white p-4 shadow-sm">
            <div className="mb-4 flex items-center gap-3">
              <span
                className="h-3 w-3 rounded-full"
                style={{ backgroundColor: item.color }}
                aria-hidden="true"
              />
              <span className="text-sm font-medium text-muted-foreground">{item.label}</span>
            </div>
            <p className="text-3xl font-semibold tracking-normal text-foreground">{item.value}</p>
            <p className="mt-2 text-sm text-muted-foreground">{item.note}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
