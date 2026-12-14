"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true); setError("");
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("admin_token", data.accessToken);
      localStorage.setItem("admin_user", JSON.stringify(data.user));
      router.push("/admin/dashboard");
    } catch (err: any) {
      if (err.message === "Failed to fetch" || err.name === "TypeError") {
        setError("Cannot reach the backend server. Make sure the API is running on port 4000.");
      } else {
        setError(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#4f7cff]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#4f7cff] to-[#8b5cf6] flex items-center justify-center text-2xl font-black mx-auto mb-4 shadow-lg shadow-[#4f7cff]/30">
            P
          </div>
          <h1 className="text-2xl font-black text-white">Admin Dashboard</h1>
          <p className="text-sm text-[#8b949e] mt-1">Sign in to manage your portfolio</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#c9d1d9] mb-1.5">Email address</label>
              <input
                type="email" required
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
                placeholder="admin@portfolio.dev"
                className="w-full px-4 py-3 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-[#8b949e] text-sm focus:outline-none focus:border-[#4f7cff]/50 transition-colors"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-[#c9d1d9] mb-1.5">Password</label>
              <input
                type="password" required
                value={form.password}
                onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-[#0d1117] border border-white/10 text-white placeholder-[#8b949e] text-sm focus:outline-none focus:border-[#4f7cff]/50 transition-colors"
              />
            </div>

            {error && (
              <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {error}
              </div>
            )}

            <button
              type="submit" disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold bg-[#4f7cff] hover:bg-[#6b93ff] text-white transition-all shadow-lg shadow-[#4f7cff]/25 hover:shadow-[#4f7cff]/40 disabled:opacity-60"
            >
              {loading ? "Signing in..." : "Sign In"}
            </button>
          </form>

          <div className="mt-6 space-y-3">
            <div className="p-3 rounded-xl bg-[#4f7cff]/5 border border-[#4f7cff]/10 text-xs text-[#8b949e]">
              <p className="font-semibold text-[#c9d1d9] mb-1">Default credentials</p>
              <p>📧 admin@portfolio.dev</p>
              <p>🔑 Admin@123456</p>
            </div>
            <div className="p-3 rounded-xl bg-[#f59e0b]/5 border border-[#f59e0b]/10 text-xs text-[#8b949e]">
              <p className="font-semibold text-[#f59e0b] mb-1.5">⚠ Backend not running?</p>
              <p className="mb-1">Run these commands in the <code className="text-white">/backend</code> folder:</p>
              <div className="space-y-1 font-mono text-[#c9d1d9] bg-[#0d1117] rounded-lg p-2 mt-1">
                <p>1. Set DATABASE_URL in .env</p>
                <p>2. npx prisma migrate dev</p>
                <p>3. npm run prisma:seed</p>
                <p>4. npm run start:dev</p>
              </div>
            </div>
          </div>
        </div>

        <p className="text-center text-xs text-[#8b949e] mt-6">
          <a href="/" className="hover:text-white transition-colors">← Back to portfolio</a>
        </p>
      </div>
    </div>
  );
}
