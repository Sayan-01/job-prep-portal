import { Zap, Mail, Lock, User, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function RegisterPage() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      {/* Background Decor */}
      <div className="absolute top-24 -right-24 w-96 h-96 bg-primary/20 rounded-full blur-[120px] animate-pulse" />
      <div className="absolute top-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse delay-500" />

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative">
        <div className="space-y-8 text-center lg:text-left pr-12">
          <div className="w-16 h-16 bg-primary rounded-3xl flex items-center justify-center shadow-2xl shadow-primary/20 mb-8 mx-auto lg:mx-0">
            <Zap
              className="text-white fill-white"
              size={32}
            />
          </div>
          <div>
            <h1 className="text-6xl font-black tracking-tighter leading-tight">
              Elevate your <span className="text-primary italic">career</span> to the next orbit.
            </h1>
            <p className="text-xl text-muted-foreground font-medium mt-4">Join 10,000+ professionals using AI-powered optimization to land their dream jobs.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {["89% Match accuracy", "ATS optimized templates", "Detailed AI feedback", "Practice with custom sets"].map((feat) => (
              <div
                key={feat}
                className="flex items-center gap-3 font-bold text-sm text-foreground/80"
              >
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                  <CheckCircle2 size={16} />
                </div>
                {feat}
              </div>
            ))}
          </div>
        </div>

        <div className="w-full max-w-md mx-auto space-y-8">
          <div className="p-8 lg:p-10 rounded-[40px] bg-card border border-white/5 space-y-6 shadow-2xl shadow-black/40 relative">
            <div className="text-center space-y-2 mb-4">
              <h2 className="text-3xl font-black tracking-tighter">Get started for free</h2>
              <p className="text-muted-foreground font-bold text-sm">No credit card required</p>
            </div>

            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Full Name</label>
                <div className="relative">
                  <User
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="text"
                    placeholder="Jake Richards"
                    className="w-full bg-muted/40 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
                <div className="relative">
                  <Mail
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="email"
                    placeholder="jake.r@example.com"
                    className="w-full bg-muted/40 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Password</label>
                <div className="relative">
                  <Lock
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                    size={18}
                  />
                  <input
                    type="password"
                    placeholder="At least 8 characters"
                    className="w-full bg-muted/40 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium"
                  />
                </div>
              </div>
            </div>

            <button className="w-full bg-primary text-primary-foreground font-black py-4 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 text-lg shadow-xl shadow-primary/20 group">
              Create Account{" "}
              <Zap
                size={18}
                className="transition-transform group-hover:scale-125 group-hover:fill-current"
              />
            </button>

            <p className="text-center text-sm font-medium text-muted-foreground">
              Already have an account?{" "}
              <Link
                href="/login"
                className="text-primary font-black hover:underline underline-offset-4"
              >
                Sign in here
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
