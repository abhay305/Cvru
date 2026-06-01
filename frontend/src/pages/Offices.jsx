import React from 'react';
import SectionTitle from '../components/SectionTitle';
import Card from '../components/Card';

export default function Offices() {

  const OFFICES = [


    {
      title: "Vice Chancellor Office",
      holder: "Dr Basant kumar singh",
      email: "vc@cvru.ac.in",
      phone: "+91-7712-456782",
      timing: "9:30 AM – 5:30 PM"
    },

  

    {
      title: "Registrar Office",
      holder: "Dr. Brijesh singh",
      email: "registrar@cvru.ac.in",
      phone: "+91-7712-456784",
      timing: "9:00 AM – 5:00 PM"
    },

    {
      title: "Dean Academic Affairs",
      holder: "Dr. Dharmendra kumar singh",
      email: "dean.academics@cvru.ac.in",
      phone: "+91-7712-456785",
      timing: "9:30 AM – 5:00 PM"
    },

    {
      title: "HOD Office – CSE",
      holder: "Prof. Ashutosh Ranjan",
      email: "hod.cse@cvru.ac.in",
      phone: "+91-7712-456786",
      timing: "9:00 AM – 5:00 PM"
    },

    {
      title: "Department of Student Welfare (DSW)",
      holder: "Dr. Amrish kumar",
      email: "dsw@cvru.ac.in",
      phone: "+91-7712-456787",
      timing: "10:00 AM – 4:30 PM"
    },

    {
      title: "Central Library",
      holder: "Mrs. Tannu Pandey",
      email: "library@cvru.ac.in",
      phone: "+91-7712-456788",
      timing: "8:00 AM – 8:00 PM"
    },

    {
      title: "Accounts & Finance Office",
      holder: "Mr. Deepak Kumar Singh",
      email: "accounts@cvru.ac.in",
      phone: "+91-7712-456789",
      timing: "9:30 AM – 5:00 PM"
    },

    {
      title: "Training & Placement Cell",
      holder: "Mr. Sanjeet kumar ",
      email: "placement@cvru.ac.in",
      phone: "+91-7712-456790",
      timing: "9:00 AM – 6:00 PM"
    },

    {
      title: "Transport Department",
      holder: "Mr. Sujeet kumar",
      email: "transport@cvru.ac.in",
      phone: "+91-7712-456791",
      timing: "7:00 AM – 7:00 PM"
    },

    {
      title: "Examination Cell",
      holder: "Mrs. Deepak kumar",
      email: "examcell@cvru.ac.in",
      phone: "+91-7712-456792",
      timing: "9:00 AM – 5:00 PM"
    },

    {
      title: "Admission Cell",
      holder: "Mr. Barjesh kumar singh",
      email: "admission@cvru.ac.in",
      phone: "+91-7712-456793",
      timing: "9:00 AM – 5:30 PM"
    }

  ];

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
        padding: "110px 24px 100px"
      }}
    >

      <SectionTitle
        title="Office Administration"
        subtitle="Administrative departments and official university contact information."
      />

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill,minmax(320px,1fr))",
          gap: 24,
          marginTop: 30
        }}
      >

        {OFFICES.map((o) => (

          <Card
            key={o.title}
            style={{
              padding: 24,
              borderRadius: 18,
              transition: "0.3s ease",
              background:
                "linear-gradient(135deg, rgba(16,42,69,0.96), rgba(10,22,40,0.98))",
              border: "1px solid rgba(255,255,255,0.06)",
              boxShadow: "0 10px 30px rgba(0,0,0,0.35)"
            }}
          >

            <div
              style={{
                fontSize: 18,
                color: "#ffffff",
                fontWeight: 700,
                marginBottom: 16,
                fontFamily: "'Playfair Display', serif"
              }}
            >
              {o.title}
            </div>

            <div
              style={{
                fontSize: 14,
                color: "#f4d57c",
                fontWeight: 600,
                marginBottom: 16
              }}
            >
              {o.holder}
            </div>

            <div
              style={{
                fontSize: 13,
                color: "#a7b4c8",
                lineHeight: 2
              }}
            >
              <div>📧 {o.email}</div>
              <div>📞 {o.phone}</div>
              <div>🕐 {o.timing}</div>
            </div>

          </Card>

        ))}

      </div>

    </div>
  );
}