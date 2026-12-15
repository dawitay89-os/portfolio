"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

// ── Validation ──────────────────────────────────────────────────────────────
function validateEmail(v: string): string {
  if (!v.trim()) return "Email is required.";
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!re.test(v.trim())) return "Enter a valid email address.";
  return "";
}

function validatePassword(v: string): string {
  if (!v) return "Password is required.";
  if (v.length < 8) return "Password must be at least 8 characters.";
  if (!/[A-Z]/.test(v)) return "Password must contain at least one uppercase letter.";
  if (!/[0-9]/.test(v)) return "Password must contain at least one number.";
  return "";
}

type FieldErrors = { email: string; password: string };
const EMPTY: FieldErrors = { email: "", password: "" };

export default function AdminLoginPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email: "", password: "" });
  const [errors, setErrors] = useState<FieldErrors>(EMPTY);
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [apiErr, setApiErr] = useState("");
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);

  const validators = { email: validateEmail, password: validatePassword };

  const handleChange = (field: "email" | "password", value: string) => {
    setForm(f => ({ ...f, [field]: value }));
    if (touched[field]) setErrors(e => ({ ...e, [field]: validators[field](value) }));
  };

  const handleBlur = (field: "email" | "password") => {
    setTouched(t => ({ ...t, [field]: true }));
    setErrors(e => ({ ...e, [field]: validators[field](form[field]) }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: FieldErrors = {
      email: validateEmail(form.email),
      password: validatePassword(form.password),
    };
    setErrors(newErrors);
    setTouched({ email: true, password: true });
    if (newErrors.email || newErrors.password) return;

    setLoading(true);
    setApiErr("");
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1"}/auth/login`,
        { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(form) },
      );
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Login failed");
      localStorage.setItem("admin_token", data.accessToken);
      localStorage.setItem("admin_user", JSON.stringify(data.user));
      router.push("/admin/dashboard");
    } catch (err: any) {
      if (err.message === "Failed to fetch" || err.name === "TypeError") {
        setApiErr("Cannot reach the backend server. Make sure the API is running on port 4000.");
      } else {
        setApiErr(err.message);
      }
    } finally {
      setLoading(false);
    }
  };

  const hasFieldError = (f: "email" | "password") => touched[f] && !!errors[f];

  return (
    <div className="min-h-screen bg-[#0d1117] flex items-center justify-center px-4">
      {/* Background glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-96 h-96 bg-[#4f7cff]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative w-full max-w-md">

        {/* Logo + name */}
        <div className="text-center mb-8">
          <div className="w-20 h-20 rounded-full overflow-hidden mx-auto mb-4 shadow-lg shadow-[#4f7cff]/30 ring-2 ring-[#4f7cff]/40">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/profile/dawit.png"
              alt="Dawit Aychluhim"
              className="w-full h-full object-cover object-top"
            />
          </div>
          <h1 className="text-2xl font-black text-white">Dawit Aychluhim</h1>
          <p className="text-sm text-[#8b949e] mt-1">Portfolio Admin Dashboard</p>
        </div>

        {/* Card */}
        <div className="glass rounded-2xl p-8 border border-white/10 shadow-2xl">
          <form onSubmit={handleSubmit} noValidate className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-[#c9d1d9] mb-1.5">
                Email address
              </label>
              <input
                type="email"
                autoComplete="email"
                value={form.email}
                onChange={e => handleChange("email", e.target.value)}
                onBlur={() => handleBlur("email")}
                placeholder="admin@portfolio.dev"
                className={`w-full px-4 py-3 rounded-xl bg-[#0d1117] border text-white placeholder-[#8b949e] text-sm focus:outline-none transition-colors
                  ${hasFieldError("email")
                    ? "border-red-500/60 focus:border-red-500"
                    : "border-white/10 focus:border-[#4f7cff]/50"}`}
              />
              {hasFieldError("email") && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 flex-shrink-0" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                  {errors.email}
                </p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-[#c9d1d9] mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPw ? "text" : "password"}
                  autoComplete="current-password"
                  value={form.password}
                  onChange={e => handleChange("password", e.target.value)}
                  onBlur={() => handleBlur("password")}
                  placeholder="••••••••"
                  className={`w-full px-4 py-3 pr-11 rounded-xl bg-[#0d1117] border text-white placeholder-[#8b949e] text-sm focus:outline-none transition-colors
                    ${hasFieldError("password")
                      ? "border-red-500/60 focus:border-red-500"
                      : "border-white/10 focus:border-[#4f7cff]/50"}`}
                />
                <button
                  type="button"
                  onClick={() => setShowPw(s => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8b949e] hover:text-white transition-colors"
                  aria-label={showPw ? "Hide password" : "Show password"}
                >
                  {showPw ? (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M17.94 17.94A10.07 10.07 0 0112 20c-7 0-11-8-11-8a18.45 18.45 0 015.06-5.94M9.9 4.24A9.12 9.12 0 0112 4c7 0 11 8 11 8a18.5 18.5 0 01-2.16 3.19m-6.72-1.07a3 3 0 11-4.24-4.24" />
                      <line x1="1" y1="1" x2="23" y2="23" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2">
                      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                      <circle cx="12" cy="12" r="3" />
                    </svg>
                  )}
                </button>
              </div>
              {hasFieldError("password") && (
                <p className="mt-1.5 text-xs text-red-400 flex items-center gap-1">
                  <svg viewBox="0 0 24 24" className="w-3 h-3 flex-shrink-0" fill="currentColor">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-2h2v2zm0-4h-2V7h2v6z" />
                  </svg>
                  {errors.password}
                </p>
              )}
            </div>

            {/* API error */}
            {apiErr && (
              <div className="px-4 py-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">
                {apiErr}
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl font-semibold bg-[#4f7cff] hover:bg-[#6b93ff] text-white transition-all shadow-lg shadow-[#4f7cff]/25 hover:shadow-[#4f7cff]/40 disabled:opacity-60 flex items-center justify-center gap-2"
            >
              {loading ? (
                <>
                  <svg className="w-4 h-4 animate-spin" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" opacity=".25" />
                    <path d="M21 12a9 9 0 00-9-9" />
                  </svg>
                  Signing in…
                </>
              ) : "Sign In"}
            </button>
          </form>
        </div>

        <p className="text-center text-xs text-[#8b949e] mt-6">
          <a href="/" className="hover:text-white transition-colors">← Back to portfolio</a>
        </p>
      </div>
    </div>
  );
}
