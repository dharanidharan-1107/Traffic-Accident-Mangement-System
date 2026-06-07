import { motion } from "framer-motion";
import { ShieldAlert, Eye, Beer, Smartphone, CloudRain, Gauge, Siren, HeartPulse } from "lucide-react";

const tips = [
  {
    icon: Gauge,
    title: "Obey Speed Limits",
    desc: "Over-speeding is the #1 cause of fatal accidents. Always follow posted speed limits, especially in school zones and residential areas.",
    stat: "30% of accidents",
    color: "danger",
  },
  {
    icon: Smartphone,
    title: "Put the Phone Down",
    desc: "Texting while driving increases crash risk by 23x. Use hands-free devices or pull over to take important calls.",
    stat: "1 in 4 crashes",
    color: "warning",
  },
  {
    icon: Beer,
    title: "Never Drink & Drive",
    desc: "Alcohol impairs reaction time, vision, and judgment. Always designate a sober driver or use ride-sharing services.",
    stat: "28% of fatalities",
    color: "danger",
  },
  {
    icon: Eye,
    title: "Always Wear Seat Belts",
    desc: "Seat belts reduce the risk of death by 45% for front-seat passengers. Buckle up every trip, every time.",
    stat: "Saves 15,000+ lives/yr",
    color: "success",
  },
  {
    icon: CloudRain,
    title: "Drive Carefully in Rain",
    desc: "Wet roads double stopping distance. Reduce speed by at least 30%, increase following distance, and avoid sudden braking.",
    stat: "21% of crashes",
    color: "primary",
  },
  {
    icon: Siren,
    title: "Stop at Red Lights",
    desc: "Running red lights causes over 800 deaths per year. Always stop at red signals — no shortcut is worth a life.",
    stat: "800+ deaths/year",
    color: "danger",
  },
  {
    icon: HeartPulse,
    title: "Don't Drive When Tired",
    desc: "Drowsy driving is as dangerous as drunk driving. Take breaks every 2 hours on long drives. Rest when you feel tired.",
    stat: "100,000 crashes/yr",
    color: "warning",
  },
  {
    icon: ShieldAlert,
    title: "Wear Helmet & Safety Gear",
    desc: "Helmets reduce motorcycle fatality risk by 37%. Always wear proper safety gear — it's your last line of defense.",
    stat: "37% less fatalities",
    color: "success",
  },
];

const colorMap: Record<string, { bg: string; text: string; border: string }> = {
  danger: { bg: "bg-danger/10", text: "text-danger", border: "border-danger/20" },
  warning: { bg: "bg-warning/10", text: "text-amber-600", border: "border-warning/20" },
  success: { bg: "bg-success/10", text: "text-success", border: "border-success/20" },
  primary: { bg: "bg-primary/10", text: "text-primary", border: "border-primary/20" },
};

export function AwarenessSection() {
  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10">
          <ShieldAlert className="h-5 w-5 text-primary" />
        </div>
        <div>
          <h2 className="text-lg font-bold text-foreground">Road Safety Awareness</h2>
          <p className="text-xs text-muted-foreground">Data-driven safety tips based on accident patterns</p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {tips.map((tip, i) => {
          const c = colorMap[tip.color];
          return (
            <motion.div
              key={tip.title}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: i * 0.05 }}
              className={`group rounded-lg border bg-card p-5 transition-shadow hover:shadow-md ${c.border}`}
            >
              <div className="mb-3 flex items-center justify-between">
                <div className={`flex h-9 w-9 items-center justify-center rounded-lg ${c.bg}`}>
                  <tip.icon className={`h-4 w-4 ${c.text}`} />
                </div>
                <span className={`rounded-md px-2 py-0.5 text-[10px] font-bold font-mono-data ${c.bg} ${c.text}`}>
                  {tip.stat}
                </span>
              </div>
              <h3 className="mb-1.5 text-sm font-semibold text-card-foreground">{tip.title}</h3>
              <p className="text-xs leading-relaxed text-muted-foreground">{tip.desc}</p>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
