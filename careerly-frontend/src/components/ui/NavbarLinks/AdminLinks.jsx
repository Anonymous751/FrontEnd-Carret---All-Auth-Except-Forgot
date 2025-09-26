import { NavLink } from "react-router-dom";

const AdminLinks = () => {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded transition-colors 
     ${isActive ? 'bg-[var(--color-role-hover)] font-semibold text-[var(--color-role-primary)]' 
                 : 'text-[var(--color-role-text)] hover:bg-[var(--color-role-hover)]'}`;

  return (
    <>
      <NavLink to="/admin" end className={linkClass}>Dashboard</NavLink>
      <NavLink to="/admin/users" className={linkClass}>Users</NavLink>
      <NavLink to="/admin/jobs" className={linkClass}>Jobs</NavLink>
      <NavLink to="/admin/resumes" className={linkClass}>Resumes</NavLink>
      <NavLink to="/admin/applications" className={linkClass}>Applications</NavLink>
    </>
  );
};

export default AdminLinks;
