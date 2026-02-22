import React, { useState } from "react";

const ROC_DATA = [
  { fpr: 0.0, lr: 0.0, rf: 0.0, gb: 0.0, dt: 0.0 },
  { fpr: 0.05, lr: 0.55, rf: 0.68, gb: 0.72, dt: 0.12 },
  { fpr: 0.1, lr: 0.7, rf: 0.82, gb: 0.85, dt: 0.2 },
  { fpr: 0.2, lr: 0.83, rf: 0.91, gb: 0.93, dt: 0.34 },
  { fpr: 0.3, lr: 0.89, rf: 0.94, gb: 0.96, dt: 0.44 },
  { fpr: 0.5, lr: 0.94, rf: 0.97, gb: 0.98, dt: 0.58 },
  { fpr: 0.7, lr: 0.97, rf: 0.98, gb: 0.99, dt: 0.7 },
  { fpr: 1.0, lr: 1.0, rf: 1.0, gb: 1.0, dt: 1.0 },
];

const FEATURES = [
  { feature: "V4", importance: 0.142 },
  { feature: "V12", importance: 0.128 },
  { feature: "V14", importance: 0.119 },
  { feature: "Amount", importance: 0.098 },
  { feature: "V10", importance: 0.087 },
  { feature: "V17", importance: 0.076 },
  { feature: "V11", importance: 0.064 },
  { feature: "V7", importance: 0.058 },
  { feature: "V3", importance: 0.051 },
  { feature: "V1", importance: 0.044 },
];

const TEMPORAL = Array.from({ length: 24 }, (_, h) => ({
  hour: `${h}`,
  volume: Math.floor(200 + Math.sin(h / 3) * 100 + ((h * 7) % 80)),
  fraud: h <= 4 || h >= 22 ? 4 + ((h * 3) % 5) : 1 + ((h * 2) % 3),
}));

const AMOUNTS = [
  { range: "$0-100", legit: 2800, fraud: 40 },
  { range: "$100-300", legit: 2400, fraud: 52 },
  { range: "$300-600", legit: 1600, fraud: 38 },
  { range: "$600-1K", legit: 1200, fraud: 28 },
  { range: "$1K-2K", legit: 900, fraud: 22 },
  { range: "$2K-5K", legit: 700, fraud: 14 },
  { range: "$5K+", legit: 200, fraud: 6 },
];

function ChartCard({ title, sub, children }) {
  return (
    <div
      style={{
        background: "#101023",
        border: "1px solid #1a1a35",
        borderRadius: 16,
        padding: 24,
      }}
    >
      <p
        style={{
          fontWeight: 600,
          fontSize: 14,
          color: "white",
          margin: "0 0 4px",
        }}
      >
        {title}
      </p>
      <p
        style={{
          fontFamily: "monospace",
          fontSize: 10,
          color: "#4a4a72",
          margin: "0 0 20px",
        }}
      >
        {sub}
      </p>
      {children}
    </div>
  );
}

