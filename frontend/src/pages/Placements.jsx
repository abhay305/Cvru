import React, { useEffect, useState } from 'react';
import { placementAPI } from '../services/api';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';
import Badge from '../components/Badge';
import Avatar from '../components/Avatar';

// Explicitly importing the image asset so Vite can resolve the bundle path dynamically
import placementHeroImg from '../assets/placement-hero.png';

export default function Placements() {
  const [placements, setPlacements] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    placementAPI.getAll()
      .then(res => {
        setPlacements(res.data);
        setLoading(false);
      })
      .catch(err => {
        console.error("Failed loading corporate placement array parameters:", err);
        setLoading(false);
      });
  }, []);

  // Curated tracking array for prominent alumni testimonials
  const ALUMNI_TESTIMONIALS = [
  {
    id: 1,
    name: "Abhay Kumar Singh",
    year: "2026",
    package: "3.6 LPA",
    company: "SUCCESS NUMBERS LLC",
    role: "SDE",
    thoughts:
      "CVRU helped me strengthen my development skills and crack my first software engineering opportunity through continuous coding practice and placement training.",
    initials: "AS"
  },
  {
    id: 2,
    name: "Bhola Singh",
    year: "2026",
    package: "3.6 LPA",
    company: "SUCCESS NUMBERS LLC",
    role: "SDE",
    thoughts:
      "The practical labs, hackathons, and supportive faculty gave me confidence to perform well during technical interviews and coding rounds.",
    initials: "BS"
  },
  {
    id: 3,
    name: "Harsh Raj",
    year: "2026",
    package: "3.6 LPA",
    company: "SUCCESS NUMBERS LLC",
    role: "SDE",
    thoughts:
      "From aptitude preparation to mock interviews, the placement cell guided me throughout the entire recruitment journey successfully.",
    initials: "HR"
  },
  {
    id: 4,
    name: "Archana Kumari",
    year: "2026",
    package: "3.6 LPA",
    company: "SUCCESS NUMBERS LLC",
    role: "SDE",
    thoughts:
      "The collaborative learning environment at CVRU helped me improve my communication and technical problem-solving abilities.",
    initials: "AK"
  },

  // Random Added Students
  {
    id: 5,
    name: "Ritik Sharma",
    year: "2025",
    package: "5.2 LPA",
    company: "Cognizant",
    role: "Programmer Analyst",
    thoughts:
      "Industry-level project exposure and regular coding assessments prepared me for real-world enterprise software development.",
    initials: "RS"
  },
  {
    id: 6,
    name: "Anjali Verma",
    year: "2025",
    package: "4.8 LPA",
    company: "Tech Mahindra",
    role: "Software Engineer",
    thoughts:
      "The mentorship provided by professors and seniors helped me stay focused and achieve my placement goals confidently.",
    initials: "AV"
  },
  {
    id: 7,
    name: "Rahul Mehta",
    year: "2024",
    package: "6.5 LPA",
    company: "Deloitte",
    role: "Cloud Associate",
    thoughts:
      "CVRU's technical ecosystem motivated me to explore cloud technologies and build scalable production-ready solutions.",
    initials: "RM"
  },
  {
    id: 8,
    name: "Priyanshu Kumar",
    year: "2025",
    package: "7.1 LPA",
    company: "IBM",
    role: "Backend Developer",
    thoughts:
      "The coding culture and continuous practical assignments enhanced my backend development and database management skills.",
    initials: "PK"
  },
  {
    id: 9,
    name: "Neha Sinha",
    year: "2024",
    package: "4.2 LPA",
    company: "HCL",
    role: "Graduate Engineer Trainee",
    thoughts:
      "The training sessions and aptitude workshops played a major role in helping me secure my first corporate role.",
    initials: "NS"
  },
  {
    id: 10,
    name: "Aman Raj",
    year: "2026",
    package: "8.4 LPA",
    company: "Amazon",
    role: "SDE Intern + FTE",
    thoughts:
      "Participating in coding contests and open-source activities at CVRU significantly improved my technical expertise.",
    initials: "AR"
  },
  {
    id: 11,
    name: "Shivam Gupta",
    year: "2025",
    package: "5.7 LPA",
    company: "Oracle",
    role: "Application Developer",
    thoughts:
      "The balanced focus on academics and practical implementation helped me adapt quickly to enterprise technologies.",
    initials: "SG"
  },
  {
    id: 12,
    name: "Pooja Kumari",
    year: "2024",
    package: "4.9 LPA",
    company: "Accenture",
    role: "Data Analyst",
    thoughts:
      "The data science workshops and project-based learning experience gave me strong analytical and problem-solving abilities.",
    initials: "PK"
  }
];

  return (
    <div style={{ background: "#0a1628", minHeight: "100vh", paddingBottom: "80px" }}>
      
      {/* ─── PLACEMENT CORPORATE HERO SECTION WITH BACKGROUND IMAGE ─── */}
      <section style={{
        position: "relative",
        // Blends a rich dark tint with the explicitly imported asset variable string mapping
        backgroundImage: `linear-gradient(rgba(13, 31, 60, 0.4), rgba(10, 22, 40, 0.5)), url(${placementHeroImg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        borderBottom: "1px solid #1e3a5f",
        padding: "140px 24px 100px",
        textAlign: "center"
      }}>
        <div style={{ maxWidth: 900, margin: "0 auto", position: "relative", zIndex: 2 }}>
          <div style={{
            display: "inline-block", background: "#c8a95122", border: "1px solid #c8a95155",
            borderRadius: 40, padding: "6px 18px", fontSize: 12, color: "#c8a951",
            fontWeight: 600, letterSpacing: "1.5px", marginBottom: 20
          }}>
            💼 GATEWAY TO GLOBAL CAREERS
          </div>
          <h1 style={{
            fontFamily: "'Playfair Display', Georgia, serif", fontSize: "clamp(2.5rem, 6vw, 4rem)",
            color: "#f0f4ff", lineHeight: 1.2, marginBottom: 24, fontWeight: 700
          }}>
            Building Legacies, Connecting <br />
            <span style={{ background: "linear-gradient(135deg, #c8a951, #e8c96a, #4fc3f7)", WebkitBackgroundClip: "text", WebkitTextFillColor: "transparent" }}>
              Global Tech Leaders
            </span>
          </h1>
          <p style={{
            fontFamily: "'DM Sans', sans-serif", color: "#b0bcd4", fontSize: "clamp(1rem, 2vw, 1.15rem)",
            maxWidth: 680, margin: "0 auto", lineHeight: 1.7
          }}>
            Welcome to the CVRU Placement Hub. Our campus placement program serves as an industry launchpad, seamlessly connecting qualified computer science engineers with multinational corporations and elite research labs.
          </p>
        </div>
      </section>

      {/* ─── PLACEMENT METRICS OVERVIEW BANNER ─── */}
<div
  style={{
    maxWidth: 1100,

    // Increased gap from hero section
    margin: "40px auto 80px",

    padding: "0 24px",
  }}
>
  <div
    style={{
      background: "linear-gradient(135deg, #102a45, #0d1f3c)",

      border: "1px solid #c8a95155",

      borderRadius: 24,

      padding: "50px 36px",

      display: "grid",

      gridTemplateColumns:
        "repeat(auto-fit, minmax(200px, 1fr))",

      gap: 32,

      textAlign: "center",

      boxShadow:
        "0 20px 50px rgba(0,0,0,0.45)",

      backdropFilter: "blur(14px)",
    }}
  >
    {[
      ["10000+", "Students Placed"],
      ["42 LPA", "Highest Package"],
      ["4.5 LPA", "Average Package"],
      ["35+", "Recruiting Corporations"],
    ].map(([v, l]) => (
      <div key={l}>
        <div
          style={{
            fontFamily: "'Playfair Display', serif",

            fontSize: "clamp(2rem, 4vw, 3rem)",

            color: "#f4d57c",

            fontWeight: 700,

            letterSpacing: "-1px",
          }}
        >
          {v}
        </div>

        <div
          style={{
            fontFamily: "'DM Sans', sans-serif",

            fontSize: 13,

            color: "#9fb0c8",

            marginTop: 10,

            letterSpacing: "1px",

            textTransform: "uppercase",

            fontWeight: 600,
          }}
        >
          {l}
        </div>
      </div>
    ))}
  </div>
</div>

      {/* ─── TOP RECRUITERS MODULE ─── */}
      <section style={{ maxWidth: 1100, margin: "0 auto 80px", padding: "0 24px" }}>
        <SectionTitle title="Top Recruiting Partners" subtitle="Prominent technology firms actively hiring graduates from our campus ecosystem." />
        
        {loading ? (
          <div style={{ color: "#8892a4", textAlign: "center", padding: "40px 0" }}>Loading real-time corporate parameters...</div>
        ) : (
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 20 }}>
            {placements.map(p => (
              <Card key={p.company}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 22, color: "#fff", fontWeight: 700 }}>{p.company}</div>
                  <Badge label={`Batch ${p.year}`} color="#4fc3f7" />
                </div>
                <div style={{ display: "flex", gap: 32, marginTop: 20, borderTop: "1px solid #1e3a5f", paddingTop: 16 }}>
                  <div>
                    <div style={{ fontSize: 24, color: "#c8a951", fontWeight: 700 }}>{p.students}</div>
                    <div style={{ fontSize: 11, color: "#8892a4", fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>Offers Extended</div>
                  </div>
                  <div>
                    <div style={{ fontSize: 24, color: "#4fc3f7", fontWeight: 700 }}>{p.package}</div>
                    <div style={{ fontSize: 11, color: "#8892a4", fontFamily: "'DM Sans', sans-serif", marginTop: 2 }}>Median Package</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* ─── ALUMNI TESTIMONIAL CARDS MODULE ─── */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "0 24px" }}>
        <SectionTitle title="Alumni Reflections" subtitle="Hear directly from our graduates working across top tier technical organizations worldwide." />
        
        <div style={{ 
          display: "grid", 
          gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", 
          gap: 24 
        }}>
          {ALUMNI_TESTIMONIALS.map(a => (
            <Card key={a.id} style={{ display: "flex", flexDirection: "column", justifyContent: "space-between", height: "100%" }}>
              
              <div>
                <div style={{ fontSize: 36, color: "#c8a95144", fontFamily: "serif", lineHeight: 1, marginBottom: -10 }}>“</div>
                <p style={{ 
                  fontFamily: "'DM Sans', sans-serif", color: "#b0bcd4", 
                  fontSize: 14, lineHeight: 1.6, fontStyle: "italic", marginBottom: 24 
                }}>
                  {a.thoughts}
                </p>
              </div>

              <div style={{ 
                display: "flex", 
                alignItems: "center", 
                gap: 14, 
                borderTop: "1px solid #1e3a5f", 
                paddingTop: 16,
                marginTop: "auto"
              }}>
                <Avatar initials={a.initials} size={44} color="#c8a951" />
                <div>
                  <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 15, color: "#fff", fontWeight: 600 }}>
                    {a.name}
                  </div>
                  <div style={{ fontFamily: "'DM Sans', sans-serif", fontSize: 12, color: "#4fc3f7", marginTop: 2 }}>
                    {a.role} at <span style={{ fontWeight: 600, color: "#c8a951" }}>{a.company}</span>
                  </div>
                  <div style={{ fontSize: 11, color: "#8892a4", marginTop: 2 }}>
                    {a.batch}
                  </div>
                </div>
              </div>

            </Card>
          ))}
        </div>
      </section>

    </div>
  );
}