import React from 'react';

export default function Card({ children, style = {} }) {
  return (
    <div style={{
      background: "#0d1f3c", border: `1px solid #1e3a5f`,
      borderRadius: 16, padding: 24, transition: "transform 0.2s, box-shadow 0.2s",
      ...style,
    }}
      onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-4px)"; e.currentTarget.style.boxShadow = `0 12px 40px #00000055`; }}
      onMouseLeave={e => { e.currentTarget.style.transform = ""; e.currentTarget.style.boxShadow = ""; }}
    >{children}</div>
  );
}