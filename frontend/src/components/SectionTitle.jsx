import React from 'react';

export default function SectionTitle({ title, subtitle, light = false }) {
  return (
    <div style={{ textAlign: "center", marginBottom: 48 }}>
      <h2 style={{ fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(1.8rem,4vw,2.6rem)", color: "#f0f4ff", margin: "0 0 12px", letterSpacing: "-0.5px" }}>
        {title}
      </h2>
      {subtitle && <p style={{ fontFamily: "'DM Sans', sans-serif", color: "#8892a4", fontSize: 16, maxWidth: 540, margin: "0 auto" }}>{subtitle}</p>}
      <div style={{ width: 64, height: 3, background: `linear-gradient(90deg,#c8a951,#4fc3f7)`, borderRadius: 2, margin: "16px auto 0" }} />
    </div>
  );
}