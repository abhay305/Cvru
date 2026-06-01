import heroBg from '../assets/hero.png';
import React, { useEffect, useRef, useState } from 'react';
import { noticeAPI, facultyAPI } from '../services/api';
import { useCounter } from '../hooks/useCounter';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Badge from '../components/Badge';

export default function Home({ setPage }) {
  const statsRef = useRef(null);
  const [statsVisible, setStatsVisible] = useState(false);
  const [notices, setNotices] = useState([]);
  const [faculty, setFaculty] = useState([]);

  useEffect(() => {
    const loadHomeData = async () => {
      try {
        const nRes = await noticeAPI.getAll();
        setNotices(nRes.data.slice(0, 5));
        const fRes = await facultyAPI.getAll();
        setFaculty(fRes.data.slice(0, 3));
      } catch (err) {
        console.error("Failed loading home statistics components mapping", err);
      }
    };
    loadHomeData();

    const obs = new IntersectionObserver(([e]) => { if (e.isIntersecting) setStatsVisible(true); }, { threshold: 0.3 });
    if (statsRef.current) obs.observe(statsRef.current);
    return () => obs.disconnect();
  }, []);

  const STATS = [
    { label: "Students Enrolled", value: 24000, suffix: "+" },
    { label: "Expert Faculty", value: 120, suffix: "+" },
    { label: "Departments", value: 20, suffix: "" },
    { label: "Placement Rate", value: 94, suffix: "%" },
  ];

  return (
    <div>
      <section style={{
        minHeight: "100vh", display: "flex", flexDirection: "column",
        alignItems: "center", justifyContent: "center", textAlign: "center",
        padding: "80px 24px 60px",
        background: `
        linear-gradient(
      rgba(10,22,40,0.55),
      rgba(10,22,40,0.55)
),
url(${heroBg})
center/cover no-repeat
`,
        position: "relative", overflow: "hidden",
      }}>
        <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.4rem,7vw,5rem)", color: "#f0f4ff", lineHeight: 1.1, maxWidth: 900, marginBottom: 20 }}>
          Department of<br />
          <span style={{ background: `linear-gradient(135deg,#c8a951,#e8c96a,#4fc3f7)`, WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
            Computer Science &<br />Engineering
          </span>
        </h1>
        <p style={{ fontFamily: "'DM Sans', sans-serif", fontSize: "clamp(1rem,2vw,1.15rem)", color: "#b0bcd4", maxWidth: 600, marginBottom: 40 }}>
          Shaping future technologists with world-class education, research, and innovation.
        </p>
        <div style={{ display: "flex", gap: 16 }}>
          <button onClick={() => setPage("departments")} style={{ background: `linear-gradient(135deg,#c8a951,#e8c96a)`, border: "none", borderRadius: 12, padding: "14px 32px", color: "#0a1628", fontWeight: 700, cursor: "pointer" }}>Explore Departments</button>
          <button onClick={() => setPage("notices")} style={{ background: "none", border: `1px solid #1e3a5f`, borderRadius: 12, padding: "14px 32px", color: "#f0f4ff", cursor: "pointer" }}>Latest Notices →</button>
        </div>
      </section>

      <section ref={statsRef} style={{ background: "#112240", borderTop: `1px solid #1e3a5f`, borderBottom: `1px solid #1e3a5f`, padding: "56px 24px" }}>
        <div style={{ maxWidth: 900, margin: "0 auto", display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: 32, textAlign: "center" }}>
          {STATS.map((s) => {
            const count = useCounter(s.value, statsVisible);
            return (
              <div key={s.label}>
                <div style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(2.4rem,5vw,3.2rem)", color: "#c8a951", fontWeight: 700 }}>{count}{s.suffix}</div>
                <div style={{ color: "#8892a4", fontSize: 14, marginTop: 6 }}>{s.label}</div>
              </div>
            );
          })}
        </div>
      </section>

      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px" }}>
        <SectionTitle title="Notice Board" subtitle="Stay updated with announcements." />
        <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
          {notices.map(n => (
            <div key={n._id} style={{ background: "#0d1f3c", border: `1px solid ${n.urgent ? "#c8a95155" : "#1e3a5f"}`, borderLeft: `4px solid ${n.urgent ? "#c8a951" : "#4fc3f7"}`, borderRadius: 12, padding: "16px 20px", display: "flex", alignItems: "center", gap: 16 }}>
              {n.urgent && <span style={{ fontSize: 10, background: `#c8a95122`, color: "#c8a951", border: "1px solid #c8a95144", borderRadius: 20, padding: "2px 10px" }}>URGENT</span>}
              <span style={{ flex: 1, color: "#f0f4ff", fontSize: 14 }}>{n.title}</span>
              <Badge label={n.tag} color="#4fc3f7" />
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}