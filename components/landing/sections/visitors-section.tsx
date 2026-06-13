"use client";

import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis
} from "recharts";

import { visitorsByDay } from "@/components/landing/data";
import { sectionClass } from "@/components/landing/layout";
import { Metric } from "@/components/landing/metric";
import { SectionTitle } from "@/components/landing/section-title";

export function VisitorsSection() {
  return (
    <section className={`${sectionClass} border-t border-border/70`}>
      <SectionTitle
        title="2. Statistici clienti"
      />
      <div className="grid grid-cols-2 gap-4">
        <Metric label="Total clienti" value="3.748" note="ultima saptamana" />
        <Metric label="Clienti / zi" value="535" note="medie zilnica" />
      </div>
      <div className="h-[240px] rounded-lg border border-border bg-white p-3 shadow-soft sm:h-[270px] sm:p-6">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={visitorsByDay} margin={{ left: -16, right: 8, top: 12, bottom: 0 }}>
            <defs>
              <linearGradient id="visitors" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#0f8b7f" stopOpacity={0.38} />
                <stop offset="95%" stopColor="#0f8b7f" stopOpacity={0.03} />
              </linearGradient>
            </defs>
            <CartesianGrid stroke="#e7ded0" strokeDasharray="3 3" vertical={false} />
            <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: "#68737f", fontSize: 12 }} />
            <YAxis axisLine={false} tickLine={false} tick={{ fill: "#68737f", fontSize: 12 }} />
            <Tooltip contentStyle={{ borderRadius: 8, border: "1px solid #ded5c7" }} />
            <Area type="monotone" dataKey="visitors" name="Clienti" stroke="#0f8b7f" strokeWidth={3} fill="url(#visitors)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
