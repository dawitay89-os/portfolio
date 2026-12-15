"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Skill { id: string; name: string; level: number; color?: string; categoryId: string; isVisible: boolean }
interface Category { id: string; name: string; skills: Skill[] }

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export default function SkillsPage() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [loading, setLoading] = useState(true);
    const [form, setForm] = useState({ name: "", level: 80, color: "#4f7cff", categoryId: "" });
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState<string | null>(null);
    const [error, setError] = useState("");

    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

    const load = () => {
        setLoading(true);
        fetch(`${API}/skills/categories`, { headers })
            .then(r => r.json())
            .then(d => { setCategories(Array.isArray(d) ? d : []); setLoading(false); })
            .catch(() => { setError("Failed to load skills"); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    const allSkills = categories.flatMap(c => (c.skills ?? []).map(s => ({ ...s, categoryName: c.name })));

    const addSkill = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name.trim() || !form.categoryId) return;
        setSaving(true);
        await fetch(`${API}/skills`, { method: "POST", headers, body: JSON.stringify(form) });
        setSaving(false);
        setForm({ name: "", level: 80, color: "#4f7cff", categoryId: form.categoryId });
        load();
    };

    const deleteSkill = async (id: string) => {
        if (!confirm("Delete this skill?")) return;
        setDeleting(id);
        await fetch(`${API}/skills/${id}`, { method: "DELETE", headers });
        setDeleting(null);
        load();
    };

    return (
        <div className="max-w-5xl mx-auto space-y-6">
            <div>
                <h1 className="text-2xl font-black text-white">Skills</h1>
                <p className="text-sm text-[#8b949e] mt-0.5">{allSkills.length} skills across {categories.length} categories</p>
            </div>

            {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

            {/* Add skill form */}
            <form onSubmit={addSkill} className="glass rounded-2xl p-5 border border-white/5">
                <h2 className="text-sm font-bold text-white mb-4">Add New Skill</h2>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
                        placeholder="Skill name" required
                        className="px-3 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4f7cff]/50 placeholder-[#8b949e]" />
                    <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} required
                        className="px-3 py-2.5 rounded-xl bg-[#0d1117] border border-white/10 text-white text-sm focus:outline-none focus:border-[#4f7cff]/50">
                        <option value="">Select category</option>
                        {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                    <div className="flex items-center gap-2">
                        <span className="text-xs text-[#8b949e] w-16 flex-shrink-0">Level: {form.level}%</span>
                        <input type="range" min={0} max={100} value={form.level} onChange={e => setForm(f => ({ ...f, level: +e.target.value }))}
                            className="flex-1 accent-[#4f7cff]" />
                    </div>
                    <div className="flex items-center gap-2">
                        <input type="color" value={form.color} onChange={e => setForm(f => ({ ...f, color: e.target.value }))}
                            className="w-10 h-10 rounded-lg border border-white/10 bg-transparent cursor-pointer" />
                        <button type="submit" disabled={saving}
                            className="flex-1 py-2.5 rounded-xl bg-[#4f7cff] hover:bg-[#6b93ff] text-white text-sm font-semibold transition-colors disabled:opacity-60">
                            {saving ? "Adding…" : "+ Add"}
                        </button>
                    </div>
                </div>
            </form>

            {/* Skills by category */}
            {loading ? (
                <div className="space-y-4">
                    {[...Array(3)].map((_, i) => <div key={i} className="glass rounded-2xl p-5 border border-white/5 animate-pulse h-28" />)}
                </div>
            ) : (
                <div className="space-y-4">
                    {categories.map(cat => (
                        <motion.div key={cat.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
                            className="glass rounded-2xl p-5 border border-white/5">
                            <h2 className="text-sm font-bold text-white mb-4">{cat.name}</h2>
                            {(!cat.skills || cat.skills.length === 0) ? (
                                <p className="text-xs text-[#8b949e]">No skills in this category yet.</p>
                            ) : (
                                <div className="space-y-3">
                                    {cat.skills.map(skill => (
                                        <div key={skill.id} className="flex items-center gap-3">
                                            <div className="w-3 h-3 rounded-full flex-shrink-0" style={{ backgroundColor: skill.color ?? "#4f7cff" }} />
                                            <span className="text-sm text-white w-28 truncate flex-shrink-0">{skill.name}</span>
                                            <div className="flex-1 h-1.5 bg-white/5 rounded-full overflow-hidden">
                                                <div className="h-full rounded-full transition-all"
                                                    style={{ width: `${skill.level}%`, backgroundColor: skill.color ?? "#4f7cff" }} />
                                            </div>
                                            <span className="text-xs text-[#8b949e] w-8 text-right flex-shrink-0">{skill.level}%</span>
                                            <button onClick={() => deleteSkill(skill.id)} disabled={deleting === skill.id}
                                                className="text-[#8b949e] hover:text-red-400 transition-colors text-sm flex-shrink-0 disabled:opacity-40">
                                                ✕
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
