"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ExternalLink, Loader2, AlertCircle } from "lucide-react";

interface Repo { id: number; name: string; html_url: string; language: string | null; created_at: string; description: string | null; homepage: string | null; }
const LC: Record<string, string> = { TypeScript: "#3178C6", JavaScript: "#F7DF1E", Python: "#3776AB", CSS: "#563D7C", HTML: "#E34F26" };

export function BuildHistory() {
  const [repos, setRepos] = useState<Repo[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch("https://api.github.com/users/nilsdev1473-dotcom/repos?sort=created&per_page=30")
      .then(r => r.json())
      .then(data => { if (Array.isArray(data)) setRepos(data); else setError("Failed"); setLoading(false); })
      .catch(() => { setError("Network error"); setLoading(false); });
  }, []);

  if (loading) return <div style={{ display: "flex", alignItems: "center", gap: 8, padding: 32, color: "#6B7280" }}><Loader2 size={16} style={{ animation: "spin 1s linear infinite" }} /> Loading repos...</div>;
  if (error) return <div style={{ display: "flex", alignItems: "center", gap: 8, padding: 32, color: "#EF4444" }}><AlertCircle size={16} /> {error}</div>;

  return (
    <div style={{ border: "1px solid #E5E7EB", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 100px 110px 90px 36px", padding: "10px 20px", background: "#F3F4F6", borderBottom: "1px solid #E5E7EB" }}>
        {["Repository", "Created", "Status", "Lang", ""].map(h => <span key={h} style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", letterSpacing: "0.07em", textTransform: "uppercase" }}>{h}</span>)}
      </div>
      {repos.map((r, i) => {
        const dep = !!r.homepage;
        return (
          <motion.div key={r.id} initial={{ opacity: 0, x: -6 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 100px 110px 90px 36px", padding: "12px 20px", borderBottom: i < repos.length - 1 ? "1px solid #E5E7EB" : "none", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600 }}>{r.name}</div>
              {r.description && <div style={{ fontSize: 11, color: "#6B7280", marginTop: 1 }}>{r.description}</div>}
            </div>
            <span style={{ fontSize: 12, color: "#6B7280", fontFamily: "var(--font-geist-mono), monospace" }}>
              {new Date(r.created_at).toLocaleDateString("en-GB", { day: "2-digit", month: "short" })}
            </span>
            <span style={{ display: "inline-block", width: "fit-content", fontSize: 10, fontWeight: 700, letterSpacing: "0.07em", textTransform: "uppercase",
              color: dep ? "#10B981" : "#6B7280", background: dep ? "rgba(16,185,129,0.08)" : "#F3F4F6",
              border: `1px solid ${dep ? "rgba(16,185,129,0.2)" : "#E5E7EB"}`, borderRadius: 3, padding: "1px 6px" }}>
              {dep ? "Deployed" : "Repo"}
            </span>
            <span>
              {r.language ? <span style={{ display: "inline-flex", alignItems: "center", gap: 4, fontSize: 11 }}>
                <span style={{ width: 7, height: 7, borderRadius: "50%", background: LC[r.language] || "#6B7280" }} />{r.language}
              </span> : <span style={{ fontSize: 11, color: "#6B7280" }}>--</span>}
            </span>
            <a href={r.html_url} target="_blank" rel="noopener noreferrer" style={{ color: "#6B7280", display: "flex" }}><ExternalLink size={13} /></a>
          </motion.div>
        );
      })}
    </div>
  );
}
