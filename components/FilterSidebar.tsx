import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Filter, RotateCcw } from "lucide-react";

interface FilterSidebarProps {
  locations: string[];
  severities: string[];
  selectedLocation: string;
  selectedSeverity: string;
  onLocationChange: (val: string) => void;
  onSeverityChange: (val: string) => void;
  onReset: () => void;
}

export function FilterSidebar({
  locations,
  severities,
  selectedLocation,
  selectedSeverity,
  onLocationChange,
  onSeverityChange,
  onReset,
}: FilterSidebarProps) {
  return (
    <aside className="w-full space-y-6 rounded-lg border border-border bg-card p-5 lg:w-64 lg:shrink-0">
      <div className="flex items-center gap-2 text-sm font-semibold text-card-foreground">
        <Filter className="h-4 w-4 text-primary" />
        Filters
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Location</Label>
        <Select value={selectedLocation} onValueChange={onLocationChange}>
          <SelectTrigger className="h-9 text-xs">
            <SelectValue placeholder="All Locations" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Locations</SelectItem>
            {locations.map((loc) => (
              <SelectItem key={loc} value={loc}>{loc}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <Label className="text-xs text-muted-foreground">Severity</Label>
        <Select value={selectedSeverity} onValueChange={onSeverityChange}>
          <SelectTrigger className="h-9 text-xs">
            <SelectValue placeholder="All Severities" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All Severities</SelectItem>
            {severities.map((sev) => (
              <SelectItem key={sev} value={sev}>{sev}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button variant="outline" size="sm" className="w-full text-xs" onClick={onReset}>
        <RotateCcw className="mr-1.5 h-3 w-3" />
        Reset Filters
      </Button>
    </aside>
  );
}
