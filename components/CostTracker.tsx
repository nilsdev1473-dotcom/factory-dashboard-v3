"use client";
import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

interface CostData { today: string; week: string; month: string; budget: string; }
type Field = keyof CostData;

interface Row { name: string; data: CostData; color: string; }

const DEFAULTS: Row[] = [
  { name: "Anthropic", data: { today: "2.40", week: "15.20", month: "38.50", budget: "50.00" }, color: "#D97706" },
  { name: "OpenAI", data: { today: "0.80", week: "4.10", month: "12.30", budget: "20.00" }, color: "#10B981" },
  { name: "Groq", data: { today: "0.05", week: "0.30", month: "1.20", budget: "10.00" }, color: "#F97316" },
  { name: "ScrapingBee", data: { today: "0.20", week: "1.40", month: "8.60", budget: "49.00" }, color: "#3B82F6" },
];

const FIELDS: Field[] = ["today", "week", "month", "budget"];
const HEADERS = ["Service", "Today", "This Week", "This Month", "Budget", "Usage"];

export function CostTracker() {
  const [rows, setRows] = useState<Row[]>(DEFAULTS);

  useEffect(() => {
    try {
      const saved = localStorage.getItem("fd-v3-costs");
      if (saved) {
        const parsed: CostData[] = JSON.parse(saved);
        setRows(prev => prev.map((r, i) => parsed[i] ? { ...r, data: { ...r.data, ...parsed[i] } } : r));
      }
    } catch { /* ignore */ }
  }, []);

  const persist = useCallback((updated: Row[]) => {
    localStorage.setItem("fd-v3-costs", JSON.stringify(updated.map(r => r.data)));
  }, []);

  function update(i: number, f: Field, v: string) {
    setRows(prev => {
      const next = prev.map((r, ri) => ri === i ? { ...r, data: { ...r.data, [f]: v } } : r);
      persist(next);
      return next;
    });
  }

  const totals = FIELDS.reduce((a, f) => {
    a[f] = rows.reduce((s, r) => s + (parseFloat(r.data[f]) || 0), 0).toFixed(2);
    return a;
  }, {} as Record<Field, string>);

  return (
    <div style={{ border: "1px solid #E5E7EB", borderRadius: 10, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 90px 90px 140px", padding: "10px 20px", background: "#F3F4F6", borderBottom: "1px solid #E5E7EB" }}>
        {HEADERS.map(h => <span key={h} style={{ fontSize: 11, fontWeight: 700, color: "#6B7280", letterSpacing: "0.07em", textTransform: "uppercase" }}>{h}</span>)}
      </div>
      {rows.map((row, i) => {
        const spent = parseFloat(row.data.month) || 0;
        const budget = parseFloat(row.data.budget) || 1;
        const pct = Math.min((spent / budget) * 100, 100);
        const overBudget = pct > 80;
        return (
          <motion.div key={row.name} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: i * 0.05 }}
            style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 90px 90px 140px", padding: "12px 20px", borderBottom: "1px solid #E5E7EB", alignItems: "center" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: 2, background: row.color }} />
              <span style={{ fontSize: 13, fontWeight: 500 }}>{row.name}</span>
            </div>
            {FIELDS.map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 2 }}>
                <span style={{ fontSize: 11, color: "#6B7280" }}>$</span>
                <input type="text" value={row.data[f]} onChange={e => update(i, f, e.target.value)}
                  style={{ width: 60, background: "transparent", border: "none", outline: "none", fontSize: 13, fontFamily: "var(--font-geist-mono), monospace", color: "#111827", padding: "2px 4px", borderRadius: 3 }}
                  onFocus={e => { e.currentTarget.style.background = "#F3F4F6"; }}
                  onBlur={e => { e.currentTarget.style.background = "transparent"; }} />
              </div>
            ))}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ flex: 1, height: 6, background: "#F3F4F6", borderRadius: 3, overflow: "hidden" }}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${pct}%` }} transition={{ delay: 0.3, duration: 0.6 }}
                  style={{ height: "100%", background: overBudget ? "#EF4444" : row.color, borderRadius: 3 }} />
              </div>
              <span style={{ fontSize: 11, fontFamily: "var(--font-geist-mono), monospace", color: overBudget ? "#EF4444" : "#6B7280", minWidth: 32, textAlign: "right" }}>
                {pct.toFixed(0)}%
              </span>
            </div>
          </motion.div>
        );
      })}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 90px 90px 90px 90px 140px", padding: "12px 20px", background: "#F3F4F6" }}>
        <span style={{ fontSize: 12, fontWeight: 700 }}>TOTAL</span>
        {FIELDS.map(f => <span key={f} style={{ fontSize: 13, fontWeight: 700, fontFamily: "var(--font-geist-mono), monospace" }}>${totals[f]}</span>)}
        <span />
      </div>
    </div>
  );
}
