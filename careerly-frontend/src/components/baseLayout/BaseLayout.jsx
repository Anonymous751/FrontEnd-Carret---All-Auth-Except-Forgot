// src/components/baseLayout/BaseLayout.jsx
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar.layout.jsx";
import FooterLayout from "./Footer.layout.jsx";

const BaseLayout = () => {
  return (
    <div className="">
      <Navbar />

      {/* Nested pages render here */}
      <main className="">
        <Outlet />
      </main>

      {/* Footer */}
     <FooterLayout />
    
    </div>
  );
};

export default BaseLayout;
