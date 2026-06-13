import Image from "next/image";
import { Clock, Footprints, Flame, UserRoundCheck, UsersRound } from "lucide-react";

import { sectionClass } from "@/components/landing/layout";
import { Metric } from "@/components/landing/metric";

const retailImages = [
  {
    src: "/massimo.jpg",
    alt: "Fatada magazin Massimo Dutti Iulius Mall",
    label: "Fatada magazin"
  },
  {
    src: "/heatmap3.png",
    alt: "Heatmap comportament clienti in magazin",
    label: "Comportament clienti"
  },
  {
    src: "/shop-from-top.png",
    alt: "Vedere de sus pentru analiza zonelor din magazin",
    label: "Vedere zone"
  }
];

export function RetailDetailsSection() {
  return (
    <section className={`${sectionClass} pt-10 lg:grid-cols-[0.7fr_1.3fr] lg:items-start`}>
      <div className="lg:col-span-2">
        <h1 className="max-w-5xl text-3xl font-semibold tracking-normal text-foreground sm:text-5xl">
          Raport clientela <span className="text-primary">Massimo Dutti Iulius Mall</span>
        </h1>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <Metric compact label="Clienti" value="3.748" note="ultima saptamana" icon={UsersRound} />
        <Metric compact label="Comportament" value="41%" note="interes in zona noutati" icon={Flame} />
        <Metric compact label="Durata medie" value="14m 36s" note="+2m fata de luna trecuta" icon={Clock} />
        <Metric compact label="Trasee comune" value="3 rute comune" note="fluxuri principale" icon={Footprints} />
        <Metric compact label="Demografie" value="62%" note="segment dominant feminin" icon={UserRoundCheck} />
      </div>
      <div className="grid min-h-[420px] grid-cols-2 gap-3 sm:min-h-[520px]">
        {retailImages.map((image, index) => (
          <div
            key={image.src}
            className={`relative overflow-hidden rounded-lg shadow-soft ${
              index === 0 ? "col-span-2 min-h-[220px] sm:min-h-[290px]" : "min-h-[150px] sm:min-h-[210px]"
            }`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              priority={index === 0}
              className="object-cover"
              sizes={index === 0 ? "(max-width: 1024px) 100vw, 50vw" : "(max-width: 1024px) 50vw, 25vw"}
            />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/70 to-transparent p-3 text-sm font-medium text-white sm:p-4">
              {image.label}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
