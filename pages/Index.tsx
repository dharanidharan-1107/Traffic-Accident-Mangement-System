import { useMemo, useState } from "react";
import { AlertTriangle, MapPin, Users, TrendingUp } from "lucide-react";
import { KpiCard } from "@/components/KpiCard";
import { LocationBarChart } from "@/components/charts/LocationBarChart";
import { AccidentPieChart } from "@/components/charts/AccidentPieChart";
import { FilterSidebar } from "@/components/FilterSidebar";
import { DataTable } from "@/components/DataTable";
import { AwarenessSection } from "@/components/AwarenessSection";
import {
  accidentData,
  aggregateByField,
  aggregateByTimeOfDay,
} from "@/data/accidentData";

const ALL_LOCATIONS = [...new Set(accidentData.map((d) => d.location))].sort();
const ALL_SEVERITIES = ["Low", "Medium", "High"];

export default function Index() {
  const [location, setLocation] = useState("all");
  const [severity, setSeverity] = useState("all");

  const filtered = useMemo(() => {
    return accidentData.filter((d) => {
      if (location !== "all" && d.location !== location) return false;
      if (severity !== "all" && d.severity !== severity) return false;
      return true;
    });
  }, [location, severity]);

  const totalAccidents = filtered.length;
  const totalInjuries = filtered.reduce((sum, d) => sum + d.injuries, 0);

  const topCause = useMemo(() => {
    const agg = aggregateByField(filtered, "cause");
    return agg[0]?.name ?? "—";
  }, [filtered]);

  const topLocation = useMemo(() => {
    const agg = aggregateByField(filtered, "location");
    return agg[0]?.name ?? "—";
  }, [filtered]);

  const locationData = useMemo(() => aggregateByField(filtered, "location"), [filtered]);
  const timeData = useMemo(() => aggregateByTimeOfDay(filtered), [filtered]);
  const vehicleData = useMemo(() => aggregateByField(filtered, "vehicleType"), [filtered]);
  const causeData = useMemo(() => aggregateByField(filtered, "cause"), [filtered]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card px-6 py-4">
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-danger/10">
            <AlertTriangle className="h-5 w-5 text-danger" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-card-foreground">Traffic Accident Analysis</h1>
            <p className="text-xs text-muted-foreground">Dataset: 30 records · Jan–Aug 2024</p>
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-6 p-6 lg:flex-row">
        {/* Sidebar */}
        <FilterSidebar
          locations={ALL_LOCATIONS}
          severities={ALL_SEVERITIES}
          selectedLocation={location}
          selectedSeverity={severity}
          onLocationChange={setLocation}
          onSeverityChange={setSeverity}
          onReset={() => { setLocation("all"); setSeverity("all"); }}
        />

        {/* Main Content */}
        <main className="flex-1 space-y-6">
          {/* KPI Row */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <KpiCard title="Total Accidents" value={totalAccidents} icon={AlertTriangle} variant="danger" />
            <KpiCard title="Total Injuries" value={totalInjuries} icon={Users} variant="warning" />
            <KpiCard title="Top Cause" value={topCause} icon={TrendingUp} variant="default" />
            <KpiCard title="Hotspot Location" value={topLocation} icon={MapPin} variant="danger" subtitle="Most accidents" />
          </div>

          {/* Charts - 2 column */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-3">
            <div className="space-y-6 xl:col-span-2">
              <LocationBarChart data={locationData} title="Accidents by Location" color="hsl(var(--chart-red))" />
              <LocationBarChart data={timeData} title="Accidents by Time of Day" color="hsl(var(--chart-blue))" />
            </div>
            <div className="space-y-6">
              <AccidentPieChart data={vehicleData} title="Vehicle Types Involved" />
              <AccidentPieChart data={causeData} title="Accident Causes" />
            </div>
          </div>

          {/* Data Table */}
          <DataTable data={filtered} />

          {/* Awareness Section */}
          <AwarenessSection />
        </main>
      </div>
    </div>
  );
}
