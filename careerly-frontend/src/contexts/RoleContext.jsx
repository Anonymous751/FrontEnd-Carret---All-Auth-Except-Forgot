// src/context/RoleContext.jsx
import { createContext, useState, useContext } from "react";

const RoleContext = createContext();

export const RoleProvider = ({ children }) => {
  const [role, setRole] = useState(null); // admin, recruiter, seeker

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};

// Hook for easy usage
export const useRole = () => useContext(RoleContext);
