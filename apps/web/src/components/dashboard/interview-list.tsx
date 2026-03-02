import { cn } from "@/lib/utils";
import { ChevronRight, ExternalLink } from "lucide-react";

interface InterviewRecord {
  role: string;
  company: string;
  stages: {
    label: string;
    status: "pending" | "current" | "completed";
  }[];
}

const exampleInterviews: InterviewRecord[] = [
  {
    role: "Senior React Developer",
    company: "SaaSify",
    stages: [
      { label: "Screening", status: "completed" },
      { label: "Phone", status: "completed" },
      { label: "Technical", status: "current" },
      { label: "Final", status: "pending" },
    ],
  },
  {
    role: "Frontend Engineer",
    company: "Streamline",
    stages: [
      { label: "Screening", status: "completed" },
      { label: "Technical", status: "current" },
      { label: "Culture", status: "pending" },
    ],
  },
];

export function InterviewList() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold tracking-tight">Active Interview Funnels</h2>
        <button className="text-sm font-semibold text-primary inline-flex items-center gap-1 hover:underline">
          View all <ChevronRight size={14} />
        </button>
      </div>

      <div className="space-y-4">
        {exampleInterviews.map((interview, idx) => (
          <div
            key={idx}
            className="p-6 rounded-2xl bg-card/40 border border-white/5 space-y-4 hover:border-primary/20 transition-all"
          >
            <div className="flex justify-between items-start">
              <div>
                <h3 className="font-bold text-lg">{interview.role}</h3>
                <p className="text-sm text-muted-foreground">{interview.company}</p>
              </div>
              <button className="p-2 rounded-lg hover:bg-muted transition-colors text-muted-foreground">
                <ExternalLink size={18} />
              </button>
            </div>

            <div className="flex gap-2">
              {interview.stages.map((stage, sIdx) => (
                <div
                  key={sIdx}
                  className="flex-1 space-y-2 group"
                >
                  <div className="flex justify-between items-baseline mb-1">
                    <span className={cn("text-[10px] uppercase tracking-widest font-bold", stage.status === "current" ? "text-primary" : "text-muted-foreground/60")}>{stage.label}</span>
                  </div>
                  <div
                    className={cn(
                      "h-2 rounded-full transition-all duration-500 relative overflow-hidden",
                      stage.status === "completed" ? "bg-primary" : stage.status === "current" ? "bg-primary/20" : "bg-muted/40",
                    )}
                  >
                    {stage.status === "current" && <div className="absolute inset-0 bg-primary/40 animate-[pulse_2s_infinite] rounded-full" />}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
