// src/dashboardLayout/AdminDashboardLayout.jsx
import React, { useEffect } from "react";
import SidebarLayout from "../components/baseLayout/Sidebar.layout";
import { useTheme } from "../contexts/ThemeContext";
import { Outlet } from "react-router-dom";

const AdminDashboardLayout = () => {
  const { setRole } = useTheme();

  useEffect(() => {
    setRole("admin"); // set role when admin layout mounts
  }, [setRole]);

  return (
    <div className="flex min-h-screen bg-[var(--color-role-surface)]">
      {/* Sidebar */}
      <SidebarLayout role="admin" />

      {/* Main Content Area */}
      <div className="flex-1 p-8 text-[var(--color-role-text)]">
        <Outlet /> {/* 👈 This renders nested pages like AdminDashboardPage */}
      </div>
    </div>
  );
};

export default AdminDashboardLayout;
