import { NavLink } from "react-router-dom";

const SeekerLinks = () => {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded transition-colors 
     ${isActive ? 'bg-[var(--color-role-hover)] font-semibold text-[var(--color-role-primary)]' 
                 : 'text-[var(--color-role-text)] hover:bg-[var(--color-role-hover)]'}`;

  return (
    <>
      <NavLink to="/seeker" className={linkClass}>Dashboard</NavLink>
      <NavLink to="/seeker/jobs" className={linkClass}>Jobs</NavLink>
      <NavLink to="/seeker/resume/create" className={linkClass}>Create Resume</NavLink>
      <NavLink to="/seeker/profile" className={linkClass}>Profile</NavLink>
      <NavLink to="/seeker/settings" className={linkClass}>Settings</NavLink>
    </>
  );
};

export default SeekerLinks;
