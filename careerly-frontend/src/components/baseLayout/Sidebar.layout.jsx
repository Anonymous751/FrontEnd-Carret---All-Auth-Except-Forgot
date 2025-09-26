import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Home, Briefcase, User, Settings, LogOut } from "lucide-react";
import { useRole } from "../../contexts/RoleContext";

const SidebarLayout = () => {
  const { role, setRole } = useRole();
  const navigate = useNavigate();
  const [selected, setSelected] = useState(null); // track clicked item

  const menuItems = {
    admin: [
      { name: "Dashboard", path: "/admin", icon: <Home size={18} /> },
      { name: "Users", path: "/admin/users", icon: <User size={18} /> },
      { name: "Settings", path: "/admin/settings", icon: <Settings size={18} /> },
    ],
    recruiter: [
      { name: "Dashboard", path: "/recruiter", icon: <Home size={18} /> },
      { name: "Jobs", path: "/recruiter/jobs", icon: <Briefcase size={18} /> },
      { name: "Settings", path: "/recruiter/settings", icon: <Settings size={18} /> },
    ],
    seeker: [
      { name: "Dashboard", path: "/seeker", icon: <Home size={18} /> },
      { name: "Profile", path: "/seeker/profile", icon: <User size={18} /> },
      { name: "Settings", path: "/seeker/settings", icon: <Settings size={18} /> },
    ],
  };

  const items = menuItems[role] || [];

  const handleClick = (path, name) => {
    setSelected(name); // mark clicked item as selected
    navigate(path);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setRole(null);
    navigate("/login");
  };

  return (
    <aside
      className="w-64 p-4 flex flex-col rounded-r-xl shadow-lg overflow-hidden mt-16"
      style={{
        backgroundColor: "var(--color-role-surface)",
        color: "var(--color-role-text)",
        boxShadow: "2px 0 12px rgba(0,0,0,0.1), inset -2px 0 8px rgba(0,0,0,0.05)",
      }}
    >
      <h2
        className="text-xl font-bold mb-6"
        style={{ color: "var(--color-role-primary)" }}
      >
        Dashboard
      </h2>

      <nav className="flex-1 flex flex-col gap-2">
        {items.map((item) => {
          const isActive = selected === item.name; // only selected item is active
          return (
            <div
              key={item.name}
              onClick={() => handleClick(item.path, item.name)}
              className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all duration-300
                ${isActive
                  ? "bg-[var(--color-role-primary)] text-white shadow-[0_4px_15px_rgba(0,0,0,0.3)] scale-105"
                  : "hover:bg-[var(--color-role-hover)] hover:text-[var(--color-role-primary-dark)]"
                }`}
            >
              {item.icon}
              <span className="font-medium">{item.name}</span>
            </div>
          );
        })}
      </nav>

      <button
        onClick={handleLogout}
        className="mt-auto flex items-center gap-2 p-3 rounded-lg hover:bg-red-500 hover:text-white transition-all duration-300"
      >
        <LogOut size={18} />
        Logout
      </button>
    </aside>
  );
};

export default SidebarLayout;
