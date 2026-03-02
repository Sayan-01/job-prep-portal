import { StatsCard } from "@/components/dashboard/stats-card";
import { ScoreGauge } from "@/components/dashboard/score-gauge";
import { InterviewList } from "@/components/dashboard/interview-list";
import { ProfileSidebar } from "@/components/dashboard/profile-sidebar";
import { Sparkles, Target, Zap, TrendingUp } from "lucide-react";

import { PerformanceChart } from "@/components/dashboard/performance-chart";

export default function DashboardPage() {
  return (
    <div className="flex flex-col lg:flex-row gap-8 items-start">
      {/* Sidebar Content */}
      <ProfileSidebar />

      {/* Main Dashboard Content */}
      <div className="flex-1 space-y-8 min-w-0">
        <section className="space-y-6">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black tracking-tighter">Candidate Overview</h1>
            <div className="flex gap-2">
              <button className="bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-xl text-xs font-black uppercase tracking-wider hover:bg-primary/20 transition-all flex items-center gap-2">
                <Sparkles size={14} /> AI Optimization
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <StatsCard
              label="Ability Test"
              value="91%"
              subtitle="Technical Accuracy"
              variant="primary"
            />
            <StatsCard
              label="Availability"
              value="90% "
              subtitle="Remote Preference"
            />
            <StatsCard
              label="Leadership"
              value="87%"
              subtitle="Strong Potential"
            />
            <StatsCard
              label="Communication"
              value="61%"
              subtitle="Needs Work"
            />
          </div>
        </section>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
          <ScoreGauge
            score={86}
            label="Overall Match Score"
            className="xl:col-span-1"
          />

          <div className="xl:col-span-2 p-8 rounded-3xl bg-card border border-white/5 space-y-6 flex flex-col justify-center relative overflow-hidden group">
            <div>
              <h3 className="text-sm font-black uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <TrendingUp
                  size={14}
                  className="text-primary"
                />{" "}
                Performance History
              </h3>
              <PerformanceChart />
            </div>

            <div className="grid grid-cols-2 gap-4 mt-2">
              <div className="p-4 rounded-2xl bg-muted/30 border border-white/5">
                <p className="text-xs font-black text-muted-foreground uppercase flex items-center gap-1">
                  <Target size={12} /> Target Salary
                </p>
                <p className="text-xl font-black">$160k - $220k</p>
              </div>
              <div className="p-4 rounded-2xl bg-muted/30 border border-white/5">
                <p className="text-xs font-black text-muted-foreground uppercase flex items-center gap-1">
                  <Zap size={12} /> Optimization Rank
                </p>
                <p className="text-xl font-black">Elite Class</p>
              </div>
            </div>
          </div>
        </div>

        <section className="p-8 rounded-3xl bg-card border border-white/5">
          <InterviewList />
        </section>
      </div>
    </div>
  );
}
