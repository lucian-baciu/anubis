import Image from "next/image";

import { sectionClass } from "@/components/landing/layout";
import { SectionTitle } from "@/components/landing/section-title";

export function RetailDetailsSection() {
  return (
    <section className={`${sectionClass} pt-10 lg:grid-cols-[0.85fr_1.15fr] lg:items-center`}>
      <div className="max-w-2xl">
        <SectionTitle title="1. Detalii Retail" />
        <p className="mt-4 text-2xl font-semibold tracking-normal text-primary sm:text-3xl">
          Massimo Dutti Iulius Mall
        </p>
        <div className="mt-8 grid gap-4 text-sm text-muted-foreground sm:grid-cols-2">
          <p><span className="font-semibold text-foreground">Locatie:</span> Iulius Mall</p>
          <p><span className="font-semibold text-foreground">Suprafata:</span> 168 mp</p>
          <p><span className="font-semibold text-foreground">Program:</span> 10:00 - 22:00</p>
        </div>
      </div>
      <div className="relative min-h-[340px] overflow-hidden rounded-lg shadow-soft sm:min-h-[440px]">
        <Image
          src="/massimo.jpg"
          alt="Magazinul retailerului Massimo"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 55vw"
        />
      </div>
    </section>
  );
}
