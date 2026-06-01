import React from 'react';

export default function Badge({ label, color = "#c8a951" }) {
  return (
    <span style={{
      background: `${color}22`, color: color, border: `1px solid ${color}44`,
      borderRadius: 20, padding: "2px 10px", fontSize: 11, fontFamily: "'DM Sans', sans-serif",
      fontWeight: 600, letterSpacing: "0.5px",
    }}>{label}</span>
  );
}