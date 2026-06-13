"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { durationColors, durationData } from "@/components/landing/data";
import { sectionClass } from "@/components/landing/layout";
import { Metric } from "@/components/landing/metric";
import { SectionTitle } from "@/components/landing/section-title";

export function DurationSection() {
  return (
    <section className={`${sectionClass} border-t border-border/70 lg:grid-cols-[0.85fr_1.15fr] lg:items-center`}>
      <div>
        <SectionTitle
          title="4. Durata vizitelor"
        />
        <div className="mt-8 grid grid-cols-2 gap-4">
          <Metric label="Durata medie" value="14m 36s" note="+2m fata de luna trecuta" />
          <Metric label="Durata maxima" value="51m" note="cabine + zona noutati" />
          <Metric label="Vizite scurte" value="18%" note="sub 5 minute" />
          <Metric label="Timp la casa" value="3m 12s" note="medie la coada" />
        </div>
      </div>
      <div className="h-[360px] rounded-lg border border-border bg-white p-3 shadow-soft sm:p-6">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={durationData} margin={{ left: -12, right: 8, top: 18, bottom: 0 }}>
            <CartesianGrid stroke="#e7ded0" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: "#68737f", fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#68737f", fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #ded5c7" }} />
            <Bar dataKey="value" name="Pondere" radius={[8, 8, 0, 0]}>
              {durationData.map((_, index) => (
                <Cell key={index} fill={durationColors[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
