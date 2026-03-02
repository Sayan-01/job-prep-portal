"use client";

import { useState } from "react";
import { Upload, FileText, Send, Zap, Sparkles, CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

export default function ResumeMatchPage() {
  const [file, setFile] = useState<File | null>(null);
  const [jd, setJd] = useState("");
  const [isMatching, setIsMatching] = useState(false);

  const handleMatch = async () => {
    setIsMatching(true);
    // Simulation of API call
    await new Promise((r) => setTimeout(r, 2000));
    setIsMatching(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12">
      <div className="space-y-4 text-center">
        <h1 className="text-4xl font-black tracking-tighter">AI Resume Matcher</h1>
        <p className="text-muted-foreground font-medium max-w-xl mx-auto">Upload your resume and the target job description to get an instant match score and optimization tips.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {/* Upload Section */}
        <div className="space-y-4">
          <label className="text-sm font-black uppercase tracking-wider text-muted-foreground ml-1">1. Your Resume</label>
          <div
            className={cn(
              "border-2 border-dashed rounded-3xl p-10 flex flex-col items-center justify-center gap-4 transition-all duration-300",
              file ? "border-primary/50 bg-primary/5 shadow-xl shadow-primary/10" : "hover:border-primary/20 hover:bg-muted/50",
            )}
          >
            <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-colors", file ? "bg-primary text-primary-foreground" : "bg-muted text-muted-foreground")}>
              <Upload size={32} />
            </div>
            <div className="text-center">
              <p className="font-bold">{file ? file.name : "Choose a file or drag & drop"}</p>
              <p className="text-xs text-muted-foreground mt-1">PDF, DOCX up to 10MB</p>
            </div>
            <input
              type="file"
              className="hidden"
              id="resume-upload"
              onChange={(e) => setFile(e.target.files?.[0] || null)}
            />
            <label
              htmlFor="resume-upload"
              className="mt-2 bg-muted hover:bg-muted/80 px-6 py-2.5 rounded-xl text-sm font-black cursor-pointer transition-all"
            >
              {file ? "Change File" : "Select File"}
            </label>
          </div>

          <div className="p-4 rounded-2xl bg-card border border-white/5 space-y-3">
            <h3 className="text-xs font-black uppercase text-muted-foreground">Optimization Tips</h3>
            <ul className="space-y-2">
              <li className="flex gap-2 text-xs font-medium text-muted-foreground">
                <CheckCircle2
                  size={14}
                  className="text-primary"
                />{" "}
                Use standard fonts for ATS compatibility.
              </li>
              <li className="flex gap-2 text-xs font-medium text-muted-foreground">
                <CheckCircle2
                  size={14}
                  className="text-primary"
                />{" "}
                Focus on quantitative achievements.
              </li>
            </ul>
          </div>
        </div>

        {/* JD Section */}
        <div className="space-y-4 flex flex-col">
          <label className="text-sm font-black uppercase tracking-wider text-muted-foreground ml-1">2. Job Description</label>
          <textarea
            value={jd}
            onChange={(e) => setJd(e.target.value)}
            placeholder="Paste the target job description here..."
            className="flex-1 min-h-[300px] bg-card border border-white/5 rounded-3xl p-6 text-sm font-medium outline-none focus:ring-2 focus:ring-primary/20 transition-all resize-none shadow-sm shadow-black/20"
          />
          <button
            disabled={!file || !jd || isMatching}
            onClick={handleMatch}
            className="mt-4 w-full bg-primary text-primary-foreground font-black py-4 px-8 rounded-2xl hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-3 text-lg shadow-xl shadow-primary/20"
          >
            {isMatching ? (
              <>
                <div className="w-5 h-5 border-2 border-white/20 border-t-white rounded-full animate-spin" />
                Matching Resume...
              </>
            ) : (
              <>
                <Zap
                  size={20}
                  className="fill-current"
                />
                Match with AI
              </>
            )}
          </button>
        </div>
      </div>

      {/* Footer Info */}
      <div className="pt-8 flex items-center justify-center gap-8 border-t border-white/5 grayscale opacity-50">
        <div className="flex items-center gap-2 font-black tracking-tighter text-xl italic text-muted-foreground">
          <Sparkles className="fill-primary text-primary" /> G-FLASH AI
        </div>
        <div className="w-px h-6 bg-border" />
        <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest">Enterprise Ready Efficiency</div>
      </div>
    </div>
  );
}
