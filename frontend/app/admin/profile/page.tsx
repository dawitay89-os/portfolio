"use client";
import { useState, useEffect } from "react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

const FIELDS = [
    { key: "fullName", label: "Full Name", type: "text" },
    { key: "title", label: "Job Title", type: "text" },
    { key: "tagline", label: "Tagline", type: "text" },
    { key: "email", label: "Email", type: "email" },
    { key: "phone", label: "Phone", type: "text" },
    { key: "whatsapp", label: "WhatsApp", type: "text" },
    { key: "telegram", label: "Telegram", type: "text" },
    { key: "location", label: "Location", type: "text" },
    { key: "yearsExperience", label: "Years of Experience", type: "number" },
];

export default function ProfilePage() {
    const [form, setForm] = useState<Record<string, any>>({});
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [msg, setMsg] = useState("");
    const [error, setError] = useState("");

    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

    useEffect(() => {
        fetch(`${API}/profile`, { headers })
            .then(r => r.json())
            .then(d => { setForm(d ?? {}); setLoading(false); })
            .catch(() => { setError("Failed to load profile"); setLoading(false); });
    }, []);

    const save = async (e: React.FormEvent) => {
        e.preventDefault();
        setSaving(true); setMsg(""); setError("");
        try {
            const res = await fetch(`${API}/profile`, { method: "PUT", headers, body: JSON.stringify(form) });
            if (!res.ok) throw new Error("Save failed");
            setMsg("Profile saved successfully!");
            setTimeout(() => setMsg(""), 3000);
        } catch { setError("Failed to save profile"); }
        finally { setSaving(false); }
    };

    return (
        <div className="max-w-2xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-black text-white">Profile</h1>
                <p className="text-sm text-[#8b949e] mt-0.5">Your public portfolio information</p>
            </div>

            {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}
            {msg && <div className="p-4 rounded-xl bg-[#2ecc71]/10 border border-[#2ecc71]/20 text-[#2ecc71] text-sm">{msg}</div>}

            {loading ? (
                <div className="glass rounded-2xl p-6 border border-white/5 animate-pulse h-80" />
            ) : (
                <form onSubmit={save} className="glass rounded-2xl p-6 border border-white/5 space-y-4">
                    {FIELDS.map(f => (
                        <div key={f.key}>
                            <label className="block text-xs font-semibold text-[#8b949e] mb-1.5 uppercase tracking-wide">{f.label}</label>
                            <input
                                type={f.type}
                                value={form[f.key] ?? ""}
                                onChange={e => setForm(p => ({ ...p, [f.key]: f.type === "number" ? +e.target.value : e.target.value }))}
                                className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4f7cff]/50 transition-colors placeholder-[#8b949e]"
                            />
                        </div>
                    ))}

                    <div>
                        <label className="block text-xs font-semibold text-[#8b949e] mb-1.5 uppercase tracking-wide">Bio</label>
                        <textarea rows={5} value={form.bio ?? ""}
                            onChange={e => setForm(p => ({ ...p, bio: e.target.value }))}
                            className="w-full px-4 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4f7cff]/50 transition-colors resize-none" />
                    </div>

                    <div className="flex items-center gap-3">
                        <label className="flex items-center gap-2 cursor-pointer select-none">
                            <input type="checkbox" checked={!!form.availableForWork}
                                onChange={e => setForm(p => ({ ...p, availableForWork: e.target.checked }))}
                                className="w-4 h-4 accent-[#4f7cff]" />
                            <span className="text-sm text-[#c9d1d9]">Available for work</span>
                        </label>
                    </div>

                    <button type="submit" disabled={saving}
                        className="w-full py-3 rounded-xl bg-[#4f7cff] hover:bg-[#6b93ff] text-white font-semibold transition-colors disabled:opacity-60">
                        {saving ? "Saving…" : "Save Profile"}
                    </button>
                </form>
            )}
        </div>
    );
}
