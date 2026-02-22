import { useState } from "react";
import StatCard from "./components/StatCard";
import ModelCard from "./components/ModelCard";
import FraudSimulator from "./components/FraudSimulator";
import ConfusionMatrix from "./components/ConfusionMatrix";
import { RocCurveChart, FeatureImportanceChart, TemporalChart, AmountDistChart } from "./components/Charts";

const MODELS = [
  { id: "lr", name: "Logistic Regression", short: "LR", auc: 0.9251, f1: 0.4483, ap: 0.5798, precision: 0.44, recall: 0.46, accuracy: 0.98, color: "#00e5ff", time: "0.3s",  best: false },
  { id: "dt", name: "Decision Tree",       short: "DT", auc: 0.5483, f1: 0.2278, ap: 0.0960, precision: 0.23, recall: 0.22, accuracy: 0.96, color: "#a78bfa", time: "0.1s",  best: false },
  { id: "rf", name: "Random Forest",       short: "RF", auc: 0.9668, f1: 0.1818, ap: 0.7018, precision: 0.95, recall: 0.10, accuracy: 0.99, color: "#00e096", time: "4.2s",  best: false },
  { id: "gb", name: "Gradient Boosting",   short: "GB", auc: 0.9731, f1: 0.5185, ap: 0.7558, precision: 1.00, recall: 0.35, accuracy: 0.99, color: "#ffb800", time: "12.8s", best: true  },
];

const TABS = ["Overview", "Models", "Analytics", "Simulator"];

