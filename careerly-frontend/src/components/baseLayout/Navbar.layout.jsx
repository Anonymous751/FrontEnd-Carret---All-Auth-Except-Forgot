// src/components/baseLayout/Navbar.layout.jsx
import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";
import { Moon, Sun, ChevronDown, Menu, X } from "lucide-react";
import { useRole } from "../../contexts/RoleContext";
import AdminLinks from "../ui/NavbarLinks/AdminLinks.jsx";
import RecruiterLinks from "../ui/NavbarLinks/RecruiterLinks.jsx";
import SeekerLinks from "../ui/NavbarLinks/SeekerLinks.jsx";

const Navbar = () => {
  const { role } = useRole();
  const [theme, setTheme] = useState("light");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  // Load theme and apply role to <html>
  useEffect(() => {
    const savedTheme = localStorage.getItem("theme") || "light";
    setTheme(savedTheme);
    document.documentElement.setAttribute("data-theme", savedTheme);
    if (role) document.documentElement.setAttribute("data-role", role);
  }, [role]);

  const toggleTheme = () => {
    const newTheme = theme === "light" ? "dark" : "light";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  const navItems = [
    { name: "Home", path: "/" },
    { name: "Jobs", path: "/jobs" },
    { name: "Companies", path: "/companies" },
    { name: "Resume Builder", path: "/resume-builder" },
    { name: "About Us", path: "/about" },
  ];

  return (
    <nav
      className="fixed top-0 left-0 w-full z-20 border-b shadow-md px-4 sm:px-6 md:px-8 py-4 flex justify-between items-center transition-colors"
      style={{ backgroundColor: "var(--color-role-surface)", borderColor: "var(--color-border)" }}
    >
      {/* Logo */}
      <NavLink
        to="/"
        className="text-xl sm:text-2xl font-extrabold md:hidden lg:block"
        style={{ color: "var(--color-role-primary)" }}
      >
        Careerly
      </NavLink>

      {/* Desktop Links */}
      <div className="hidden md:flex items-center gap-4 lg:gap-6">
        {navItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            className={({ isActive }) =>
              `relative px-2 sm:px-3 py-1 sm:py-2 font-semibold text-sm sm:text-base md:text-[13px] lg:text-base transition-all`
            }
            style={({ isActive }) => ({
              color: isActive ? "var(--color-role-primary)" : "var(--color-role-text)",
            })}
          >
            {item.name}
            <span
              style={{
                position: "absolute",
                bottom: -2,
                left: 0,
                width: "100%",
                height: 2,
                borderRadius: "999px",
                backgroundColor: "var(--color-role-primary)",
                opacity: 0,
              }}
              className={({ isActive }) => (isActive ? "opacity-100" : "opacity-0")}
            />
          </NavLink>
        ))}

        {/* Role-based Links */}
        <div className="ml-4 flex items-center gap-2">
          {role === "admin" && <AdminLinks />}
          {role === "recruiter" && <RecruiterLinks />}
          {role === "seeker" && <SeekerLinks />}
        </div>
      </div>

      {/* Right buttons */}
      <div className="flex items-center gap-2 sm:gap-4">
        {/* Theme toggle */}
        <button
          onClick={toggleTheme}
          className="p-2 rounded-full transition-all duration-300 cursor-pointer"
          style={{ backgroundColor: "var(--color-role-hover)" }}
        >
          {theme === "light" ? (
            <Moon size={20} color="var(--color-role-text)" />
          ) : (
            <Sun size={20} color="var(--color-role-text)" />
          )}
        </button>

        {/* Create Account Dropdown */}
{!role && (
  <div className="hidden md:block relative font-bold">
  <button
  onClick={() => setDropdownOpen(!dropdownOpen)}
  className="flex items-center gap-2 px-4 py-2 rounded-full shadow-md font-semibold cursor-pointer transition-all"
  style={{
    backgroundColor: "var(--color-role-primary-dark)", // dark version of primary
    color: "var(--color-role-button-text)", // dynamic text for light/dark
  }}
  onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--color-role-primary)")} // hover primary
  onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "var(--color-role-primary-dark)")} // reset
>
  Create Account <ChevronDown size={16} />
</button>

    {dropdownOpen && (
      <div
        className="absolute right-0 mt-2 w-36 sm:w-40 shadow-lg rounded-xl border overflow-hidden transition-colors"
        style={{ backgroundColor: "var(--color-role-surface)", borderColor: "var(--color-border)" }}
      >
        <NavLink
          to="/register"
          className="block px-4 py-2 text-sm transition-colors"
          style={{ color: "var(--color-role-text)" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--color-role-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          onClick={() => setDropdownOpen(false)}
        >
          Register
        </NavLink>
        <NavLink
          to="/login"
          className="block px-4 py-2 text-sm transition-colors"
          style={{ color: "var(--color-role-text)" }}
          onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "var(--color-role-hover)")}
          onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "transparent")}
          onClick={() => setDropdownOpen(false)}
        >
          Login
        </NavLink>
      </div>
    )}
  </div>
)}

        {/* Mobile Hamburger */}
        <button
          className="md:hidden p-2 rounded-full transition-all"
          style={{ backgroundColor: "var(--color-role-hover)" }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={24} color="var(--color-role-text)" /> : <Menu size={24} color="var(--color-role-text)" />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div
          className="absolute top-full left-0 w-full shadow-md md:hidden flex flex-col py-4 transition-colors"
          style={{ backgroundColor: "var(--color-role-surface)", borderColor: "var(--color-border)" }}
        >
          {navItems.map((item) => (
            <NavLink
              key={item.name}
              to={item.path}
              className="px-3 py-2 font-semibold transition-colors"
              style={({ isActive }) => ({
                color: isActive ? "var(--color-role-primary)" : "var(--color-role-text)",
                backgroundColor: isActive ? "var(--color-role-hover)" : "transparent",
              })}
              onClick={() => setMobileOpen(false)}
            >
              {item.name}
            </NavLink>
          ))}

          {!role && (
            <>
              <NavLink
                to="/register"
                className="px-4 sm:px-6 py-2 text-sm sm:text-base transition-colors"
                style={{ color: "var(--color-role-text)" }}
                onClick={() => setMobileOpen(false)}
              >
                Register
              </NavLink>
              <NavLink
                to="/login"
                className="px-4 sm:px-6 py-2 text-sm sm:text-base transition-colors"
                style={{ color: "var(--color-role-text)" }}
                onClick={() => setMobileOpen(false)}
              >
                Login
              </NavLink>
            </>
          )}

          <div className="flex flex-col mt-2 gap-1 px-4">
            {role === "admin" && <AdminLinks />}
            {role === "recruiter" && <RecruiterLinks />}
            {role === "seeker" && <SeekerLinks />}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
