import React, { useState, useEffect } from 'react';
import { noticeAPI } from '../services/api';

export default function AdminDashboard() {
  const [notices, setNotices] = useState([]);
  const [title, setTitle] = useState("");
  const [tag, setTag] = useState("Academic");

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = () => {
    noticeAPI.getAll().then(res => setNotices(res.data)).catch(err => console.error(err));
  };

  const handlePublish = async () => {
    if (!title) return;
    try {
      await noticeAPI.create({ title, tag, urgent: false });
      setTitle("");
      loadNotices();
    } catch (err) {
      console.error(err);
    }
  };

  const handleDelete = async (id) => {
    try {
      await noticeAPI.delete(id);
      loadNotices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div style={{ minHeight: "100vh", paddingTop: 80, paddingLeft: 40, paddingRight: 40, background: "#0a1628", color: "#fff" }}>
      <h2 style={{ fontFamily: "'Playfair Display', serif", marginBottom: 20 }}>System Administrator Restricted Pipeline Matrix</h2>
      <div style={{ background: "#0d1f3c", padding: 24, borderRadius: 16, border: "1px solid #1e3a5f", marginBottom: 30 }}>
        <h4>Deploy Absolute Global Notice Event</h4>
        <input placeholder="Notice Heading Parameter Content Structure..." value={title} onChange={e => setTitle(e.target.value)} style={{ width: '50%', padding: 10, marginRight: 10, background: '#112240', color: '#fff', border: '1px solid #1e3a5f', borderRadius: 8 }} />
        <select value={tag} onChange={e => setTag(e.target.value)} style={{ padding: 10, marginRight: 10, background: '#112240', color: '#fff', border: '1px solid #1e3a5f', borderRadius: 8 }}>
          <option>Academic</option>
          <option>Exam</option>
          <option>Event</option>
        </select>
        <button onClick={handlePublish} style={{ padding: "10px 20px", background: "#c8a951", color: "#0a1628", border: "none", borderRadius: 8, fontWeight: 700, cursor: 'pointer' }}>Broadcast Live Entity</button>
      </div>

      <h3>Live Published Academic Directives</h3>
      <div style={{ marginTop: 15 }}>
        {notices.map(n => (
          <div key={n._id} style={{ background: "#0d1f3c", padding: 15, borderBottom: "1px solid #1e3a5f", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
            <span>{n.title} ({n.tag})</span>
            <button onClick={() => handleDelete(n._id)} style={{ padding: "6px 12px", background: "#ef5350", color: "#fff", border: "none", borderRadius: 6, cursor: "pointer" }}>Purge Data</button>
          </div>
        ))}
      </div>
    </div>
  );
}