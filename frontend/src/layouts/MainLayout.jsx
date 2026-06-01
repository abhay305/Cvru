import React from 'react';
import Navbar from '../components/Navbar';

export default function MainLayout({ children, page, setPage }) {
  const COLORS = {
    navyMid: "#112240",
    navyLight: "#1a3560",
    gold: "#c8a951",
    goldLight: "#e8c96a",
    accent: "#4fc3f7",
    white: "#f0f4ff",
    gray: "#8892a4",
    border: "#1e3a5f"
  };

  const FONT = "'Playfair Display', Georgia, serif";
  const FONTB = "'DM Sans', 'Segoe UI', sans-serif";

  const isLoginPage = page === "login";

  // Navigation handlers to scroll to top seamlessly when clicking footer links
  const handleNav = (targetPage) => {
    setPage(targetPage);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div style={{ background: "#0a1628", minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      {!isLoginPage && <Navbar page={page} setPage={setPage} />}
      
      <div style={{ flex: "1 0 auto" }}>
        {children}
      </div>

      {!isLoginPage && (
        <footer style={{
          background: COLORS.navyMid,
          borderTop: `1px solid ${COLORS.border}`,
          padding: "60px 24px 30px",
          marginTop: "auto",
          width: "100%",
          fontFamily: FONTB
        }}>
          {/* Main Footer Matrix Grid */}
          <div style={{
            maxWidth: 1100,
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
            gap: 40,
            textAlign: "left",
            marginBottom: 40
          }}>
            
            {/* Column 1: Department About Capsule */}
            <div>
              <h4 style={{ fontFamily: FONT, color: COLORS.gold, fontSize: 18, marginBottom: 16 }}>
                CVRU CSE Dept.
              </h4>
              <p style={{ color: COLORS.gray, fontSize: 13, lineHeight: 1.6, marginBottom: 20 }}>
                Shaping future technologists with world-class education, research, and innovation. Empowering students to excel in the global software landscape.
              </p>
              {/* Social and External Resource Badges */}
              <div style={{ display: "flex", gap: 12, alignItems: "center" }}>
                {/* Instagram Visual Anchor */}
                <a 
                  href="https://www.instagram.com/p/DW-rz3NiF8-/?igsh" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 36, height: 36, borderRadius: 8, background: `${COLORS.gold}15`,
                    color: COLORS.gold, border: `1px solid ${COLORS.gold}33`, textDecoration: "none",
                    fontSize: 16, transition: "all 0.2s"
                  }}
                  title="Official Instagram"
                  onMouseEnter={e => { e.currentTarget.style.background = COLORS.gold; e.currentTarget.style.color = COLORS.navyMid; }}
                  onMouseLeave={e => { e.currentTarget.style.background = `${COLORS.gold}15`; e.currentTarget.style.color = COLORS.gold; }}
                >
                  📸
                </a>
                {/* Official University Portal Anchor */}
                <a 
                  href="https://www.cvru.ac.in" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  style={{
                    display: "inline-flex", alignItems: "center", justifyContent: "center",
                    width: 36, height: 36, borderRadius: 8, background: `${COLORS.accent}15`,
                    color: COLORS.accent, border: `1px solid ${COLORS.accent}33`, textDecoration: "none",
                    fontSize: 16, transition: "all 0.2s"
                  }}
                  title="Official Website"
                  onMouseEnter={e => { e.currentTarget.style.background = COLORS.accent; e.currentTarget.style.color = COLORS.navyMid; }}
                  onMouseLeave={e => { e.currentTarget.style.background = `${COLORS.accent}15`; e.currentTarget.style.color = COLORS.accent; }}
                >
                  🌐
                </a>
              </div>
            </div>

            {/* Column 2: System Quick Links Map */}
            <div>
              <h4 style={{ fontFamily: FONT, color: COLORS.white, fontSize: 16, marginBottom: 16, letterSpacing: "0.5px" }}>
                Quick Links
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 10 }}>
                <li>
                  <span onClick={() => handleNav("home")} style={{ color: COLORS.gray, fontSize: 13, cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = COLORS.gold} onMouseLeave={e => e.target.style.color = COLORS.gray}>
                    Home Dashboard
                  </span>
                </li>
                <li>
                  <span onClick={() => handleNav("departments")} style={{ color: COLORS.gray, fontSize: 13, cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = COLORS.gold} onMouseLeave={e => e.target.style.color = COLORS.gray}>
                    Academic Departments
                  </span>
                </li>
                <li>
                  <span onClick={() => handleNav("notices")} style={{ color: COLORS.gray, fontSize: 13, cursor: "pointer", transition: "color 0.2s" }} onMouseEnter={e => e.target.style.color = COLORS.gold} onMouseLeave={e => e.target.style.color = COLORS.gray}>
                    Notice Board
                  </span>
                </li>
              </ul>
            </div>

            {/* Column 3: Contact Interface Hub */}
            <div>
              <h4 style={{ fontFamily: FONT, color: COLORS.white, fontSize: 16, marginBottom: 16, letterSpacing: "0.5px" }}>
                Contact Support
              </h4>
              <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 12, color: COLORS.gray, fontSize: 13 }}>
                <li style={{ display: "flex", alignItems: "flex-start", gap: 8 }}>
                  <span>📍</span>
                  <span>Bhagwanpur, Vaishali, Bihar – 844114</span>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span>📧</span>
                  <a href="mailto:hod.cse@cvru.ac.in" style={{ color: COLORS.gray, textDecoration: "none" }} onMouseEnter={e => e.target.style.color = COLORS.accent} onMouseLeave={e => e.target.style.color = COLORS.gray}>
                    hod.cse@cvru.ac.in
                  </a>
                </li>
                <li style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <span>📞</span>
                  <span>+91-7712-XXXXXX</span>
                </li>
              </ul>
            </div>

          </div>

          {/* Dividing Rule Separator */}
          <div style={{ width: "100%", height: 1, background: COLORS.border, maxWidth: 1100, margin: "0 auto 24px" }} />

          {/* Bottom Copyright Meta Banner */}
          <div style={{ textTransform: "uppercase", letterSpacing: "1px", fontSize: 11, color: COLORS.white, textAlign: "center" }}>
            © 2026 CVRU CSE Department. Affiliated to AICTE Universities. All rights reserved.
          </div>
        </footer>
      )}
    </div>
  );
}