export function RocCurveChart() {
  const W = 480,
    H = 240,
    PL = 36,
    PR = 20,
    PT = 10,
    PB = 30;
  const iW = W - PL - PR,
    iH = H - PT - PB;
  const sx = (v) => PL + v * iW;
  const sy = (v) => PT + (1 - v) * iH;
  const lines = [
    { key: "gb", label: "Gradient Boosting", color: "#ffb800", dash: "" },
    { key: "rf", label: "Random Forest", color: "#00e096", dash: "" },
    { key: "lr", label: "Logistic Regression", color: "#00e5ff", dash: "" },
    { key: "dt", label: "Decision Tree", color: "#a78bfa", dash: "5,4" },
  ];
  const toPath = (key) =>
    ROC_DATA.map(
      (d, i) =>
        `${i === 0 ? "M" : "L"}${sx(d.fpr).toFixed(1)},${sy(d[key]).toFixed(1)}`,
    ).join(" ");
  const ticks = [0, 0.25, 0.5, 0.75, 1.0];
  return (
    <ChartCard
      title="ROC Curves"
      sub="True Positive Rate vs False Positive Rate"
    >
      <svg width="100%" viewBox={`0 0 ${W} ${H}`} style={{ display: "block" }}>
        {ticks.map((v) => (
          <g key={v}>
            <line
              x1={PL}
              x2={W - PR}
              y1={sy(v)}
              y2={sy(v)}
              stroke="#1a1a35"
              strokeDasharray="3,3"
            />
            <text
              x={PL - 4}
              y={sy(v) + 4}
              textAnchor="end"
              fill="#4a4a72"
              fontSize={9}
            >
              {v}
            </text>
            <line
              x1={sx(v)}
              x2={sx(v)}
              y1={PT}
              y2={H - PB}
              stroke="#1a1a35"
              strokeDasharray="3,3"
            />
            <text
              x={sx(v)}
              y={H - PB + 14}
              textAnchor="middle"
              fill="#4a4a72"
              fontSize={9}
            >
              {v}
            </text>
          </g>
        ))}
        <line
          x1={sx(0)}
          y1={sy(0)}
          x2={sx(1)}
          y2={sy(1)}
          stroke="#2a2a45"
          strokeDasharray="4,4"
        />
        {lines.map(({ key, color, dash }) => (
          <path
            key={key}
            d={toPath(key)}
            fill="none"
            stroke={color}
            strokeWidth={key === "gb" ? 2.5 : 1.8}
            strokeDasharray={dash}
          />
        ))}
        <text
          x={(PL + W - PR) / 2}
          y={H}
          textAnchor="middle"
          fill="#4a4a72"
          fontSize={10}
        >
          FPR
        </text>
      </svg>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12, marginTop: 8 }}>
        {lines.map(({ label, color }) => (
          <div
            key={label}
            style={{ display: "flex", alignItems: "center", gap: 5 }}
          >
            <div
              style={{
                width: 20,
                height: 2,
                background: color,
                borderRadius: 1,
              }}
            />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: "#4a4a72",
              }}
            >
              {label}
            </span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

export function FeatureImportanceChart() {
  const [hov, setHov] = useState(null);
  const maxVal = 0.142;
  return (
    <ChartCard title="Feature Importance" sub="Random Forest - Top 10 features">
      <div>
        {FEATURES.map((d, i) => {
          const pct = (d.importance / maxVal) * 100;
          const color =
            d.importance > 0.1
              ? "#ffb800"
              : d.importance > 0.06
                ? "#00e5ff"
                : "#4a4a72";
          return (
            <div
              key={d.feature}
              onMouseEnter={() => setHov(i)}
              onMouseLeave={() => setHov(null)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 10,
                marginBottom: 7,
                cursor: "default",
              }}
            >
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 10,
                  color: "#9090a0",
                  width: 44,
                  textAlign: "right",
                  flexShrink: 0,
                }}
              >
                {d.feature}
              </span>
              <div
                style={{
                  flex: 1,
                  height: 18,
                  background: "#1a1a35",
                  borderRadius: 3,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    height: "100%",
                    width: `${pct}%`,
                    background: color,
                    borderRadius: 3,
                    opacity: hov === null || hov === i ? 1 : 0.35,
                    transition: "opacity 0.2s",
                  }}
                />
              </div>
              <span
                style={{
                  fontFamily: "monospace",
                  fontSize: 10,
                  color,
                  width: 36,
                  flexShrink: 0,
                }}
              >
                {d.importance.toFixed(3)}
              </span>
            </div>
          );
        })}
      </div>
    </ChartCard>
  );
}

