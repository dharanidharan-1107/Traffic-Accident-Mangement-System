import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from "recharts";
import { motion } from "framer-motion";

const COLORS = [
  "hsl(var(--chart-red))",
  "hsl(var(--chart-blue))",
  "hsl(var(--chart-amber))",
  "hsl(var(--chart-green))",
  "hsl(var(--chart-purple))",
  "hsl(var(--chart-cyan))",
];

interface AccidentPieChartProps {
  data: { name: string; value: number }[];
  title: string;
}

export function AccidentPieChart({ data, title }: AccidentPieChartProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: 0.2 }}
      className="rounded-lg border border-border bg-card p-5"
    >
      <h3 className="mb-4 text-sm font-semibold text-card-foreground">{title}</h3>
      <ResponsiveContainer width="100%" height={280}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={90}
            paddingAngle={2}
            dataKey="value"
            animationDuration={300}
          >
            {data.map((_, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip
            contentStyle={{
              backgroundColor: "hsl(var(--card))",
              border: "1px solid hsl(var(--border))",
              borderRadius: "8px",
              fontSize: 12,
              fontFamily: "Source Code Pro, monospace",
            }}
          />
          <Legend
            wrapperStyle={{ fontSize: 11, fontFamily: "Inter, sans-serif" }}
          />
        </PieChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
