import { StatsCard } from "@/components/dashboard/stats-card";
import { Zap, CreditCard, Clock, History, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

export default function UsagePage() {
  const usageData = [
    { label: "Resume Matches", used: 3, limit: 10, variant: "primary" },
    { label: "Interview Sets", used: 2, limit: 5, variant: "default" },
    { label: "ATS Enhancer", used: 1, limit: 3, variant: "default" },
  ];

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black tracking-tighter">Usage & Limits</h1>
          <p className="text-muted-foreground font-medium mt-1">Track your monthly AI resource consumption.</p>
        </div>
        <button className="bg-primary text-primary-foreground font-black px-6 py-3 rounded-2xl flex items-center gap-2 hover:opacity-90 shadow-xl shadow-primary/20">
          Upgrade to Pro{" "}
          <Zap
            size={16}
            className="fill-current"
          />
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {usageData.map((item) => (
          <div
            key={item.label}
            className="p-6 rounded-3xl bg-card border border-white/5 space-y-4"
          >
            <div className="flex items-center justify-between">
              <span className="text-xs font-black uppercase tracking-widest text-muted-foreground">{item.label}</span>
              <span className="text-sm font-bold">
                {item.used} / {item.limit}
              </span>
            </div>
            <div className="h-2 w-full bg-muted/40 rounded-full overflow-hidden">
              <div
                className={cn("h-full rounded-full transition-all duration-1000 bg-primary", item.used / item.limit > 0.8 ? "bg-amber-400" : "")}
                style={{ width: `${(item.used / item.limit) * 100}%` }}
              />
            </div>
            <p className="text-[10px] font-bold text-muted-foreground uppercase opacity-60">Resets in 12 days</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Billing Summary */}
        <div className="p-8 rounded-[40px] bg-card border border-white/5 space-y-6 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
              <CreditCard
                size={14}
                className="text-primary"
              />{" "}
              Active Plan
            </h3>
            <p className="text-4xl font-black tracking-tighter">Free Starter</p>
            <p className="text-muted-foreground font-medium">Standard features with monthly caps on AI generation.</p>
          </div>
          <div className="pt-6 border-t border-white/5">
            <button className="text-sm font-black text-primary hover:underline flex items-center gap-1">
              Manage Billing Details <ChevronRight size={14} />
            </button>
          </div>
        </div>

        {/* Token Usage History */}
        <div className="p-8 rounded-[40px] bg-card border border-white/5 space-y-6">
          <h3 className="text-sm font-black uppercase tracking-widest text-muted-foreground flex items-center gap-2">
            <History
              size={14}
              className="text-primary"
            />{" "}
            Recent AI Activity
          </h3>
          <div className="space-y-4">
            {[
              { action: "Resume Match", date: "Today, 2:14 PM", tokens: "420" },
              { action: "Question Gen", date: "Yesterday, 11:05 AM", tokens: "890" },
              { action: "Initial Sync", date: "Feb 28, 9:20 PM", tokens: "1.2k" },
            ].map((log, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between py-2 border-b border-white/5 last:border-0 border-dashed"
              >
                <div>
                  <p className="text-sm font-bold">{log.action}</p>
                  <p className="text-[10px] text-muted-foreground font-black uppercase">{log.date}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-primary">{log.tokens} tkns</p>
                  <p className="text-[10px] text-muted-foreground font-medium">G-FLASH 2.0</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
