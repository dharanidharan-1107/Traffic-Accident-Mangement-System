import { AccidentRecord } from "@/data/accidentData";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

interface DataTableProps {
  data: AccidentRecord[];
}

const severityVariant: Record<string, string> = {
  High: "bg-danger/10 text-danger border-danger/20",
  Medium: "bg-warning/10 text-amber-700 border-warning/20",
  Low: "bg-success/10 text-success border-success/20",
};

export function DataTable({ data }: DataTableProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.3 }}
      className="overflow-hidden rounded-lg border border-border bg-card"
    >
      <div className="p-5 pb-3">
        <h3 className="text-sm font-semibold text-card-foreground">Recent Accident Records</h3>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-xs">
          <thead>
            <tr className="border-t border-border bg-muted/50">
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Date</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Time</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Location</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Vehicle</th>
              <th className="px-4 py-2.5 text-left font-medium text-muted-foreground">Cause</th>
              <th className="px-4 py-2.5 text-right font-medium text-muted-foreground">Injuries</th>
              <th className="px-4 py-2.5 text-center font-medium text-muted-foreground">Severity</th>
            </tr>
          </thead>
          <tbody>
            {data.slice(0, 10).map((row) => (
              <tr key={row.id} className="border-t border-border hover:bg-muted/30 transition-colors">
                <td className="px-4 py-2.5 font-mono-data">{row.date}</td>
                <td className="px-4 py-2.5 font-mono-data">{row.time}</td>
                <td className="px-4 py-2.5">{row.location}</td>
                <td className="px-4 py-2.5">{row.vehicleType}</td>
                <td className="px-4 py-2.5">{row.cause}</td>
                <td className="px-4 py-2.5 text-right font-mono-data">{row.injuries}</td>
                <td className="px-4 py-2.5 text-center">
                  <span className={`inline-flex items-center rounded-md border px-2 py-0.5 text-[10px] font-semibold ${severityVariant[row.severity]}`}>
                    {row.severity}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </motion.div>
  );
}
