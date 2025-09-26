import { NavLink } from "react-router-dom";

const RecruiterLinks = () => {
  const linkClass = ({ isActive }) =>
    `px-3 py-2 rounded transition-colors 
     ${isActive ? 'bg-[var(--color-role-hover)] font-semibold text-[var(--color-role-primary)]' 
                 : 'text-[var(--color-role-text)] hover:bg-[var(--color-role-hover)]'}`;

  return (
    <>
      <NavLink to="/recruiter" className={linkClass}>Dashboard</NavLink>
     <NavLink to="/recruiter/recruiterjobs" className={linkClass}>My Jobs</NavLink>
      <NavLink to="/recruiter/applications" className={linkClass}>Applications</NavLink>
    </>
  );
};

export default RecruiterLinks;
