import React, { useState, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { authAPI } from '../services/api';

export default function Login({ setPage }) {
  const { login } = useContext(AuthContext);
  const [tab, setTab] = useState("login"); // Context states: "login" or "register"
  const [form, setForm] = useState({ email: "", password: "", name: "", role: "student" });
  const [error, setError] = useState("");

  const handleAuthSubmit = async () => {
    setError("");
    
    if (!form.email || !form.password) { 
      setError("All structural login credentials parameters required."); 
      return; 
    }
    
    if (tab === "register" && !form.name.trim()) {
      setError("User validation failed: name: Path `name` is required on client payload.");
      return;
    }

    try {
      if (tab === "login") {
        const res = await authAPI.login({ email: form.email, password: form.password });
        login(res.data);
        setPage(res.data.role === "admin" ? "admin" : "home");
      } else {
        const res = await authAPI.register({
          email: form.email,
          password: form.password,
          name: form.name,
          role: form.role
        });
        login(res.data);
        setPage("home");
      }
    } catch (err) {
      setError(err.response?.data?.message || "Authentication routine execution failure state Exception.");
    }
  };

  const handleInputChange = (field, value) => {
    setForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", background: "#0a1628" }}>
      <div style={{ width: "100%", maxWidth: 440, background: "#0d1f3c", padding: 32, borderRadius: 20, border: "1px solid #1e3a5f" }}>
        
        <h2 style={{ textAlign: 'center', color: '#c8a951', marginBottom: 24, fontFamily: "'Playfair Display', serif" }}>
          {tab === "login" ? "Gateway Login" : "Gateway Registration"}
        </h2>
        
        {error && (
          <div style={{ color: '#ef5350', background: '#ef535011', padding: '10px 12px', borderRadius: 8, marginBottom: 16, fontSize: 13, border: '1px solid #ef535033' }}>
            {error}
          </div>
        )}

        <div style={{ display: 'flex', flexDirection: 'column', gap: 14, marginBottom: 20 }}>
          {tab === "register" && (
            <input 
              type="text"
              placeholder="Full Name" 
              value={form.name} 
              onChange={e => handleInputChange('name', e.target.value)} 
              style={{ width: '100%', padding: 12, background: '#112240', color: '#fff', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 14, outline: 'none' }} 
            />
          )}

          <input 
            type="email"
            placeholder="Email Address" 
            value={form.email} 
            onChange={e => handleInputChange('email', e.target.value)} 
            style={{ width: '100%', padding: 12, background: '#112240', color: '#fff', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 14, outline: 'none' }} 
          />
          
          <input 
            type="password"
            placeholder="Password" 
            value={form.password} 
            onChange={e => handleInputChange('password', e.target.value)} 
            style={{ width: '100%', padding: 12, background: '#112240', color: '#fff', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 14, outline: 'none' }} 
          />

          {tab === "register" && (
            <select
              value={form.role}
              onChange={e => handleInputChange('role', e.target.value)}
              style={{ width: '100%', padding: 12, background: '#112240', color: '#fff', border: '1px solid #1e3a5f', borderRadius: 8, fontSize: 14, outline: 'none', cursor: 'pointer' }}
            >
              <option value="student">Student</option>
              <option value="faculty">Faculty</option>
            </select>
          )}
        </div>

        <button 
          onClick={handleAuthSubmit} 
          style={{ width: '100%', padding: 14, background: 'linear-gradient(135deg,#c8a951,#e8c96a)', border: 'none', borderRadius: 8, fontWeight: 700, color: '#0a1628', fontSize: 15, cursor: 'pointer' }}
        >
          {tab === "login" ? "Login" : "Create Account"}
        </button>
        
        <div style={{ textAlign: 'center', marginTop: 20 }}>
          <span 
            onClick={() => { setTab(tab === 'login' ? 'register' : 'login'); setError(""); }} 
            style={{ color: '#4fc3f7', cursor: 'pointer', fontSize: 13, textDecoration: 'none' }}
          >
            {tab === 'login' ? "New user Register" : "Sign in"}
          </span>
        </div>

      </div>
    </div>
  );
}