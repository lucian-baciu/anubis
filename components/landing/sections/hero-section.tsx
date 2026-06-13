import Image from "next/image";
import { Camera, TrendingUp, UsersRound } from "lucide-react";

import { sectionClass } from "@/components/landing/layout";
import { Metric } from "@/components/landing/metric";

export function HeroSection() {
  return (
    <section className={`${sectionClass} pt-10 lg:grid-cols-[0.92fr_1.08fr] lg:items-center`}>
      <div>
        <h1 className="max-w-4xl text-4xl font-semibold tracking-normal text-foreground sm:text-6xl">
          Vezi cum se misca clientii prin magazin, fara sa ghicesti.
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-muted-foreground">
          Anubis foloseste camerele existente sau camere dedicate pentru a masura
          trafic, timp petrecut, trasee si profil demografic. Totul este prezentat
          simplu, pentru decizii comerciale rapide.
        </p>
        <div className="mt-8 grid grid-cols-3 gap-3 sm:max-w-xl">
          <Metric label="Vizitatori" value="3.748" note="+12% fata de anterior" icon={UsersRound} />
          <Metric label="Conversie zona" value="41%" note="zona noutati" icon={TrendingUp} />
          <Metric label="Camere active" value="8" note="fara intreruperi" icon={Camera} />
        </div>
      </div>
      <div className="relative min-h-[360px] overflow-hidden rounded-lg shadow-soft">
        <Image
          src="/retail-shop.png"
          alt="Interior magazin retail monitorizat de Anubis"
          fill
          priority
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 52vw"
        />
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/72 to-transparent p-5 text-white">
          <p className="text-sm font-medium text-white/75">Fashion Corner Brasov</p>
          <p className="mt-1 text-2xl font-semibold">168 mp, 3 intrari vizuale, 8 camere</p>
        </div>
      </div>
    </section>
  );
}
