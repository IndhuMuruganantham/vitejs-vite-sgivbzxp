import React, { useState } from "react";

function Slider({ label, min, max, value, onChange, fmt }) {
  const pct = ((value - min) / (max - min)) * 100;
  return (
    <div style={{ marginBottom: 20 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 6 }}>
        <span style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", textTransform: "uppercase", letterSpacing: 2 }}>
          {label}
        </span>
        <span style={{ fontFamily: "monospace", fontSize: 11, color: "white", background: "#1a1a35", padding: "2px 8px", borderRadius: 4 }}>
          {fmt(value)}
        </span>
      </div>
      <input
        type="range" min={min} max={max} value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        style={{
          width: "100%", height: 4, borderRadius: 2, outline: "none",
          cursor: "pointer", appearance: "none", WebkitAppearance: "none",
          background: `linear-gradient(to right, #00e5ff 0%, #00e5ff ${pct}%, #1a1a35 ${pct}%, #1a1a35 100%)`,
        }}
      />
      <div style={{ display: "flex", justifyContent: "space-between", marginTop: 2 }}>
        <span style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72" }}>{fmt(min)}</span>
        <span style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72" }}>{fmt(max)}</span>
      </div>
    </div>
  );
}

function computeRisk(amount, hour, beh, geo, freq) {
  let s = 0;
  if (amount > 3000) s += 28; else if (amount > 1000) s += 14; else if (amount > 500) s += 6;
  if (hour <= 3 || hour >= 22) s += 22; else if (hour <= 6 || hour >= 20) s += 10;
  s += beh * 0.32;
  s += geo * 0.24;
  if (freq > 25) s += 22; else if (freq > 12) s += 10; else if (freq > 6) s += 4;
  return Math.min(98, Math.round(s));
}

const LEVELS = {
  low:  { label: "✓ LOW RISK",    desc: "Transaction appears legitimate. No anomalies detected.", color: "#00e096" },
  med:  { label: "! MEDIUM RISK", desc: "Some anomalies detected. Manual review recommended.",    color: "#ffb800" },
  high: { label: "✕ FRAUD ALERT", desc: "Multiple indicators detected. Transaction blocked.",     color: "#ff2d55" },
};

export default function FraudSimulator() {
  const [amount, setAmount] = useState(150);
  const [hour,   setHour]   = useState(14);
  const [beh,    setBeh]    = useState(25);
  const [geo,    setGeo]    = useState(15);
  const [freq,   setFreq]   = useState(3);

  const risk  = computeRisk(amount, hour, beh, geo, freq);
  const level = risk < 28 ? "low" : risk < 58 ? "med" : "high";
  const cfg   = LEVELS[level];

  const factors = [
    { label: "Amount Factor",  flag: amount > 1000 },
    { label: "Time Factor",    flag: hour <= 4 || hour >= 22 },
    { label: "Behaviour",      flag: beh > 60 },
    { label: "Frequency",      flag: freq > 12 },
  ];

  return (
    <div style={{ background: "#101023", border: "1px solid #1a1a35", borderRadius: 16, padding: 32 }}>
      <p style={{ fontWeight: 600, fontSize: 16, color: "white", margin: "0 0 4px" }}>⚡ Live Fraud Risk Simulator</p>
      <p style={{ fontFamily: "monospace", fontSize: 11, color: "#4a4a72", margin: "0 0 28px" }}>
        Adjust transaction parameters to estimate real-time risk
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 40 }}>
        {/* Sliders */}
        <div>
          <Slider label="Transaction Amount"  min={1}   max={5000} value={amount} onChange={setAmount} fmt={(v) => `$${v.toLocaleString()}`} />
          <Slider label="Hour of Day"         min={0}   max={23}   value={hour}   onChange={setHour}   fmt={(v) => `${String(v).padStart(2, "0")}:00`} />
          <Slider label="Behaviour Deviation" min={0}   max={100}  value={beh}    onChange={setBeh}    fmt={(v) => `${v}%`} />
          <Slider label="Geographic Anomaly"  min={0}   max={100}  value={geo}    onChange={setGeo}    fmt={(v) => `${v}%`} />
          <Slider label="Transactions / Hour" min={1}   max={50}   value={freq}   onChange={setFreq}   fmt={(v) => `${v}x`} />
        </div>

        {/* Result Panel */}
        <div
          style={{
            display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
            background: "#0b0b18",
            border: `2px solid ${cfg.color}`,
            borderRadius: 16, padding: 32,
            boxShadow: `0 0 40px ${cfg.color}30`,
            transition: "all 0.5s",
          }}
        >
          {/* gauge */}
          <div
            style={{
              width: 140, height: 140, borderRadius: "50%",
              border: `4px solid ${cfg.color}`,
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
              marginBottom: 20,
              boxShadow: `0 0 30px ${cfg.color}30`,
              transition: "all 0.5s",
              position: "relative",
            }}
          >
            <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 52, color: cfg.color, lineHeight: 1, margin: 0 }}>
              {risk}
            </p>
            <p style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72", letterSpacing: 2, margin: "2px 0 0" }}>
              RISK %
            </p>
          </div>

          <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 22, color: cfg.color, margin: "0 0 8px", letterSpacing: 2 }}>
            {cfg.label}
          </p>
          <p style={{ fontFamily: "monospace", fontSize: 11, color: "#4a4a72", textAlign: "center" }}>
            {cfg.desc}
          </p>

          {/* factor breakdown */}
          <div style={{ width: "100%", marginTop: 20, paddingTop: 20, borderTop: "1px solid #1a1a35" }}>
            {factors.map(({ label, flag }) => (
              <div key={label} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                <span style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72" }}>{label}</span>
                <span
                  style={{
                    fontFamily: "monospace", fontSize: 10,
                    padding: "2px 10px", borderRadius: 4,
                    color:      flag ? "#ff2d55" : "#00e096",
                    background: flag ? "rgba(255,45,85,0.1)" : "rgba(0,224,150,0.1)",
                  }}
                >
                  {flag ? "Suspicious" : "Normal"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style>{`
        input[type=range]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px; height: 16px;
          border-radius: 50%;
          background: #00e5ff;
          cursor: pointer;
          box-shadow: 0 0 8px rgba(0,229,255,0.5);
        }
        input[type=range]::-moz-range-thumb {
          width: 16px; height: 16px;
          border-radius: 50%;
          background: #00e5ff;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}
