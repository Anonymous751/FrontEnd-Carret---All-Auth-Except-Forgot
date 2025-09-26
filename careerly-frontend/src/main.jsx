import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ThemeProvider } from "./contexts/ThemeContext.jsx";
import { AuthProvider } from "./contexts/AuthContext.jsx";
import { RoleProvider } from "./contexts/RoleContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <RoleProvider>
      <AuthProvider>
        <ThemeProvider>
          <App />
        </ThemeProvider>
      </AuthProvider>
    </RoleProvider>
  </StrictMode>
);
