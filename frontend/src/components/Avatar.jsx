import React from 'react';

export default function Avatar({ initials, size = 48, color = "#c8a951" }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${color}33, ${color}66)`,
      border: `2px solid ${color}55`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontFamily: "'Playfair Display', Georgia, serif", fontWeight: 700, fontSize: size * 0.3,
      color: color, flexShrink: 0,
    }}>{initials}</div>
  );
}