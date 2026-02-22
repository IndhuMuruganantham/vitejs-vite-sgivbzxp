import React, { useEffect, useState } from "react";

function MetricBar({ label, value, color }) {
  const [width, setWidth] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setWidth(value * 100), 400);
    return () => clearTimeout(t);
  }, [value]);

  return (
    <div style={{ marginBottom: 12 }}>
      <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 4 }}>
        <span style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", textTransform: "uppercase", letterSpacing: 1 }}>
          {label}
        </span>
        <span style={{ fontFamily: "monospace", fontSize: 11, color, fontWeight: 700 }}>
          {value.toFixed(4)}
        </span>
      </div>
      <div style={{ height: 4, background: "#1a1a35", borderRadius: 2, overflow: "hidden" }}>
        <div
          style={{
            height: "100%",
            width: `${width}%`,
            background: color,
            borderRadius: 2,
            transition: "width 1s ease",
          }}
        />
      </div>
    </div>
  );
}

export default function ModelCard({ model }) {
  return (
    <div
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      style={{
        position: "relative",
        background: "#101023",
        border: `1px solid ${model.best ? "rgba(255,184,0,0.35)" : "#1a1a35"}`,
        borderRadius: 16,
        padding: 24,
        overflow: "hidden",
        transition: "transform 0.2s",
        boxShadow: model.best ? "0 0 30px rgba(255,184,0,0.07)" : "none",
      }}
    >
      {/* top color bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: model.color }} />

      {/* best badge */}
      {model.best && (
        <div style={{ position: "absolute", top: 12, right: 16, fontFamily: "monospace", fontSize: 9, color: "#ffb800", letterSpacing: 2 }}>
          ★ BEST MODEL
        </div>
      )}

      {/* header */}
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginBottom: 20 }}>
        <div
          style={{
            width: 40, height: 40, borderRadius: 10,
            background: `${model.color}18`,
            border: `1px solid ${model.color}30`,
            display: "flex", alignItems: "center", justifyContent: "center",
            fontFamily: "'Bebas Neue', cursive", color: model.color, fontSize: 15,
            flexShrink: 0,
          }}
        >
          {model.short}
        </div>
        <div>
          <p style={{ color: "white", fontWeight: 600, fontSize: 14, margin: 0 }}>{model.name}</p>
          <p style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", margin: "2px 0 0" }}>
            Train time: {model.time}
          </p>
        </div>
      </div>

      <MetricBar label="ROC-AUC"       value={model.auc} color={model.color}  />
      <MetricBar label="F1 Score"      value={model.f1}  color="#00e096"      />
      <MetricBar label="Avg Precision" value={model.ap}  color="#a78bfa"      />

      {/* bottom stats */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 8, marginTop: 16, paddingTop: 16, borderTop: "1px solid #1a1a35" }}>
        {[["Precision", model.precision], ["Recall", model.recall], ["Accuracy", model.accuracy]].map(([l, v]) => (
          <div key={l} style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 24, color: model.color, margin: 0 }}>
              {(v * 100).toFixed(0)}%
            </p>
            <p style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72", textTransform: "uppercase", letterSpacing: 1, margin: "2px 0 0" }}>
              {l}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
