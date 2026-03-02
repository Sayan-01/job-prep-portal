"use client";

import { Zap, Sparkles, Mail, Lock, Loader2 } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { apiRequest } from "@/lib/api";
import { motion, AnimatePresence } from "framer-motion";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API_URL}/api/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || "Invalid email or password");
      }

      const data = await response.json();

      // Save token to localStorage
      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      toast.success("Welcome back!", {
        description: `Logged in as ${data.user.name}`,
      });

      // Redirect to dashboard
      console.log(data);
      router.push("/dashboard");
    } catch (error: any) {
      toast.error("Login failed", {
        description: error.message || "Invalid email or password",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-background relative overflow-hidden">
      <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-[100px] animate-pulse" />
      <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-indigo-500/10 rounded-full blur-[100px] animate-pulse delay-1000" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md space-y-8 relative"
      >
        <div className="text-center space-y-2">
          <motion.div
            initial={{ scale: 0.8 }}
            animate={{ scale: 1 }}
            className="w-12 h-12 bg-primary rounded-2xl flex items-center justify-center mx-auto shadow-xl shadow-primary/20 mb-6"
          >
            <Zap
              className="text-white fill-white"
              size={28}
            />
          </motion.div>
          <h1 className="text-4xl font-black tracking-tighter">Welcome back</h1>
          <p className="text-muted-foreground font-medium">Log in to your Antigravity account</p>
        </div>

        <div className="p-8 rounded-3xl bg-card border border-white/5 space-y-6 shadow-2xl shadow-black/40">
          <form
            onSubmit={handleLogin}
            className="space-y-4"
          >
            <div className="space-y-2">
              <label className="text-xs font-black uppercase tracking-widest text-muted-foreground ml-1">Email Address</label>
              <div className="relative">
                <Mail
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <input
                  type="email"
                  placeholder="name@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-muted/30 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-xs font-black uppercase tracking-widest text-muted-foreground">Password</label>
                <button
                  type="button"
                  className="text-xs font-bold text-primary hover:underline"
                >
                  Forgot?
                </button>
              </div>
              <div className="relative">
                <Lock
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground"
                  size={18}
                />
                <input
                  type="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  disabled={isLoading}
                  className="w-full bg-muted/30 border border-white/5 rounded-2xl py-3.5 pl-12 pr-4 outline-none focus:ring-2 focus:ring-primary/20 transition-all text-sm font-medium disabled:opacity-50"
                  required
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full bg-primary text-primary-foreground font-black py-4 rounded-2xl hover:opacity-90 transition-all flex items-center justify-center gap-2 text-lg shadow-xl shadow-primary/20 group relative overflow-hidden disabled:opacity-70"
            >
              {isLoading ? (
                <Loader2
                  className="animate-spin"
                  size={20}
                />
              ) : (
                <>
                  Sign In{" "}
                  <Zap
                    size={18}
                    className="transition-transform group-hover:scale-125 group-hover:fill-current"
                  />
                </>
              )}
            </button>
          </form>

          <div className="relative py-2">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/5"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-card px-2 text-muted-foreground font-black tracking-widest">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <button className="bg-muted/30 hover:bg-muted/50 border border-white/5 py-3 rounded-2xl transition-all font-bold text-xs flex items-center justify-center gap-2">Google</button>
            <button className="bg-muted/30 hover:bg-muted/50 border border-white/5 py-3 rounded-2xl transition-all font-bold text-xs flex items-center justify-center gap-2">LinkedIn</button>
          </div>
        </div>

        <p className="text-center text-sm font-medium text-muted-foreground">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="text-primary font-black hover:underline underline-offset-4"
          >
            Create one for free
          </Link>
        </p>
      </motion.div>

      <div className="mt-12 flex items-center justify-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground/50">
        <span>Secure</span>
        <div className="w-1 h-1 bg-border rounded-full" />
        <span>Stateless</span>
        <div className="w-1 h-1 bg-border rounded-full" />
        <span>Anti-Gravity AI</span>
      </div>
    </div>
  );
}
