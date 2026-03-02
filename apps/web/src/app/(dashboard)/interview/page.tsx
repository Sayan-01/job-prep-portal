"use client";

import { useState } from "react";
import { MessageSquare, Sparkles, Send, Zap, BookOpen, Layers, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function InterviewGenerator() {
  const [level, setLevel] = useState("mid");
  const [focus, setFocus] = useState(["technical"]);
  const [jd, setJd] = useState("");
  const [isGenerating, setIsGenerating] = useState(false);

  const toggleFocus = (f: string) => {
    setFocus((prev) => (prev.includes(f) ? prev.filter((x) => x !== f) : [...prev, f]));
  };

  const handleGenerate = async () => {
    setIsGenerating(true);
    await new Promise((r) => setTimeout(r, 2000)); // Mocking API
    setIsGenerating(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-black tracking-tighter">AI Interview Prep</h1>
        <p className="text-muted-foreground font-medium max-w-xl mx-auto">Generate custom interview question sets and answers based on specific job descriptions.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Left Side: Configuration */}
        <div className="md:col-span-1 space-y-6">
          <div className="p-6 rounded-3xl bg-card border border-white/5 space-y-8">
            {/* Target Level */}
            <div className="space-y-4">
              <label className="text-sm font-black uppercase tracking-wider text-muted-foreground">Target Level</label>
              <div className="flex flex-col gap-2">
                {["junior", "mid", "senior", "executive"].map((l) => (
                  <button
                    key={l}
                    onClick={() => setLevel(l)}
                    className={cn(
                      "w-full text-left px-4 py-3 rounded-xl border-2 transition-all font-bold capitalize text-sm",
                      level === l ? "border-primary bg-primary/5 text-primary" : "border-transparent bg-muted/30 hover:bg-muted/50",
                    )}
                  >
                    {l}
                  </button>
                ))}
              </div>
            </div>

            {/* Focus Areas */}
            <div className="space-y-4">
              <label className="text-sm font-black uppercase tracking-wider text-muted-foreground">Focus Areas</label>
              <div className="flex flex-wrap gap-2">
                {["technical", "behavioral", "scenario"].map((f) => (
                  <button
                    key={f}
                    onClick={() => toggleFocus(f)}
                    className={cn(
                      "px-4 py-2 rounded-xl border transition-all font-bold capitalize text-xs",
                      focus.includes(f) ? "border-primary bg-primary/10 text-primary" : "border-white/5 bg-muted/20 hover:bg-muted/40",
                    )}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="p-6 rounded-3xl bg-primary/5 border border-primary/20 space-y-4">
            <div className="flex items-center gap-2 font-black text-xs text-primary uppercase tracking-widest">
              <Layers size={14} /> AI Context
            </div>
            <p className="text-xs text-muted-foreground font-medium">Our AI analyzes the job description to extract core competencies and hidden performance indicators.</p>
          </div>
        </div>

        {/* Right Side: JD Input & Submit */}
        <div className="md:col-span-2 space-y-6 flex flex-col">
          <div className="space-y-4 flex flex-col flex-1">
            <label className="text-sm font-black uppercase tracking-wider text-muted-foreground ml-1">Job Description or Task</label>
            <textarea
              value={jd}
              onChange={(e) => setJd(e.target.value)}
              placeholder="Paste the job description or specific interview tasks..."
              className="flex-1 min-h-[400px] bg-card border border-white/5 rounded-3xl p-6 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none shadow-sm shadow-black/20"
            />
          </div>

          <button
            disabled={!jd || isGenerating}
            onClick={handleGenerate}
            className="w-full bg-primary text-primary-foreground font-black py-4 px-8 rounded-2xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 text-lg shadow-xl shadow-primary/20"
          >
            {isGenerating ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Analyzing & Generating...
              </>
            ) : (
              <>
                <MessageSquare
                  size={20}
                  className="fill-current"
                />
                Generate Practice Set
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
