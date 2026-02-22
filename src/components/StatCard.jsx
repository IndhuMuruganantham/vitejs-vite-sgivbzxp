import React from "react";

const colorMap = {
  accent: { top: "#00e5ff", text: "#00e5ff", border: "rgba(0,229,255,0.2)" },
  danger: { top: "#ff2d55", text: "#ff2d55", border: "rgba(255,45,85,0.2)"  },
  safe:   { top: "#00e096", text: "#00e096", border: "rgba(0,224,150,0.2)"  },
  warn:   { top: "#ffb800", text: "#ffb800", border: "rgba(255,184,0,0.2)"  },
};

export default function StatCard({ label, value, sub, color = "accent", icon }) {
  const c = colorMap[color];
  return (
    <div
      onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-3px)")}
      onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
      style={{
        position: "relative",
        background: "#101023",
        border: `1px solid ${c.border}`,
        borderRadius: 16,
        padding: 24,
        overflow: "hidden",
        transition: "transform 0.2s",
        cursor: "default",
      }}
    >
      {/* top color bar */}
      <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: 2, background: c.top }} />

      <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between" }}>
        <div>
          <p style={{ fontFamily: "monospace", fontSize: 10, letterSpacing: 3, textTransform: "uppercase", color: "#4a4a72", marginBottom: 8 }}>
            {label}
          </p>
          <p style={{ fontFamily: "'Bebas Neue', cursive", fontSize: 48, color: c.text, lineHeight: 1, margin: 0 }}>
            {value}
          </p>
          <p style={{ fontFamily: "monospace", fontSize: 11, color: "#4a4a72", marginTop: 6 }}>
            {sub}
          </p>
        </div>
        {icon && (
          <span style={{ fontSize: 28, opacity: 0.2, color: c.text }}>{icon}</span>
        )}
      </div>
    </div>
  );
}
