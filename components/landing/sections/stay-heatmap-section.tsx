import Image from "next/image";

import { sectionClass } from "@/components/landing/layout";
import { SectionTitle } from "@/components/landing/section-title";

export function StayHeatmapSection() {
  return (
    <section className={`${sectionClass} border-t border-border/70`}>
      <SectionTitle title="3. Comportament clienti" />
      <div className="relative min-h-[320px] overflow-hidden rounded-lg border border-border bg-white shadow-soft sm:min-h-[520px]">
        <Image
          src="/heatmap3.png"
          alt="Heatmap comportament clienti"
          fill
          className="object-cover"
          sizes="100vw"
        />
      </div>
    </section>
  );
}
