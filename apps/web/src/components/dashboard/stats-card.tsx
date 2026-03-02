import { cn } from "@/lib/utils";
import { LucideIcon } from "lucide-react";

interface StatsCardProps {
  label: string;
  value: string | number;
  subtitle?: string;
  icon?: LucideIcon;
  variant?: "default" | "primary" | "secondary";
  className?: string;
}

export function StatsCard({ label, value, subtitle, variant = "default", className }: StatsCardProps) {
  return (
    <div
      className={cn(
        "p-5 rounded-2xl border transition-all duration-300 hover:shadow-lg hover:shadow-primary/5 group relative overflow-hidden",
        variant === "primary" ? "bg-primary/5 border-primary/20" : "bg-card/50",
        className,
      )}
    >
      <div className="flex flex-col gap-1">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-wider">{label}</p>
        <div className="flex items-baseline gap-2">
          <h3 className="text-3xl font-bold tracking-tight">{value}</h3>
          {variant === "primary" && <span className="text-xs font-semibold text-primary">↑ 12%</span>}
        </div>
        {subtitle && <p className="text-xs text-muted-foreground mt-1">{subtitle}</p>}
      </div>

      {/* Decorative background pulse */}
      <div className="absolute -right-4 -top-4 w-16 h-16 bg-primary/10 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-500" />
    </div>
  );
}
