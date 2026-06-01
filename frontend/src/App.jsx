import React, { useState, useContext } from 'react';
import { AuthContext } from './context/AuthContext';
import MainLayout from './layouts/MainLayout';
import Home from './pages/Home';
import Departments from './pages/Departments';
import Faculty from './pages/Faculty';
import Subjects from './pages/Subjects';
import Facilities from './pages/Facilities';
import Offices from './pages/Offices';
import Notices from './pages/Notices';
import Placements from './pages/Placements';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';

export default function App() {
  const [page, setPage] = useState("home");
  const { user } = useContext(AuthContext);

  // Core Authentication Route Guard Logic
  const renderActivePageContent = () => {
    // 1. If no valid user session exists, force the active view to Login
    if (!user) {
      return <Login setPage={setPage} />;
    }

    // 2. If a valid session exists, allow access to internal components
    switch (page) {
      case "home": 
        return <Home setPage={setPage} />;
      case "departments": 
        return <Departments />;
      case "faculty": 
        return <Faculty />;
      case "subjects": 
        return <Subjects />;
      case "facilities": 
        return <Facilities />;
      case "offices": 
        return <Offices />;
      case "notices": 
        return <Notices />;
      case "placement": 
        return <Placements />;
      case "admin": 
        // Strict Role-Based Access Control (RBAC) Guard for Admin Panel
        if (user.role === "admin") {
          return <AdminDashboard />;
        } else {
          // If a student tries to access admin via state modification, redirect home
          return <Home setPage={setPage} />;
        }
      case "login": 
        // If logged in already, don't let them go back to the login page
        return <Home setPage={setPage} />;
      default: 
        return <Home setPage={setPage} />;
    }
  };

  return (
    <MainLayout page={page} setPage={setPage}>
      {renderActivePageContent()}
    </MainLayout>
  );
}