import { motion } from "framer-motion";
import { Thermometer, Clock, Leaf, Info } from "lucide-react";
import type { TeaVariety } from "@/lib/tea-data";
import { parseTimeToSeconds } from "@/lib/tea-data";
import { SteepTimer } from "@/components/steep-timer";

export function BrewingCard({ variety }: { variety: TeaVariety }) {
  const timerSeconds = parseTimeToSeconds(variety.time);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20, filter: "blur(8px)" }}
      animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      exit={{ opacity: 0, y: -20, filter: "blur(8px)" }}
      transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
      className="w-full"
    >
      <div className="glass-card rounded-2xl overflow-hidden relative">
        <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-bl-full -z-10" />
        <div className="absolute bottom-0 left-0 w-24 h-24 bg-secondary/10 rounded-tr-full -z-10" />
        
        <div className="p-8 sm:p-10">
          <div className="text-center mb-10">
            <h3 className="font-display text-4xl font-medium text-foreground tracking-tight mb-2">
              {variety.name}
            </h3>
            <div className="h-0.5 w-12 bg-primary/40 mx-auto rounded-full" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 mb-8">
            <StatItem 
              icon={<Thermometer className="w-5 h-5 text-primary" />} 
              label="Temperature" 
              value={`${variety.tempF}°F`} 
              subValue={`${variety.tempC}°C`} 
            />
            <StatItem 
              icon={<Clock className="w-5 h-5 text-primary" />} 
              label="Steep Time" 
              value={variety.time} 
            />
            <StatItem 
              icon={<Leaf className="w-5 h-5 text-primary" />} 
              label="Amount" 
              value={variety.amount} 
              subValue="per 8oz cup"
            />
          </div>

          <div className="border border-border/60 rounded-xl p-6 mb-6 flex flex-col items-center gap-2">
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-3">
              Steep Timer
            </h4>
            <SteepTimer initialSeconds={timerSeconds} />
          </div>

          <div className="bg-primary/5 border border-primary/10 rounded-xl p-6 relative">
            <div className="absolute -top-3 -left-3 bg-card rounded-full p-1.5 shadow-sm border border-border">
              <Info className="w-4 h-4 text-primary" />
            </div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-muted-foreground mb-2">
              Tasting Notes & Tips
            </h4>
            <p className="text-foreground/90 leading-relaxed text-balance">
              {variety.notes}
            </p>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function StatItem({ 
  icon, 
  label, 
  value, 
  subValue 
}: { 
  icon: React.ReactNode; 
  label: string; 
  value: string; 
  subValue?: string; 
}) {
  return (
    <div className="flex flex-col items-center p-4 rounded-xl hover:bg-black/[0.02] dark:hover:bg-white/[0.02] transition-colors duration-300">
      <div className="p-3 bg-white dark:bg-black/20 rounded-full shadow-sm shadow-black/5 border border-black/5 mb-3">
        {icon}
      </div>
      <span className="text-sm font-medium text-muted-foreground mb-1">{label}</span>
      <span className="text-lg font-semibold text-foreground">{value}</span>
      {subValue && (
        <span className="text-xs text-muted-foreground mt-0.5">{subValue}</span>
      )}
    </div>
  );
}
