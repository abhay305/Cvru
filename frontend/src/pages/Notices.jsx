import React, { useEffect, useState } from 'react';
import { noticeAPI } from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Badge from '../components/Badge';

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [filter, setFilter] = useState("All");

  useEffect(() => {
    noticeAPI.getAll().then(res => setNotices(res.data)).catch(err => console.error(err));
  }, []);

  const filtered = filter === "All" ? notices : notices.filter(n => n.tag === filter);

  return (
    <div style={{ maxWidth: 900, margin: "0 auto", padding: "100px 24px 80px" }}>
      <SectionTitle title="Notice Board" subtitle="All official announcements from the department." />
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 36 }}>
        {["All", "Exam", "Event", "Academic"].map(t => (
          <button key={t} onClick={() => setFilter(t)} style={{ background: filter === t ? "#4fc3f722" : "#0d1f3c", border: `1px solid ${filter === t ? "#4fc3f7" : "#1e3a5f"}`, borderRadius: 20, padding: "6px 18px", color: filter === t ? "#4fc3f7" : "#8892a4", cursor: "pointer" }}>{t}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {filtered.map(n => (
          <div key={n._id} style={{ background: "#0d1f3c", border: `1px solid ${n.urgent ? "#c8a95144" : "#1e3a5f"}`, borderLeft: `5px solid ${n.urgent ? "#c8a951" : "#4fc3f7"}`, borderRadius: 14, padding: "20px 24px" }}>
            <div style={{ display: "flex", marginBottom: 10 }}>
              {n.urgent && <Badge label="URGENT" color="#c8a951" />}
              <span style={{ fontSize: 12, color: "#8892a4", marginLeft: "auto" }}>{n.date}</span>
            </div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 16, color: "#fff" }}>{n.title}</div>
          </div>
        ))}
      </div>
    </div>
  );
}