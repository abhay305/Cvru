import React, { useEffect, useState } from 'react';
import { deptAPI } from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

export default function Departments({ setPage }) {
  const [departments, setDepartments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedDepartment, setSelectedDepartment] = useState(null);
  const [downloading, setDownloading] = useState(false);
  // Naya state placeholder missing syllabus screen trigger karne ke liye
  const [syllabusMissing, setSyllabusMissing] = useState(false);

  useEffect(() => {
    deptAPI.getAll()
      .then(res => {
        setDepartments(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Departments component load execution exception:", err);
        setLoading(false);
      });
  }, []);

  const handleSyllabusDownload = async (code) => {
    setDownloading(true);
    setSyllabusMissing(false); // Reset state before attempting download
    try {
      const response = await deptAPI.downloadSyllabus(code);
      const blob = new Blob([response.data], { type: 'application/pdf' });
      const url = window.URL.createObjectURL(blob);
      
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${code.toUpperCase()}_Syllabus.pdf`);
      document.body.appendChild(link);
      link.click();
      
      link.parentNode.removeChild(link);
      window.URL.revokeObjectURL(url);
      setDownloading(false);
    } catch (err) {
      console.error("Syllabus download failed, triggering fallback screen:", err);
      setDownloading(false);
      // Agar backend se 404 ya koi error aata hai, toh custom coming soon page activate hoga
      setSyllabusMissing(true);
    }
  };

  const handlePrintAnnexure = () => {
    window.print();
  };

  if (loading) {
    return (
      <div style={{ color: '#fff', textAlign: 'center', marginTop: 100, fontFamily: "'DM Sans', sans-serif" }}>
        Executing Database Component Load Query Hook Mapping...
      </div>
    );
  }

  // ─── OPTIMIZED SYLLABUS MISSING FALLBACK VIEW ───
  if (selectedDepartment && syllabusMissing) {
    return (
      <div style={{
        maxWidth: 600,
        margin: "0 auto",
        padding: "140px 24px 100px",
        textAlign: "center",
        color: "#fff",
        fontFamily: "'DM Sans', sans-serif"
      }}>
        <div style={{ fontSize: "80px", marginBottom: "20px" }}>📚</div>
        <h1 style={{ 
          fontFamily: "'Playfair Display', serif", 
          fontSize: "clamp(2rem, 5vw, 3rem)", 
          color: "#c8a951", 
          marginBottom: "16px",
          letterSpacing: "1px"
        }}>
          OOPS........Coming soon
        </h1>
        <p style={{ color: "#8892a4", fontSize: "15px", lineHeight: "1.6", marginBottom: "32px", maxWidth: "450px", margin: "0 auto 32px" }}>
          The official academic syllabus structure matrix for <span style={{ color: "#4fc3f7", fontWeight: "600" }}>{selectedDepartment.name}</span> is currently being updated by the university board.
        </p>
        <button
          onClick={() => setSyllabusMissing(false)} // Wapas Annexure page par jaane ke liye
          style={{
            background: "linear-gradient(135deg,#c8a951,#e8c96a)",
            border: "none",
            padding: "12px 32px",
            borderRadius: "30px",
            cursor: "pointer",
            fontWeight: "700",
            color: "#0a1628",
            fontSize: "14px",
            boxShadow: "0 4px 15px rgba(200,169,81,0.2)"
          }}
        >
          ← Return to Admission Annexure
        </button>
      </div>
    );
  }

  // ─── OFFICIAL ADMISSION ANNEXURE VIEW ───
  if (selectedDepartment) {
    return (
      <div style={{
        maxWidth: 900,
        margin: "0 auto",
        padding: "120px 24px 80px",
        color: "#fff"
      }}>
        <div className="printable-annexure">
          <button
            onClick={() => setSelectedDepartment(null)}
            className="no-print"
            style={{
              width: "42px",
              height: "42px",
              borderRadius: "50%",
              border: "none",
              background: "linear-gradient(135deg,#c8a951,#e8c96a)",
              cursor: "pointer",
              fontSize: "18px",
              fontWeight: "bold",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: "20px",
              boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
              color: "#0a1628"
            }}
          >
            ←
          </button>

          <div style={{
            background: "linear-gradient(145deg,#081528,#10284a)",
            padding: "40px",
            borderRadius: "22px",
            boxShadow: "0 15px 40px rgba(0,0,0,0.5)",
            border: "1px solid #1e3a5f"
          }}>
            
            <div style={{ textAlign: "center", borderBottom: "2px dashed #1e3a5f", paddingBottom: "20px", marginBottom: "30px" }}>
              <h2 style={{ fontFamily: "'Playfair Display', serif", color: "#c8a951", margin: "0 0 4px", fontSize: "24px" }}>
                DR. C.V. RAMAN UNIVERSITY
              </h2>
              <p style={{ color: "#8892a4", fontSize: "12px", margin: "0 0 12px", letterSpacing: "1px" }}>
                KOTA ROAD, BILASPUR, CHHATTISGARH – 495113
              </p>
              <div style={{ 
                display: "inline-block", background: "#4fc3f722", border: "1px solid #4fc3f744", 
                padding: "6px 16px", borderRadius: "4px", fontSize: "13px", fontWeight: "700", color: "#4fc3f7"
              }}>
                ANNEXURE - A: SEAT ALLOCATION & ELIGIBILITY DETAILS (2026-27)
              </div>
            </div>

            <div style={{ display: "flex", alignItems: "center", gap: "18px", marginBottom: "25px" }}>
              <div style={{ fontSize: "40px" }}>{selectedDepartment.icon}</div>
              <h1 style={{ margin: 0, color: "#f0f4ff", fontFamily: "'Playfair Display', serif", fontSize: "22px" }}>
                Course Domain: {selectedDepartment.name}
              </h1>
            </div>

            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "15px",
              marginBottom: "30px"
            }}>
              {[
                ["Department Reference Code", selectedDepartment.code],
                ["Head of Department Signature", selectedDepartment.hod],
                ["Approved Intake Seats", `${selectedDepartment.students} Seats Current Capacity`],
                ["Allocated Lab Infrastructure", `${selectedDepartment.labs} Functional Units`]
              ].map(([title, value]) => (
                <div key={title} style={{ background: "rgba(255,255,255,0.03)", padding: "16px", borderRadius: "12px", border: "1px solid rgba(255,255,255,0.04)" }}>
                  <div style={{ color: "#8892a4", fontSize: "11px", marginBottom: "4px", fontWeight: "600" }}>{title.toUpperCase()}</div>
                  <div style={{ color: "#f0f4ff", fontWeight: "600", fontSize: "14px" }}>{value}</div>
                </div>
              ))}
            </div>

            <div style={{ background: "rgba(200,169,81,0.03)", padding: "20px", borderRadius: "14px", border: "1px solid rgba(200,169,81,0.15)", marginBottom: "25px" }}>
              <h4 style={{ color: "#c8a951", margin: "0 0 10px", fontSize: "15px", fontFamily: "'Playfair Display', serif" }}>
                I. Minimum Academic Eligibility Criteria
              </h4>
              <p style={{ color: "#b0bcd4", lineHeight: "1.6", fontSize: "13.5px", margin: 0 }}>
                Candidate must have passed Higher Secondary (10+2) or equivalent examination from a recognized board with Physics, Chemistry, and Mathematics (PCM) core combinations, securing a minimum aggregate score of 45% (40% for reserved category classifications). Valid scorecard tracking metrics from national or state level counseling entrance matrices are applicable for optimization paths.
              </p>
            </div>

            <div style={{ background: "rgba(255,255,255,0.02)", padding: "20px", borderRadius: "14px", border: "1px solid #1e3a5f", marginBottom: "35px" }}>
              <h4 style={{ color: "#4fc3f7", margin: "0 0 12px", fontSize: "15px", fontFamily: "'Playfair Display', serif" }}>
                II. Mandatory Document Checklists for Verification Gateways
              </h4>
              <ul style={{ color: "#b0bcd4", fontSize: "13px", margin: 0, paddingLeft: "20px", display: "flex", flexDirection: "column", gap: "8px" }}>
                <li>Original High School (Class X) Certificate & Marksheet tracking credentials.</li>
                <li>Original Higher Secondary (Class XII) Certificate & Progress report payload.</li>
                <li>Transfer Certificate (TC), Character Certificate, and Migration Verification records.</li>
                <li>Valid Category/Caste Certificate issued by designated state authorities (if applicable).</li>
                <li>Three recent passport-sized high resolution photographic image records.</li>
              </ul>
            </div>

            <div className="print-only" style={{ display: "none", justifyContent: "space-between", marginTop: "60px", borderTop: "1px solid #1e3a5f", paddingTop: "20px" }}>
              <div style={{ textAlign: "center", color: "#fff", fontSize: "12px" }}>
                <div style={{ height: "40px" }}></div>
                <div>_______________________</div>
                <div style={{ marginTop: "4px", color: "#8892a4" }}>Applicant Signature</div>
              </div>
              <div style={{ textAlign: "center", color: "#fff", fontSize: "12px" }}>
                <div style={{ height: "40px" }}></div>
                <div>_______________________</div>
                <div style={{ marginTop: "4px", color: "#8892a4" }}>Dean / HOD Admission Verification</div>
              </div>
            </div>

          </div>
        </div>

        <div className="no-print" style={{ display: "flex", justifyContent: "center", gap: "16px", marginTop: "35px", flexWrap: "wrap" }}>
          <button
            onClick={handlePrintAnnexure}
            style={{
              background: "linear-gradient(135deg, #4caf50, #2e7d32)",
              border: "none",
              padding: "14px 40px",
              borderRadius: "30px",
              cursor: "pointer",
              fontWeight: "700",
              color: "#fff",
              fontSize: "14px",
              boxShadow: "0 4px 15px rgba(76,175,80,0.3)"
            }}
          >
            🖨️ Print Admission Annexure Form
          </button>

          <button
            onClick={() => handleSyllabusDownload(selectedDepartment.code)}
            disabled={downloading}
            style={{
              background: "linear-gradient(135deg, #4fc3f7, #0288d1)",
              border: "none",
              padding: "14px 36px",
              borderRadius: "30px",
              cursor: downloading ? "not-allowed" : "pointer",
              fontWeight: "700",
              color: "#fff",
              fontSize: "14px",
              boxShadow: "0 4px 15px rgba(2,136,209,0.2)",
              opacity: downloading ? 0.7 : 1
            }}
          >
            {downloading ? "⏳ Downloading..." : "📥 Download Syllabus Structure"}
          </button>
        </div>

        <style>{`
          @media print {
            body { background: #fff !important; color: #000 !important; }
            .no-print { display: none !important; }
            .printable-annexure { padding: 0 !important; margin: 0 !important; width: 100% !important; }
            .printable-annexure > div { background: #fff !important; border: none !important; color: #000 !important; box-shadow: none !important; padding: 0 !important; }
            h1, h2, h3, h4, p, li { color: #000 !important; }
            .print-only { display: flex !important; }
          }
        `}</style>

      </div>
    );
  }

  // ─── ALL DEPARTMENTS SELECTION MATRIX DASHBOARD ───
  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px 80px" }}>
      <SectionTitle title="Academic Admission Portals" subtitle="Select a department below to view seat dynamics, access documentation checklist verification registries, and output entry forms." />
      
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 20 }}>
        {departments.map(d => (
          <Card
            key={d.code}
            style={{
              position: "relative",
              paddingBottom: "60px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between"
            }}
          >
            <div>
              <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
                <div style={{ fontSize: 36 }}>{d.icon}</div>
                <div>
                  <div style={{ fontSize: 11, color: "#c8a951", letterSpacing: "1.5px", fontWeight: 700 }}>{d.code}</div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#f0f4ff", fontWeight: 600 }}>{d.name}</div>
                </div>
              </div>
              <div style={{ fontSize: 13, color: "#8892a4", marginBottom: 16 }}>
                HOD: <span style={{ color: "#b0bcd4" }}>{d.hod}</span>
              </div>
            </div>

            <div>
              <button
                onClick={() => {
                  setSyllabusMissing(false); // Reset check when opening another department
                  setSelectedDepartment(d);
                }}
                style={{
                  position: "absolute",
                  right: "16px",
                  bottom: "16px",
                  width: "42px",
                  height: "42px",
                  borderRadius: "50%",
                  border: "none",
                  background: "linear-gradient(135deg,#c8a951,#e8c96a)",
                  cursor: "pointer",
                  fontSize: "18px",
                  fontWeight: "bold",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
                  color: "#0a1628",
                  transition: "transform 0.2s"
                }}
                onMouseEnter={e => e.currentTarget.style.transform = "scale(1.1)"}
                onMouseLeave={e => e.currentTarget.style.transform = "scale(1)"}
                title={`Open Admission Matrix for ${d.name}`}
              >
                →
              </button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}