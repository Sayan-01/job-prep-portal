import Link from "next/link";
import { Zap, Sparkles, ChevronRight, CheckCircle2, Globe, Shield, Cpu } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <nav className="h-20 border-b border-white/5 flex items-center justify-between px-8 bg-background/50 backdrop-blur-xl sticky top-0 z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center">
            <Zap
              className="text-white fill-white"
              size={24}
            />
          </div>
          <span className="text-xl font-black tracking-tighter">ANTIGRAVITY</span>
        </div>
        <div className="hidden md:flex items-center gap-8 text-sm font-bold text-muted-foreground uppercase tracking-wider">
          <Link
            href="#"
            className="hover:text-primary transition-colors"
          >
            Features
          </Link>
          <Link
            href="#"
            className="hover:text-primary transition-colors"
          >
            Enterprise
          </Link>
          <Link
            href="#"
            className="hover:text-primary transition-colors"
          >
            Insights
          </Link>
          <Link
            href="#"
            className="hover:text-primary transition-colors"
          >
            Pricing
          </Link>
        </div>
        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-sm font-bold hover:text-primary transition-colors"
          >
            Sign In
          </Link>
          <Link
            href="/register"
            className="bg-primary text-primary-foreground text-sm font-black px-6 py-2.5 rounded-xl hover:opacity-90 shadow-xl shadow-primary/20 transition-all"
          >
            Get Pro
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1">
        <section className="relative pt-24 pb-32 px-8 overflow-hidden">
          {/* Background Mesh */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[600px] bg-primary/20 rounded-full blur-[120px] -z-10 opacity-30" />

          <div className="max-w-5xl mx-auto text-center space-y-8">
            <div className="inline-flex items-center gap-2 bg-primary/10 text-primary border border-primary/20 px-4 py-2 rounded-full text-xs font-black uppercase tracking-widest animate-bounce">
              <Sparkles size={14} /> New: Gemini 2.0 Integration
            </div>
            <h1 className="text-7xl lg:text-8xl font-black tracking-tighter leading-[0.9]">
              Zero Gravity <br />
              <span className="text-primary italic">Career</span> Propulsion.
            </h1>
            <p className="text-xl text-muted-foreground font-medium max-w-2xl mx-auto">
              The world's most advanced AI-powered job portal. Optimize your resume, master interviews, and land elite roles with proprietary career intelligence.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 paddingTop-4">
              <Link
                href="/dashboard"
                className="w-full sm:w-auto bg-primary text-primary-foreground text-lg font-black px-10 py-5 rounded-2xl hover:scale-105 active:scale-95 shadow-2xl shadow-primary/20 transition-all flex items-center justify-center gap-3"
              >
                Enter Dashboard <ChevronRight size={20} />
              </Link>
              <button className="w-full sm:w-auto bg-card border border-white/5 text-lg font-black px-10 py-5 rounded-2xl hover:bg-muted transition-all">Watch Demo</button>
            </div>

            {/* Stats Bar */}
            <div className="pt-24 grid grid-cols-1 sm:grid-cols-3 gap-12 border-t border-white/5">
              {[
                { label: "Success Rate", val: "94%", detail: "Hiring Match" },
                { label: "Active Jobs", val: "12k+", detail: "Elite Partners" },
                { label: "AI Accuracy", val: "99.2%", detail: "Industry Leading" },
              ].map((s) => (
                <div
                  key={s.label}
                  className="space-y-1"
                >
                  <p className="text-4xl font-black tracking-tighter">{s.val}</p>
                  <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">{s.label}</p>
                  <p className="text-[10px] text-primary font-bold">{s.detail}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Feature Grid */}
        <section className="py-32 px-8 bg-zinc-900/40 relative">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { title: "ATS Optimizer", desc: "Automated resume restructuring for 99% ATS compatibility.", icon: Shield },
              { title: "Smart Matching", desc: "Deep semantic analysis between you and role requirements.", icon: Globe },
              { title: "Proprietary AI", desc: "Built on custom trained career-focused LLM pipelines.", icon: Cpu },
            ].map((f) => (
              <div
                key={f.title}
                className="p-10 rounded-[40px] bg-card border border-white/5 space-y-4 hover:border-primary/20 transition-all group"
              >
                <div className="w-14 h-14 bg-muted/50 rounded-2xl flex items-center justify-center group-hover:bg-primary/10 group-hover:text-primary transition-colors">
                  <f.icon size={28} />
                </div>
                <h3 className="text-2xl font-black tracking-tight">{f.title}</h3>
                <p className="text-muted-foreground font-medium">{f.desc}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:row justify-between items-center gap-6">
          <div className="flex items-center gap-2 grayscale opacity-50">
            <div className="w-6 h-6 bg-foreground rounded-lg flex items-center justify-center">
              <Zap
                className="text-background fill-background"
                size={14}
              />
            </div>
            <span className="text-sm font-black tracking-tighter">ANTIGRAVITY</span>
          </div>
          <div className="flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground/60">
            <Link
              href="#"
              className="hover:text-foreground"
            >
              Privacy
            </Link>
            <Link
              href="#"
              className="hover:text-foreground"
            >
              Terms
            </Link>
            <Link
              href="#"
              className="hover:text-foreground"
            >
              API Docs
            </Link>
            <Link
              href="#"
              className="hover:text-foreground"
            >
              Status
            </Link>
          </div>
          <p className="text-[10px] font-bold text-muted-foreground/40 italic">© 2026 ANTIGRAVITY PROJECT. ALL SYSTEMS GO.</p>
        </div>
      </footer>
    </div>
  );
}