export function TemporalChart() {
  const [hov, setHov] = useState(null);
  const maxVol = Math.max(...TEMPORAL.map((d) => d.volume));
  const maxFr = Math.max(...TEMPORAL.map((d) => d.fraud));
  const H = 180,
    barW = 13,
    gap = 3;
  const totalW = TEMPORAL.length * (barW + gap) + 40;
  return (
    <ChartCard
      title="Temporal Analysis"
      sub="Transaction volume and fraud count by hour of day"
    >
      <div style={{ overflowX: "auto" }}>
        <svg
          width={totalW}
          height={H + 30}
          viewBox={`0 0 ${totalW} ${H + 30}`}
          style={{ display: "block" }}
        >
          {TEMPORAL.map((d, i) => {
            const x = 20 + i * (barW + gap);
            const volH = (d.volume / maxVol) * H;
            const frH = (d.fraud / maxFr) * H;
            const isHov = hov === i;
            return (
              <g
                key={i}
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
                style={{ cursor: "default" }}
              >
                <rect
                  x={x}
                  y={H - volH}
                  width={barW}
                  height={volH}
                  fill="#00e5ff"
                  opacity={isHov ? 0.5 : 0.2}
                  rx={2}
                />
                <rect
                  x={x}
                  y={H - frH}
                  width={barW}
                  height={frH}
                  fill="#ff2d55"
                  opacity={isHov ? 1 : 0.75}
                  rx={2}
                />
                {i % 4 === 0 && (
                  <text
                    x={x + barW / 2}
                    y={H + 14}
                    textAnchor="middle"
                    fill="#4a4a72"
                    fontSize={9}
                  >
                    {d.hour}h
                  </text>
                )}
                {isHov && (
                  <g>
                    <rect
                      x={Math.min(x - 10, totalW - 80)}
                      y={Math.max(4, H - volH - 46)}
                      width={72}
                      height={38}
                      fill="#0b0b18"
                      stroke="#1a1a35"
                      rx={4}
                    />
                    <text
                      x={Math.min(x - 10, totalW - 80) + 36}
                      y={Math.max(4, H - volH - 30)}
                      textAnchor="middle"
                      fill="#00e5ff"
                      fontSize={9}
                    >
                      Vol: {d.volume}
                    </text>
                    <text
                      x={Math.min(x - 10, totalW - 80) + 36}
                      y={Math.max(4, H - volH - 14)}
                      textAnchor="middle"
                      fill="#ff2d55"
                      fontSize={9}
                    >
                      Fraud: {d.fraud}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          <line x1={20} x2={totalW - 10} y1={H} y2={H} stroke="#1a1a35" />
        </svg>
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
        {[
          ["Volume", "#00e5ff", 0.35],
          ["Fraud Count", "#ff2d55", 0.85],
        ].map(([l, c, o]) => (
          <div
            key={l}
            style={{ display: "flex", alignItems: "center", gap: 5 }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                background: c,
                opacity: o,
              }}
            />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: "#4a4a72",
              }}
            >
              {l}
            </span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}

export function AmountDistChart() {
  const [hov, setHov] = useState(null);
  const maxVal = Math.max(...AMOUNTS.map((d) => d.legit));
  const H = 160,
    groupW = 52,
    gap = 10,
    barW = 20;
  const totalW = AMOUNTS.length * (groupW + gap) + 40;
  return (
    <ChartCard
      title="Amount Distribution"
      sub="Legitimate vs Fraud by transaction amount range"
    >
      <div style={{ overflowX: "auto" }}>
        <svg
          width={totalW}
          height={H + 36}
          viewBox={`0 0 ${totalW} ${H + 36}`}
          style={{ display: "block" }}
        >
          {AMOUNTS.map((d, i) => {
            const x = 20 + i * (groupW + gap);
            const lH = (d.legit / maxVal) * H;
            const fH = (d.fraud / maxVal) * H;
            const isHov = hov === i;
            return (
              <g
                key={i}
                onMouseEnter={() => setHov(i)}
                onMouseLeave={() => setHov(null)}
                style={{ cursor: "default" }}
              >
                <rect
                  x={x}
                  y={H - lH}
                  width={barW}
                  height={lH}
                  fill="#00e5ff"
                  opacity={isHov ? 0.65 : 0.3}
                  rx={2}
                />
                <rect
                  x={x + barW + 2}
                  y={H - fH}
                  width={barW}
                  height={fH}
                  fill="#ff2d55"
                  opacity={isHov ? 1 : 0.8}
                  rx={2}
                />
                <text
                  x={x + barW}
                  y={H + 14}
                  textAnchor="middle"
                  fill="#4a4a72"
                  fontSize={7}
                >
                  {d.range}
                </text>
                {isHov && (
                  <g>
                    <rect
                      x={Math.min(x - 6, totalW - 80)}
                      y={Math.max(4, H - lH - 46)}
                      width={76}
                      height={38}
                      fill="#0b0b18"
                      stroke="#1a1a35"
                      rx={4}
                    />
                    <text
                      x={Math.min(x - 6, totalW - 80) + 38}
                      y={Math.max(4, H - lH - 30)}
                      textAnchor="middle"
                      fill="#00e5ff"
                      fontSize={9}
                    >
                      Legit: {d.legit.toLocaleString()}
                    </text>
                    <text
                      x={Math.min(x - 6, totalW - 80) + 38}
                      y={Math.max(4, H - lH - 14)}
                      textAnchor="middle"
                      fill="#ff2d55"
                      fontSize={9}
                    >
                      Fraud: {d.fraud}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
          <line x1={20} x2={totalW - 10} y1={H} y2={H} stroke="#1a1a35" />
        </svg>
      </div>
      <div style={{ display: "flex", gap: 16, marginTop: 8 }}>
        {[
          ["Legitimate", "#00e5ff", 0.4],
          ["Fraud", "#ff2d55", 0.85],
        ].map(([l, c, o]) => (
          <div
            key={l}
            style={{ display: "flex", alignItems: "center", gap: 5 }}
          >
            <div
              style={{
                width: 12,
                height: 12,
                borderRadius: 2,
                background: c,
                opacity: o,
              }}
            />
            <span
              style={{
                fontFamily: "monospace",
                fontSize: 10,
                color: "#4a4a72",
              }}
            >
              {l}
            </span>
          </div>
        ))}
      </div>
    </ChartCard>
  );
}
