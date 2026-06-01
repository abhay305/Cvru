import React, { useEffect, useState } from 'react';
import { subjectAPI } from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Badge from '../components/Badge';

export default function Subjects() {
  const [sem, setSem] = useState(1);
  const [subjects, setSubjects] = useState([]);

  useEffect(() => {
    subjectAPI.getBySem(sem).then(res => setSubjects(res.data)).catch(err => console.error(err));
  }, [sem]);

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px 80px" }}>
      <SectionTitle title="Subjects & Study Material" subtitle="Browse semester-wise subjects and download notes." />
      <div style={{ display: "flex", gap: 8, justifyContent: "center", marginBottom: 40 }}>
        {[1, 2, 3, 4, 5, 6, 7, 8].map(s => (
          <button key={s} onClick={() => setSem(s)} style={{ background: sem === s ? `linear-gradient(135deg,#c8a951,#e8c96a)` : "#0d1f3c", border: "1px solid #1e3a5f", borderRadius: 10, padding: "8px 20px", color: sem === s ? "#0a1628" : "#b0bcd4", fontWeight: 700, cursor: "pointer" }}>Sem {s}</button>
        ))}
      </div>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        {subjects.map(s => (
          <div key={s.code} style={{ background: "#0d1f3c", border: "1px solid #1e3a5f", borderRadius: 14, padding: "20px 24px", display: "flex", alignItems: "center", gap: 16 }}>
            <div style={{ background: "#4fc3f722", color: "#4fc3f7", padding: "4px 12px", borderRadius: 8, fontWeight: 700 }}>{s.code}</div>
            <div style={{ flex: 1 }}>
              <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#fff", fontWeight: 600 }}>{s.name}</div>
              <div style={{ fontSize: 12, color: "#8892a4" }}>Faculty: {s.faculty}</div>
            </div>
            <Badge label={`${s.credits} Credits`} color="#c8a951" />
          </div>
        ))}
      </div>
    </div>
  );
}