export default function App() {
  const [tab, setTab] = useState("Overview");

  return (
    <div style={{
      minHeight: "100vh", background: "#04040d", color: "white",
      fontFamily: "'Outfit', sans-serif",
      backgroundImage: "linear-gradient(rgba(0,229,255,.025) 1px,transparent 1px),linear-gradient(90deg,rgba(0,229,255,.025) 1px,transparent 1px)",
      backgroundSize: "56px 56px",
    }}>
      <div style={{ position: "fixed", top: 0, left: "50%", transform: "translateX(-50%)", width: 600, height: 300, background: "rgba(0,229,255,.04)", filter: "blur(100px)", pointerEvents: "none", zIndex: 0 }} />
      <div style={{ position: "fixed", bottom: 0, right: 0, width: 400, height: 400, background: "rgba(255,45,85,.04)", filter: "blur(120px)", pointerEvents: "none", zIndex: 0 }} />

      <nav style={{ position: "sticky", top: 0, zIndex: 50, background: "rgba(4,4,13,.9)", backdropFilter: "blur(20px)", borderBottom: "1px solid #1a1a35" }}>
        <div style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px", display: "flex", alignItems: "center", justifyContent: "space-between", height: 64 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: "#ff2d55", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 18, boxShadow: "0 0 20px rgba(255,45,85,.4)" }}>⚠</div>
            <span style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 22, letterSpacing: 3 }}>FRAUD SHIELD</span>
            <span style={{ fontFamily: "monospace", fontSize: 9, letterSpacing: 3, color: "#4a4a72", border: "1px solid #1a1a35", padding: "2px 8px", borderRadius: 20 }}>ML SYSTEM</span>
          </div>
          <div style={{ display: "flex", gap: 4, background: "#0b0b18", border: "1px solid #1a1a35", borderRadius: 12, padding: 4 }}>
            {TABS.map((t) => (
              <button key={t} onClick={() => setTab(t)} style={{
                padding: "6px 18px", borderRadius: 8, fontSize: 12,
                fontFamily: "'Outfit', sans-serif", fontWeight: 500, cursor: "pointer", transition: "all 0.2s",
                background: tab === t ? "#101023" : "transparent",
                color: tab === t ? "white" : "#4a4a72",
                border: tab === t ? "1px solid #1a1a35" : "1px solid transparent",
              }}>{t}</button>
            ))}
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
            <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#00e096", animation: "pulse 2s infinite" }} />
            <span style={{ fontFamily: "monospace", fontSize: 10, color: "#00e096", letterSpacing: 2 }}>LIVE</span>
          </div>
        </div>
      </nav>

      <main style={{ maxWidth: 1200, margin: "0 auto", padding: "0 24px 80px", position: "relative", zIndex: 1 }}>

        {tab === "Overview" && (
          <>
            <div style={{ padding: "64px 0 48px", textAlign: "center" }}>
              
              <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: "clamp(52px,8vw,96px)", letterSpacing: 4, lineHeight: 1, margin: "0 0 16px" }}>
                CREDIT CARD<br />
                <span style={{ color: "#ff2d55", textShadow: "0 0 40px rgba(255,45,85,.4)" }}>FRAUD DETECTION</span>
              </h1>
              <p style={{ fontFamily: "monospace", fontSize: 12, color: "#4a4a72", maxWidth: 500, margin: "0 auto 24px", lineHeight: 1.8 }}>
                ML pipeline with ensemble classifiers, class imbalance handling & real-time risk scoring
              </p>
              <div style={{ display: "flex", justifyContent: "center", gap: 8, flexWrap: "wrap" }}>
                {["React 18", "Vite 5", "Tailwind CSS", "Recharts", "Python · sklearn"].map((t) => (
                  <span key={t} style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", border: "1px solid #1a1a35", padding: "4px 12px", borderRadius: 20 }}>{t}</span>
                ))}
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 16, marginBottom: 48 }}>
              <StatCard label="Total Transactions" value="10K"   sub="Synthetic dataset"      color="accent" icon="📊" />
              <StatCard label="Fraud Cases"        value="200"  sub="2% imbalance ratio"     color="danger" icon="⚠️" />
              <StatCard label="Best AUC Score"     value="0.973" sub="Gradient Boosting"     color="safe"   icon="🎯" />
              <StatCard label="Features"           value="28"   sub="V1–V26 + Amount + Time" color="warn"   icon="🔬" />
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: 16, margin: "48px 0 24px" }}>
              <div style={{ flex: 1, height: 1, background: "#1a1a35" }} />
              <div style={{ textAlign: "center" }}>
                <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 26, letterSpacing: 3, margin: 0 }}>METHODOLOGY</p>
                <p style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72", letterSpacing: 3, textTransform: "uppercase", margin: "2px 0 0" }}>Pipeline Architecture</p>
              </div>
              <div style={{ flex: 1, height: 1, background: "#1a1a35" }} />
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(5,1fr)", gap: 8 }}>
              {[
                ["📁","Data Collection","Synthetic dataset mimicking real credit card transaction patterns"],
                ["⚙️","Preprocessing","StandardScaler normalization, stratified 80/20 train-test split"],
                ["⚖️","Imbalance Fix","SMOTE oversampling — 5:1 majority-to-minority training ratio"],
                ["🤖","Model Training","4 classifiers trained and benchmarked with cross-validation"],
                ["📈","Evaluation","AUC-ROC, F1, Precision-Recall, Confusion Matrix analysis"],
              ].map(([icon,title,desc],i) => (
                <div key={i} style={{ background: "#101023", border: "1px solid #1a1a35", borderRadius: 14, padding: 20, textAlign: "center", position: "relative" }}>
                  {i < 4 && <div style={{ position: "absolute", right: -12, top: "40%", color: "#2a2a45", fontSize: 20, zIndex: 1 }}>→</div>}
                  <div style={{ fontSize: 28, marginBottom: 12 }}>{icon}</div>
                  <p style={{ fontWeight: 600, fontSize: 12, color: "white", margin: "0 0 8px" }}>{title}</p>
                  <p style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72", lineHeight: 1.6, margin: 0 }}>{desc}</p>
                  <div style={{ position: "absolute", top: 10, right: 12, fontFamily: "'Bebas Neue', cursive", fontSize: 24, color: "#1a1a35" }}>{i+1}</div>
                </div>
              ))}
            </div>
          </>
        )}

        {tab === "Models" && (
          <>
            <div style={{ paddingTop: 40, marginBottom: 32 }}>
              <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 56, letterSpacing: 4, margin: "0 0 4px" }}>MODEL COMPARISON</h1>
              <p style={{ fontFamily: "monospace", fontSize: 12, color: "#4a4a72", margin: 0 }}>4 classifiers benchmarked on test set (n=2,000)</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
              {MODELS.map((m) => <ModelCard key={m.id} model={m} />)}
            </div>
            <ConfusionMatrix />
          </>
        )}

        {tab === "Analytics" && (
          <>
            <div style={{ paddingTop: 40, marginBottom: 32 }}>
              <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 56, letterSpacing: 4, margin: "0 0 4px" }}>ANALYTICS</h1>
              <p style={{ fontFamily: "monospace", fontSize: 12, color: "#4a4a72", margin: 0 }}>Visual insights from trained models</p>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <RocCurveChart />
              <FeatureImportanceChart />
              <TemporalChart />
              <AmountDistChart />
            </div>
          </>
        )}

        {tab === "Simulator" && (
          <>
            <div style={{ paddingTop: 40, marginBottom: 32 }}>
              <h1 style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 56, letterSpacing: 4, margin: "0 0 4px" }}>RISK SIMULATOR</h1>
              <p style={{ fontFamily: "monospace", fontSize: 12, color: "#4a4a72", margin: 0 }}>Adjust parameters for live fraud risk prediction</p>
            </div>
            <FraudSimulator />
            <div style={{ background: "#101023", border: "1px solid #1a1a35", borderRadius: 16, padding: 24, marginTop: 16 }}>
              <p style={{ fontWeight: 600, color: "white", fontSize: 14, margin: "0 0 16px" }}>Risk Factor Weights</p>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12 }}>
                {[
                  ["Amount Factor","28%","#00e5ff","High-value transactions above $1K–$3K raise risk"],
                  ["Time Factor","22%","#ff2d55","Transactions at 10 PM – 4 AM are statistically riskier"],
                  ["Behaviour Score","32%","#ffb800","Deviation from user's normal spending patterns (V-features)"],
                  ["Geographic Anomaly","24%","#00e096","Location deviation from typical transaction geography"],
                ].map(([title,pct,color,desc]) => (
                  <div key={title} style={{ background: "#0b0b18", border: "1px solid #1a1a35", borderRadius: 12, padding: 16 }}>
                    <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 32, color, margin: "0 0 4px" }}>{pct}</p>
                    <p style={{ fontWeight: 600, fontSize: 12, color: "white", margin: "0 0 8px" }}>{title}</p>
                    <p style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", lineHeight: 1.6, margin: 0 }}>{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}
      </main>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Bebas+Neue&family=Outfit:wght@400;500;600&display=swap');
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { background: #04040d; }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.4} }
        ::-webkit-scrollbar { width: 6px; }
        ::-webkit-scrollbar-track { background: #0b0b18; }
        ::-webkit-scrollbar-thumb { background: #1a1a35; border-radius: 3px; }
      `}</style>
    </div>
  );
}
