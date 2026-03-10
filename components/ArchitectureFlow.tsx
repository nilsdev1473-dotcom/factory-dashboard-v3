"use client";
import { motion } from "framer-motion";

const nodes = [
  { id: "tg1", label: "Telegram", sub: "Trigger", color: "#229ED9", x: 30, y: 90 },
  { id: "cc", label: "Claude Code", sub: "Orchestrator", color: "#10B981", x: 190, y: 90 },
  { id: "oai", label: "OpenAI", sub: "Expand", color: "#74AA9C", x: 370, y: 40 },
  { id: "grq", label: "Groq", sub: "Filter", color: "#F97316", x: 370, y: 140 },
  { id: "agt", label: "Agents", sub: "Build", color: "#6366F1", x: 550, y: 40 },
  { id: "ral", label: "Ralph Loop", sub: "QA", color: "#10B981", x: 550, y: 140 },
  { id: "shp", label: "GitHub+Vercel", sub: "Ship", color: "#111827", x: 730, y: 90 },
  { id: "tg2", label: "Telegram", sub: "Report", color: "#229ED9", x: 910, y: 90 },
];
const W = 130, H = 52;
const edges: [string,string][] = [["tg1","cc"],["cc","oai"],["cc","grq"],["oai","agt"],["grq","ral"],["agt","shp"],["ral","shp"],["shp","tg2"]];

export function ArchitectureFlow() {
  return (
    <div style={{ background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 12, padding: "28px 20px", overflowX: "auto" }}>
      <svg width={1080} height={220} style={{ display: "block", margin: "0 auto" }}>
        <defs>
          <marker id="a1" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#D1D5DB" /></marker>
          <marker id="a2" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto"><path d="M0,0 L0,6 L6,3 z" fill="#10B981" /></marker>
        </defs>
        {edges.map(([fi, ti], i) => {
          const f = nodes.find(n => n.id === fi)!, t = nodes.find(n => n.id === ti)!;
          const x1 = f.x+W/2, y1 = f.y+H/2, x2 = t.x+W/2, y2 = t.y+H/2, mx = (x1+x2)/2;
          const d = `M${x1},${y1} C${mx},${y1} ${mx},${y2} ${x2},${y2}`;
          return <g key={i}>
            <path d={d} fill="none" stroke="#E5E7EB" strokeWidth={1.5} markerEnd="url(#a1)" />
            <motion.path d={d} fill="none" stroke="#10B981" strokeWidth={1.5} strokeDasharray="6 4" markerEnd="url(#a2)"
              initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }}
              transition={{ duration: 1, delay: i * 0.12 }} />
          </g>;
        })}
        {nodes.map((n, i) => (
          <motion.g key={n.id} initial={{ opacity: 0, scale: 0.85 }} animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.07, type: "spring", stiffness: 260, damping: 20 }}>
            <rect x={n.x} y={n.y} width={W} height={H} rx={8} fill="white"
              stroke={n.color === "#10B981" ? "#10B981" : "#E5E7EB"} strokeWidth={n.color === "#10B981" ? 1.5 : 1} />
            <text x={n.x+W/2} y={n.y+21} textAnchor="middle" fill={n.color} fontSize={11} fontWeight={700}>{n.label}</text>
            <text x={n.x+W/2} y={n.y+37} textAnchor="middle" fill="#6B7280" fontSize={10}>{n.sub}</text>
          </motion.g>
        ))}
      </svg>
    </div>
  );
}
