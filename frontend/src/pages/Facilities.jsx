import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

export default function Facilities() {
  const FACILITIES = [
  { name: "Advanced Computing Lab", desc: "128 high-end workstations with latest software stack including MATLAB, AutoCAD, and development tools.", capacity: 60, icon: "🖥️" },
  { name: "AI & Research Lab", desc: "GPU-enabled research environment for machine learning, deep learning experiments and projects.", capacity: 30, icon: "🧠" },
  { name: "Smart Classrooms", desc: "10 fully equipped smart classrooms with projectors, interactive boards and Wi-Fi connectivity.", capacity: 60, icon: "🎓" },
  { name: "Central Library", desc: "Over 15,000 technical books, journals, e-resources and 24×7 digital access for students.", capacity: 150, icon: "📚" },
  { name: "Seminar Hall", desc: "500-seat auditorium for technical events, seminars, placement drives and cultural programs.", capacity: 500, icon: "🏛️" },
  { name: "Placement Cell", desc: "Dedicated placement facility connecting students to top tech companies with mock interview rooms.", capacity: 40, icon: "💼" },
  // ─── NEW ADVANCED FACILITIES ADDED ───
  { name: "Cybersecurity & Cloud Hub", desc: "Dedicated sandboxed environment for ethical hacking simulations, network penetration testing, and AWS/Azure cloud architecture configuration.", capacity: 45, icon: "🛡️" },
  { name: "Hardware & IoT Prototyping Cell", desc: "Equipped with development boards including Raspberry Pi, Arduino microcontrollers, sensory arrays, and 3D printing equipment for automated system design.", capacity: 35, icon: "🔌" },
  { name: "Innovations & Incubation Center", desc: "A collaborative startup accelerator zone providing workspace, high-speed fiber internet, and mentorship tracking for student-led commercial projects.", capacity: 50, icon: "🚀" }
];

  return (
    <div style={{ maxWidth: 1100, margin: "0 auto", padding: "100px 24px 80px" }}>
      <SectionTitle title="Department Facilities" subtitle="World-class infrastructure to support your academic journey." />
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))", gap: 20 }}>
        {FACILITIES.map(f => (
          <Card key={f.name}>
            <div style={{ fontSize: 40, marginBottom: 16 }}>{f.icon}</div>
            <div style={{ fontFamily: "'Playfair Display', serif", fontSize: 17, color: "#fff", fontWeight: 600, marginBottom: 10 }}>{f.name}</div>
            <div style={{ fontSize: 13, color: "#b0bcd4", lineHeight: 1.6, marginBottom: 16 }}>{f.desc}</div>
            <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
              <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#4caf50" }} />
              <span style={{ fontSize: 12, color: "#8892a4" }}>Capacity: {f.capacity} seats</span>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}