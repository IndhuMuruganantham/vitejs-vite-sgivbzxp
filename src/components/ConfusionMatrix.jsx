import React from "react";

export default function ConfusionMatrix() {
  const tp = 14, fp = 0, fn = 26, tn = 1960, total = 2000;

  const cells = [
    { label: "True Negative",  value: tn, sub: "Correct Legit",  color: "#00e096", bg: "rgba(0,224,150,0.08)"  },
    { label: "False Positive", value: fp, sub: "Legit → Fraud",  color: "#ffb800", bg: "rgba(255,184,0,0.08)"  },
    { label: "False Negative", value: fn, sub: "Fraud → Legit",  color: "#ff2d55", bg: "rgba(255,45,85,0.08)"  },
    { label: "True Positive",  value: tp, sub: "Correct Fraud",  color: "#00e5ff", bg: "rgba(0,229,255,0.08)"  },
  ];

  const summaries = [
    { label: "Accuracy",  value: ((tp + tn) / total * 100).toFixed(1) + "%", color: "#00e096" },
    { label: "Precision", value: "100%",  color: "#00e5ff" },
    { label: "Recall",    value: "35%",   color: "#ffb800" },
    { label: "F1 Score",  value: "0.519", color: "#ff2d55" },
  ];

  return (
    <div style={{ background: "#101023", border: "1px solid #1a1a35", borderRadius: 16, padding: 24 }}>
      <p style={{ fontWeight: 600, fontSize: 14, color: "white", margin: "0 0 4px" }}>Confusion Matrix</p>
      <p style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", margin: "0 0 20px" }}>
        Gradient Boosting — Test set (n=2,000)
      </p>

      <div style={{ display: "grid", gridTemplateColumns: "auto 1fr 1fr", gap: 10, alignItems: "center" }}>
        {/* corner */}
        <div />
        {/* col headers */}
        {["Predicted Legit", "Predicted Fraud"].map((h) => (
          <div key={h} style={{ textAlign: "center", fontFamily: "monospace", fontSize: 10, color: "#4a4a72", textTransform: "uppercase", letterSpacing: 1 }}>
            {h}
          </div>
        ))}

        {/* rows */}
        {["Actual Legit", "Actual Fraud"].map((row, ri) => [
          <div key={row} style={{ fontFamily: "monospace", fontSize: 10, color: "#4a4a72", textTransform: "uppercase", textAlign: "right", paddingRight: 10 }}>
            {row}
          </div>,
          ...[0, 1].map((ci) => {
            const cell = cells[ri * 2 + ci];
            return (
              <div
                key={ci}
                onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.03)")}
                onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
                style={{
                  background: cell.bg,
                  border: `1px solid ${cell.color}25`,
                  borderRadius: 12,
                  padding: 20,
                  textAlign: "center",
                  transition: "transform 0.2s",
                  cursor: "default",
                }}
              >
                <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 40, color: cell.color, margin: 0 }}>
                  {cell.value.toLocaleString()}
                </p>
                <p style={{ fontFamily: "monospace", fontSize: 9, color: cell.color, opacity: 0.8, margin: "4px 0 2px" }}>
                  {cell.label}
                </p>
                <p style={{ fontFamily: "monospace", fontSize: 8, color: "#4a4a72", margin: 0 }}>
                  {cell.sub}
                </p>
              </div>
            );
          }),
        ])}
      </div>

      {/* summary */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(4,1fr)", gap: 12, marginTop: 20, paddingTop: 20, borderTop: "1px solid #1a1a35" }}>
        {summaries.map(({ label, value, color }) => (
          <div key={label} style={{ textAlign: "center" }}>
            <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 28, color, margin: 0 }}>{value}</p>
            <p style={{ fontFamily: "monospace", fontSize: 9, color: "#4a4a72", textTransform: "uppercase", letterSpacing: 1, margin: "2px 0 0" }}>
              {label}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
