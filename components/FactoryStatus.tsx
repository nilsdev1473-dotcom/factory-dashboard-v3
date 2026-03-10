"use client";
import { motion } from "framer-motion";
import { Wrench, Plug, Key, Bot } from "lucide-react";

const stats = [
  { icon: Wrench, label: "Skills", value: 9, max: 12, color: "#10B981" },
  { icon: Plug, label: "MCPs", value: 3, max: 5, color: "#6366F1" },
  { icon: Key, label: "API Keys", value: 4, max: 6, color: "#F59E0B" },
  { icon: Bot, label: "Bot", value: -1, max: 1, color: "#10B981", isLive: true },
];

export function FactoryStatus() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: 16 }}>
      {stats.map((s, i) => {
        const pct = s.isLive ? 100 : (s.value / s.max) * 100;
        return (
          <motion.div key={s.label} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }}
            style={{ border: "1px solid #E5E7EB", borderRadius: 10, padding: "20px 24px", background: "#FFFFFF" }}>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 14 }}>
              <span style={{ fontSize: 11, fontWeight: 600, color: "#6B7280", letterSpacing: "0.05em", textTransform: "uppercase" }}>{s.label}</span>
              <div style={{ width: 32, height: 32, borderRadius: 8, background: `${s.color}12`, display: "flex", alignItems: "center", justifyContent: "center" }}>
                <s.icon size={15} color={s.color} />
              </div>
            </div>
            {s.isLive ? (
              <>
                <div style={{ fontSize: 20, fontWeight: 700, color: s.color }}>Online</div>
                <div style={{ display: "flex", alignItems: "center", gap: 5, marginTop: 6 }}>
                  <div style={{ width: 6, height: 6, borderRadius: "50%", background: s.color, boxShadow: `0 0 6px ${s.color}` }} />
                  <span style={{ fontSize: 11, color: s.color, fontWeight: 600 }}>LIVE</span>
                </div>
              </>
            ) : (
              <>
                <div style={{ fontSize: 32, fontWeight: 700, letterSpacing: "-0.03em" }}>{s.value}</div>
                <div style={{ fontSize: 11, color: "#6B7280", marginTop: 2 }}>{s.value} / {s.max} available</div>
                <div style={{ marginTop: 10, height: 4, background: "#F3F4F6", borderRadius: 2, overflow: "hidden" }}>
                  <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.3 + i * 0.1, duration: 0.6 }}
                    style={{ height: "100%", background: s.color, borderRadius: 2 }} />
                </div>
              </>
            )}
          </motion.div>
        );
      })}
    </div>
  );
}
