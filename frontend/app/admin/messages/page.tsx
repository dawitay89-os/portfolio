"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
    id: string; name: string; email: string; subject?: string;
    message: string; status: string; createdAt: string;
}

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000/api/v1";
const STATUS_COLOR: Record<string, string> = {
    UNREAD: "#4f7cff", READ: "#8b949e", REPLIED: "#2ecc71", ARCHIVED: "#f59e0b",
};

export default function MessagesPage() {
    const [messages, setMessages] = useState<Message[]>([]);
    const [loading, setLoading] = useState(true);
    const [selected, setSelected] = useState<Message | null>(null);
    const [filter, setFilter] = useState("ALL");
    const [error, setError] = useState("");

    const token = typeof window !== "undefined" ? localStorage.getItem("admin_token") : "";
    const headers = { "Content-Type": "application/json", Authorization: `Bearer ${token}` };

    const load = () => {
        setLoading(true);
        fetch(`${API}/contact/admin/all`, { headers })
            .then(r => r.json())
            .then(d => { setMessages(Array.isArray(d) ? d : d.data ?? []); setLoading(false); })
            .catch(() => { setError("Failed to load messages"); setLoading(false); });
    };

    useEffect(() => { load(); }, []);

    const markStatus = async (id: string, status: string) => {
        await fetch(`${API}/contact/${id}/status`, { method: "PATCH", headers, body: JSON.stringify({ status }) });
        setMessages(ms => ms.map(m => m.id === id ? { ...m, status } : m));
        if (selected?.id === id) setSelected(s => s ? { ...s, status } : s);
    };

    const deleteMsg = async (id: string) => {
        if (!confirm("Delete this message?")) return;
        await fetch(`${API}/contact/${id}`, { method: "DELETE", headers });
        setMessages(ms => ms.filter(m => m.id !== id));
        if (selected?.id === id) setSelected(null);
    };

    const filtered = filter === "ALL" ? messages : messages.filter(m => m.status === filter);
    const unread = messages.filter(m => m.status === "UNREAD").length;

    return (
        <div className="max-w-6xl mx-auto space-y-4">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-2xl font-black text-white">Messages</h1>
                    <p className="text-sm text-[#8b949e] mt-0.5">
                        {messages.length} total {unread > 0 && <span className="text-[#4f7cff]">· {unread} unread</span>}
                    </p>
                </div>
            </div>

            {error && <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-sm">{error}</div>}

            {/* Filter tabs */}
            <div className="flex gap-2 flex-wrap">
                {["ALL", "UNREAD", "READ", "REPLIED", "ARCHIVED"].map(s => (
                    <button key={s} onClick={() => setFilter(s)}
                        className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${filter === s
                                ? "bg-[#4f7cff]/15 border-[#4f7cff]/40 text-[#4f7cff]"
                                : "border-white/10 text-[#8b949e] hover:border-white/20 hover:text-white"
                            }`}>
                        {s}
                    </button>
                ))}
            </div>

            <div className="grid lg:grid-cols-[1fr_380px] gap-4">
                {/* List */}
                <div className="space-y-2">
                    {loading ? (
                        [...Array(4)].map((_, i) => <div key={i} className="glass rounded-xl p-4 border border-white/5 animate-pulse h-20" />)
                    ) : filtered.length === 0 ? (
                        <div className="glass rounded-2xl p-10 border border-white/5 text-center">
                            <p className="text-3xl mb-2">✉</p>
                            <p className="text-[#8b949e] text-sm">No messages found.</p>
                        </div>
                    ) : (
                        filtered.map(m => (
                            <motion.div key={m.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                onClick={() => { setSelected(m); if (m.status === "UNREAD") markStatus(m.id, "READ"); }}
                                className={`glass rounded-xl p-4 border cursor-pointer transition-all hover:border-white/15 ${selected?.id === m.id ? "border-[#4f7cff]/30 bg-[#4f7cff]/5" : "border-white/5"
                                    }`}>
                                <div className="flex items-center justify-between gap-2">
                                    <div className="min-w-0">
                                        <div className="flex items-center gap-2">
                                            <span className="text-sm font-semibold text-white truncate">{m.name}</span>
                                            {m.status === "UNREAD" && <span className="w-2 h-2 rounded-full bg-[#4f7cff] flex-shrink-0" />}
                                        </div>
                                        <p className="text-xs text-[#8b949e] truncate">{m.subject || m.message.slice(0, 60)}</p>
                                    </div>
                                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                                            style={{ color: STATUS_COLOR[m.status], backgroundColor: STATUS_COLOR[m.status] + "20" }}>
                                            {m.status}
                                        </span>
                                        <span className="text-[10px] text-[#8b949e]">
                                            {new Date(m.createdAt).toLocaleDateString()}
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        ))
                    )}
                </div>

                {/* Detail */}
                <AnimatePresence>
                    {selected && (
                        <motion.div key={selected.id}
                            initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 16 }}
                            className="glass rounded-2xl p-5 border border-white/10 self-start sticky top-4">
                            <div className="flex items-start justify-between mb-4">
                                <div>
                                    <h3 className="font-bold text-white">{selected.name}</h3>
                                    <a href={`mailto:${selected.email}`} className="text-xs text-[#4f7cff] hover:underline">{selected.email}</a>
                                </div>
                                <button onClick={() => setSelected(null)} className="text-[#8b949e] hover:text-white transition-colors text-lg leading-none">×</button>
                            </div>
                            {selected.subject && <p className="text-sm font-semibold text-white mb-3">{selected.subject}</p>}
                            <p className="text-sm text-[#c9d1d9] leading-relaxed whitespace-pre-wrap mb-5">{selected.message}</p>
                            <p className="text-xs text-[#8b949e] mb-4">{new Date(selected.createdAt).toLocaleString()}</p>
                            <div className="flex flex-wrap gap-2">
                                {["READ", "REPLIED", "ARCHIVED"].map(s => (
                                    <button key={s} onClick={() => markStatus(selected.id, s)}
                                        disabled={selected.status === s}
                                        className="text-xs px-3 py-1.5 rounded-lg border border-white/10 text-[#8b949e] hover:text-white hover:border-white/20 transition-all disabled:opacity-30">
                                        Mark {s}
                                    </button>
                                ))}
                                <button onClick={() => deleteMsg(selected.id)}
                                    className="text-xs px-3 py-1.5 rounded-lg border border-red-500/20 text-red-400 hover:bg-red-500/10 transition-all">
                                    Delete
                                </button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
