"use client";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

interface Project {
    id: string; title: string; slug: string; status: string;
    technologies: string[]; featured: boolean; published: boolean;
    createdAt: string; liveUrl?: string; githubUrl?: string;
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";

export default function ProjectsPage() {
    const [projects, setProjects] = useState<Project[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [deleting, setDeleting] = useState<string | null>(null);

    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

    const load = () => {
        setLoading(true);
        fetch(`${API}/projects/admin/all`, { headers })
            .then(r => r.json())
            .then(d => { setProjects(Array.isArray(d) ? d : d.data ?? []); setLoading(false); })
            .catch(() => { setError("Failed to load projects"); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    const toggleFeatured = async (p: Project) => {
        await fetch(`${API}/projects/${p.id}`, { method: "PATCH", headers, body: JSON.stringify({ featured: !p.featured }) });
        load();
    };

    const togglePublished = async (p: Project) => {
        await fetch(`${API}/projects/${p.id}`, { method: "PATCH", headers, body: JSON.stringify({ published: !p.published }) });
        load();
    };

    const deleteProject = async (id: string) => {
        if (!confirm("Delete this project?")) return;
        setDeleting(id);
        await fetch(`${API}/projects/${id}`, { method: "DELETE", headers });
        setDeleting(null);
        load();
    };

    const statusColor: Record<string, string> = {
        COMPLETED: "#2ecc71", IN_PROGRESS: "#f59e0b", DRAFT: "#8b949e", ARCHIVED: "#ef4444",
    };

    return (
        <div className="max-w-6xl mx-auto space-y-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-white">Projects</h1>
                    <p className="text-sm text-[#8b949e] mt-0.5">{projects.length} total</p>
                </div>
                <a href="/admin/projects/new"
                    className="flex items-center gap-2 px-4 py-2 rounded-xl bg-[#4f7cff] hover:bg-[#6b93ff] text-white text-sm font-semibold transition-colors shadow-lg shadow-[#4f7cff]/25">
                    + New Project
                </a>
            </div>

            {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

            {loading ? (
                <div className="grid md:grid-cols-2 gap-4">
                    {[...Array(4)].map((_, i) => (
                        <div key={i} className="glass rounded-2xl p-5 border border-white/5 animate-pulse h-36" />
                    ))}
                </div>
            ) : projects.length === 0 ? (
                <div className="glass rounded-2xl p-12 border border-white/5 text-center">
                    <p className="text-4xl mb-3">🗂</p>
                    <p className="text-white font-semibold mb-1">No projects yet</p>
                    <p className="text-[#8b949e] text-sm">Create your first project to get started.</p>
                </div>
            ) : (
                <div className="grid md:grid-cols-2 gap-4">
                    {projects.map((p, i) => (
                        <motion.div key={p.id}
                            initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                            className="glass rounded-2xl p-5 border border-white/5 hover:border-white/10 transition-all">
                            <div className="flex items-start justify-between gap-3 mb-3">
                                <div className="min-w-0">
                                    <h3 className="font-bold text-white text-sm truncate">{p.title}</h3>
                                    <p className="text-[#8b949e] text-xs mt-0.5">{p.slug}</p>
                                </div>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0"
                                    style={{ color: statusColor[p.status] ?? "#8b949e", backgroundColor: (statusColor[p.status] ?? "#8b949e") + "20" }}>
                                    {p.status}
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-1 mb-4">
                                {p.technologies.slice(0, 4).map(t => (
                                    <span key={t} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-[#8b949e]">{t}</span>
                                ))}
                            </div>
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <button onClick={() => toggleFeatured(p)}
                                        className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${p.featured ? "bg-[#f59e0b]/15 border-[#f59e0b]/30 text-[#f59e0b]" : "border-white/10 text-[#8b949e] hover:border-white/20"}`}>
                                        ★ {p.featured ? "Featured" : "Feature"}
                                    </button>
                                    <button onClick={() => togglePublished(p)}
                                        className={`text-xs px-2.5 py-1 rounded-lg border transition-all ${p.published ? "bg-[#2ecc71]/15 border-[#2ecc71]/30 text-[#2ecc71]" : "border-white/10 text-[#8b949e] hover:border-white/20"}`}>
                                        {p.published ? "Published" : "Draft"}
                                    </button>
                                </div>
                                <div className="flex items-center gap-2">
                                    <a href={`/admin/projects/${p.id}/edit`}
                                        className="text-xs px-2.5 py-1 rounded-lg border border-white/10 text-[#8b949e] hover:text-white hover:border-white/20 transition-all">
                                        Edit
                                    </a>
                                    <button onClick={() => deleteProject(p.id)} disabled={deleting === p.id}
                                        className="text-xs px-2.5 py-1 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all disabled:opacity-40">
                                        {deleting === p.id ? "…" : "Delete"}
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            )}
        </div>
    );
}
