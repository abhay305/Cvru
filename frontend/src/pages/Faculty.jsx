import React, { useEffect, useState } from 'react';
import { facultyAPI } from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Avatar from '../components/Avatar';
import Badge from '../components/Badge';

export default function Faculty() {
  const [faculty, setFaculty] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedFaculty, setSelectedFaculty] = useState(null);

  useEffect(() => {
    facultyAPI.getAll()
      .then(res => setFaculty(res.data))
      .catch(err => console.error("Faculty context pipeline handling mapping exception:", err));
  }, []);

  // Detailed Profile Rendering Mode Window Check
  if (selectedFaculty) {
    return (
      <div style={{
        maxWidth: 800,
        margin: "0 auto",
        padding: "120px 24px 80px",
        color: "#fff"
      }}>
        
        <button
          onClick={() => setSelectedFaculty(null)}
          style={{
            background: "linear-gradient(135deg,#c8a951,#e8c96a)",
            border: "none",
            padding: "10px 24px",
            borderRadius: 8,
            cursor: "pointer",
            fontWeight: 700,
            color: "#0a1628",
            fontSize: 14,
            marginBottom: 24,
            display: "inline-flex",
            alignItems: "center",
            gap: 8,
            transition: "opacity 0.2s"
          }}
          onMouseEnter={e => e.currentTarget.style.opacity = 0.9}
          onMouseLeave={e => e.currentTarget.style.opacity = 1}
        >
          ← Back to Directory
        </button>

        <div style={{
          background: "#0d1f3c",
          padding: "40px",
          borderRadius: "16px",
          border: "1px solid #1e3a5f",
          boxShadow: "0 20px 40px rgba(0,0,0,0.4)"
        }}>
          {/* Header Layout Row inside Profile Structure */}
          <div style={{ display: "flex", alignItems: "center", gap: 24, flexWrap: "wrap", marginBottom: 32 }}>
            <Avatar initials={selectedFaculty.img} size={90} />
            <div>
              <h1 style={{ fontFamily: "'Playfair Display', serif", fontSize: "clamp(1.8rem, 4vw, 2.4rem)", margin: "0 0 8px" }}>
                {selectedFaculty.name}
              </h1>
              <div style={{ fontSize: 14, color: "#c8a951", fontWeight: 600 }}>
                {selectedFaculty.designation}
              </div>
            </div>
          </div>

          {/* Details Table Matrix */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16, borderTop: "1px solid #1e3a5f", paddingTop: 24 }}>
            <div>
              <span style={{ color: "#8892a4", fontSize: 13, display: "block", marginBottom: 4 }}>QUALIFICATION</span>
              <span style={{ fontSize: 15, color: "#f0f4ff" }}>{selectedFaculty.qual}</span>
            </div>
            <div>
              <span style={{ color: "#8892a4", fontSize: 13, display: "block", marginBottom: 4 }}>EXPERIENCE METRIC</span>
              <span style={{ fontSize: 15, color: "#f0f4ff" }}>{selectedFaculty.exp}</span>
            </div>
            <div>
              <span style={{ color: "#8892a4", fontSize: 13, display: "block", marginBottom: 4 }}>SPECIALIZATION RESEARCH BLOCK</span>
              <span style={{ fontSize: 15, color: "#4fc3f7" }}>{selectedFaculty.spec}</span>
            </div>
            <div>
              <span style={{ color: "#8892a4", fontSize: 13, display: "block", marginBottom: 4 }}>ASSIGNED ACADEMIC SUBJECTS</span>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginTop: 6 }}>
                {/* Shield logic parameter to check if subjects array exists safely */}
                {selectedFaculty.subjects && selectedFaculty.subjects.length > 0 ? (
                  selectedFaculty.subjects.map(s => <Badge key={s} label={s} color="#b0bcd4" />)
                ) : (
                  <span style={{ fontSize: 14, color: "#8892a4" }}>No core subject tracks assigned.</span>
                )}
              </div>
            </div>
          </div>

        </div>
      </div>
    );
  }

  const filtered = faculty.filter(f =>
    f.name.toLowerCase().includes(search.toLowerCase()) || f.spec.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px 80px" }}>
      <SectionTitle title="Faculty Members" subtitle="Meet the dedicated educators of CVRU CSE Department." />
      
      <input
        placeholder="🔍 Search faculty by name or specialization..."
        value={search} 
        onChange={e => setSearch(e.target.value)}
        style={{ width: "100%", maxWidth: 500, margin: "0 auto 40px", display: "block", background: "#0d1f3c", border: "1px solid #1e3a5f", borderRadius: 12, padding: "12px 18px", color: "#fff", outline: "none" }}
      />
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {filtered.map(f => (
          <Card key={f._id} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
            <div>
              <div style={{ display: "flex", gap: 16, alignItems: "flex-start", marginBottom: 16 }}>
                <Avatar initials={f.img} size={56} />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#fff", fontWeight: 600 }}>{f.name}</div>
                  <div style={{ fontSize: 12, color: "#c8a951", marginTop: 2 }}>{f.designation}</div>
                  <div style={{ fontSize: 11, color: "#8892a4", marginTop: 2 }}>{f.qual}</div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#b0bcd4" }}>
                Specialization: <span style={{ color: "#4fc3f7" }}>{f.spec}</span>
              </div>
            </div>

            {/* View Profile Vector Action Key */}
            <div style={{ display: "flex", justifyContent: "flex-end", marginTop: 16 }}>
              <div
                onClick={() => setSelectedFaculty(f)}
                style={{
                  width: 36,
                  height: 36,
                  borderRadius: "50%",
                  background: "#c8a951",
                  color: "#0a1628",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  cursor: "pointer",
                  fontWeight: 700,
                  transition: "transform 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                title="View Full Profile Details"
              >
                →
              </div>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}