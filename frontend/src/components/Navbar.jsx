import logo from '../assets/logo12.png';
import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import Avatar from './Avatar';

export default function Navbar({ page, setPage }) {
  const { user, logout } = useContext(AuthContext);
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { label: "Home", id: "home" },
    { label: "Departments", id: "departments" },
    { label: "Faculty", id: "faculty" },
    { label: "Subjects", id: "subjects" },
    { label: "Facilities", id: "facilities" },
    { label: "Offices", id: "offices" },
    { label: "Notices", id: "notices" },
    { label: "Placements", id: "placement" }
  ];

  return (
    <nav style={{
      position: "fixed", top: 0, left: 0, right: 0, zIndex: 100,
      background: `#0a1628ee`, backdropFilter: "blur(16px)",
      borderBottom: `1px solid #1e3a5f`,
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "0 24px", height: 64,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, cursor: "pointer" }} onClick={() => setPage("home")}>
        <img
  src={logo}
  alt="CVRU Logo"
  style={{
    width: 42,
    height: 42,
    borderRadius: 10,
    objectFit: "cover"
  }}
/>
        <div>
          <div style={{ fontFamily: "'Playfair Display', serif", fontWeight: 700, fontSize: 15, color: "#f0f4ff", lineHeight: 1.2 }}>CVRU — CSE Dept.</div>
          <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 10, color: "#c8a951", letterSpacing: "1px" }}>Vaishali, Bihar</div>
        </div>
      </div>

      <div style={{ display: "flex", gap: 4, alignItems: "center" }} className="desktop-nav">
        {navLinks.map(l => (
          <button key={l.id} onClick={() => setPage(l.id)} style={{
            background: page === l.id ? `#c8a95122` : "none",
            border: page === l.id ? `1px solid #c8a95144` : "1px solid transparent",
            borderRadius: 8, padding: "6px 12px", color: page === l.id ? "#c8a951" : "#b0bcd4",
            fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer", transition: "all 0.2s",
          }}>{l.label}</button>
        ))}
      </div>

      <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
        {user ? (
          <>
            {user.role === "admin" && (
              <button onClick={() => setPage("admin")} style={{
                background: `#c8a95122`, border: `1px solid #c8a95155`,
                borderRadius: 8, padding: "6px 14px", color: "#c8a951",
                fontFamily: "'DM Sans', sans-serif", fontSize: 13, cursor: "pointer",
              }}>⚙ Dashboard</button>
            )}
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <Avatar initials={user.name.slice(0, 2).toUpperCase()} size={32} />
              <button onClick={logout} style={{
                background: "none", border: `1px solid #1e3a5f`,
                borderRadius: 8, padding: "6px 12px", color: "#889244",
                fontFamily: "'DM Sans', sans-serif", fontSize: 12, cursor: "pointer",
              }}>Logout</button>
            </div>
          </>
        ) : (
          <button onClick={() => setPage("login")} style={{
            background: `linear-gradient(135deg,#c8a951,#e8c96a)`,
            border: "none", borderRadius: 8, padding: "8px 18px",
            color: "#0a1628", fontFamily: "'DM Sans', sans-serif", fontSize: 13, fontWeight: 700,
            cursor: "pointer",
          }}>Login / Register</button>
        )}
      </div>
    </nav>
  );
}