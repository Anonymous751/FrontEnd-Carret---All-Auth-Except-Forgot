import React, { useEffect } from "react";
import SidebarLayout from "../components/baseLayout/Sidebar.layout";
import { useTheme } from "../contexts/ThemeContext";
import { Outlet } from "react-router-dom";

const UserDashboardLayout = ({ children }) => {
  const { theme, setRole } = useTheme();

  useEffect(() => {
    setRole("seeker"); // set role when seeker layout mounts
  }, [setRole]);

  return (
    <div
      className="flex min-h-screen"
      data-role="seeker"
      data-theme={theme}
      style={{
        backgroundColor: "var(--color-role-surface)",
        color: "var(--color-role-text)",
      }}
    >
      <SidebarLayout role="seeker" />
      <div className="flex-1 p-8 text-[var(--color-role-text)]">{children}</div>

      <div className="flex-1 p-8 text-[var(--color-role-text)]">
              <Outlet /> {/* 👈 This renders nested pages like AdminDashboardPage */}
            </div>
    </div>
  );
};

export default UserDashboardLayout;
