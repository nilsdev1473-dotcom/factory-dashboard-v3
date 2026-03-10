import { FactoryStatus } from "@/components/FactoryStatus";
import { ArchitectureFlow } from "@/components/ArchitectureFlow";
import { CostTracker } from "@/components/CostTracker";
import { TokenSparklines } from "@/components/TokenSparklines";
import { CostChart } from "@/components/CostChart";
import { BuildHistory } from "@/components/BuildHistory";
import { Factory } from "lucide-react";

export default function Page() {
  return (
    <main style={{ minHeight: "100vh", background: "#FFFFFF" }}>
      <header style={{
        borderBottom: "1px solid #E5E7EB", padding: "0 40px", height: 56,
        display: "flex", alignItems: "center", justifyContent: "space-between",
        background: "rgba(255,255,255,0.9)", backdropFilter: "blur(8px)",
        position: "sticky", top: 0, zIndex: 50,
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 28, height: 28, borderRadius: 7, background: "#10B981", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Factory size={14} color="#fff" />
          </div>
          <span style={{ fontWeight: 700, fontSize: 15, letterSpacing: "-0.02em" }}>Agent Factory</span>
          <span style={{ background: "rgba(16,185,129,0.08)", color: "#10B981", border: "1px solid rgba(16,185,129,0.2)", borderRadius: 4, padding: "1px 7px", fontSize: 11, fontWeight: 600 }}>v3</span>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#10B981" }} />
          <span style={{ fontSize: 12, color: "#6B7280" }}>Online</span>
        </div>
      </header>

      <div style={{ maxWidth: 1200, margin: "0 auto", padding: "40px 40px 80px" }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 64 }}>
          <section>
            <SH n="01" t="Factory Status" />
            <FactoryStatus />
          </section>
          <section>
            <SH n="02" t="Architecture Flow" />
            <ArchitectureFlow />
          </section>
          <section>
            <SH n="03" t="API Cost Tracker" />
            <CostTracker />
          </section>
          <section>
            <SH n="04" t="Token Usage" />
            <TokenSparklines />
          </section>
          <section>
            <SH n="05" t="Cost Over Time" />
            <CostChart />
          </section>
          <section>
            <SH n="06" t="Build History" />
            <BuildHistory />
          </section>
        </div>
      </div>
    </main>
  );
}

function SH({ n, t }: { n: string; t: string }) {
  return (
    <div style={{ display: "flex", alignItems: "baseline", gap: 12, marginBottom: 24 }}>
      <span style={{ fontSize: 11, fontWeight: 700, color: "#10B981", letterSpacing: "0.1em", fontFamily: "var(--font-geist-mono), monospace" }}>{n}</span>
      <h2 style={{ fontSize: 18, fontWeight: 700, letterSpacing: "-0.02em" }}>{t}</h2>
      <div style={{ flex: 1, height: 1, background: "#E5E7EB", marginLeft: 8 }} />
    </div>
  );
}
