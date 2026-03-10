"use client";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import dynamic from "next/dynamic";

const LineChart = dynamic(() => import("recharts").then(m => m.LineChart), { ssr: false });
const Line = dynamic(() => import("recharts").then(m => m.Line), { ssr: false });
const XAxis = dynamic(() => import("recharts").then(m => m.XAxis), { ssr: false });
const YAxis = dynamic(() => import("recharts").then(m => m.YAxis), { ssr: false });
const CartesianGrid = dynamic(() => import("recharts").then(m => m.CartesianGrid), { ssr: false });
const Tooltip = dynamic(() => import("recharts").then(m => m.Tooltip), { ssr: false });
const ResponsiveContainer = dynamic(() => import("recharts").then(m => m.ResponsiveContainer), { ssr: false });
const Legend = dynamic(() => import("recharts").then(m => m.Legend), { ssr: false });

function generateCostData() {
  const data = [];
  const acc = { Anthropic: 0, OpenAI: 0, Groq: 0, ScrapingBee: 0 };
  for (let i = 0; i < 30; i++) {
    acc.Anthropic += Math.random() * 2 + 0.5;
    acc.OpenAI += Math.random() * 0.8 + 0.1;
    acc.Groq += Math.random() * 0.15 + 0.01;
    acc.ScrapingBee += Math.random() * 0.5 + 0.05;
    const d = new Date();
    d.setDate(d.getDate() - 29 + i);
    data.push({
      day: d.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
      Anthropic: +acc.Anthropic.toFixed(2),
      OpenAI: +acc.OpenAI.toFixed(2),
      Groq: +acc.Groq.toFixed(2),
      ScrapingBee: +acc.ScrapingBee.toFixed(2),
    });
  }
  return data;
}

export function CostChart() {
  const [data, setData] = useState<ReturnType<typeof generateCostData>>([]);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
    try {
      const saved = localStorage.getItem("fd-v3-costchart");
      if (saved) { setData(JSON.parse(saved)); return; }
    } catch { /* ignore */ }
    const d = generateCostData();
    setData(d);
    localStorage.setItem("fd-v3-costchart", JSON.stringify(d));
  }, []);

  if (!mounted || data.length === 0) {
    return <div style={{ height: 300, background: "#F9FAFB", border: "1px solid #E5E7EB", borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", color: "#6B7280", fontSize: 13 }}>Loading chart...</div>;
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}
      style={{ border: "1px solid #E5E7EB", borderRadius: 10, padding: "24px 20px", background: "#FFFFFF" }}>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data} margin={{ top: 5, right: 20, bottom: 5, left: 10 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#F3F4F6" />
          <XAxis dataKey="day" tick={{ fontSize: 10, fill: "#6B7280" }} tickLine={false} axisLine={{ stroke: "#E5E7EB" }} interval={4} />
          <YAxis tick={{ fontSize: 10, fill: "#6B7280" }} tickLine={false} axisLine={{ stroke: "#E5E7EB" }} tickFormatter={(v: number) => `$${v}`} />
          <Tooltip contentStyle={{ background: "#fff", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12 }} />
          <Legend iconType="circle" wrapperStyle={{ fontSize: 11 }} />
          <Line type="monotone" dataKey="Anthropic" stroke="#D97706" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="OpenAI" stroke="#10B981" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="Groq" stroke="#F97316" strokeWidth={2} dot={false} />
          <Line type="monotone" dataKey="ScrapingBee" stroke="#3B82F6" strokeWidth={2} dot={false} />
        </LineChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
