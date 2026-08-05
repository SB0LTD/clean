"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAuthStore } from "@/lib/auth";
import { Button } from "@/components/ui/Button";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const { login, loading, error } = useAuthStore();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const success = await login(email, password);
    if (success) {
      router.push("/admin/");
    }
  };

  return (
    <div className="min-h-screen bg-navy-dark flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-sm"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <img src="/logo.png" alt="SB0" className="h-14 w-14 mx-auto rounded-xl mb-4" />
          <h1 className="text-2xl font-bold text-white">
            SB0 <span className="text-gradient-gold">CLEAN</span>
          </h1>
          <p className="text-white/40 text-sm mt-1">כניסה למערכת ניהול</p>
        </div>

        {/* Login form */}
        <form onSubmit={handleSubmit} className="bg-navy/80 border border-white/[0.06] rounded-2xl p-6 space-y-4">
          <div>
            <label className="block text-white/60 text-xs font-medium mb-1.5">אימייל</label>
            <div className="relative">
              <Mail size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@sb0.tech"
                required
                dir="ltr"
                className="w-full pr-10 pl-4 py-2.5 bg-white/[0.04] border border-white/[0.1] rounded-xl text-white text-sm placeholder:text-white/20 focus:border-gold/40 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block text-white/60 text-xs font-medium mb-1.5">סיסמה</label>
            <div className="relative">
              <Lock size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30" />
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
                dir="ltr"
                className="w-full pr-10 pl-10 py-2.5 bg-white/[0.04] border border-white/[0.1] rounded-xl text-white text-sm placeholder:text-white/20 focus:border-gold/40 outline-none"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white/60"
              >
                {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
              </button>
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 text-red-400 text-xs bg-red-400/10 border border-red-400/20 rounded-lg px-3 py-2">
              <AlertCircle size={14} />
              <span>{error}</span>
            </div>
          )}

          <Button
            variant="gold"
            size="lg"
            className="w-full"
            loading={loading}
            type="submit"
          >
            התחבר
          </Button>
        </form>

        <p className="text-white/20 text-xs text-center mt-4">
          גישה מוגבלת למנהלי מערכת בלבד
        </p>
      </motion.div>
    </div>
  );
}
