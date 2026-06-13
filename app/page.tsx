import { DemographicsSection } from "@/components/landing/sections/demographics-section";
import { DurationSection } from "@/components/landing/sections/duration-section";
import { PathHeatmapSection } from "@/components/landing/sections/path-heatmap-section";
import { RetailDetailsSection } from "@/components/landing/sections/retail-details-section";
import { SiteHeader } from "@/components/landing/sections/site-header";
import { StayHeatmapSection } from "@/components/landing/sections/stay-heatmap-section";
import { VisitorsSection } from "@/components/landing/sections/visitors-section";

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-white">
      <SiteHeader />
      <RetailDetailsSection />
      <VisitorsSection />
      <StayHeatmapSection />
      <DurationSection />
      <PathHeatmapSection />
      <DemographicsSection />
    </main>
  );
}
