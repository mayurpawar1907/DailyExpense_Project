// src/components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "./Navbar";

const Layout = () => {
  return (
    <>
      {/* Fixed Navbar */}
      <div className="fixed top-0 left-0 w-full z-50">
        <Navbar />
      </div>

      {/* Page Content with padding to avoid overlap */}
      <div className="pt-[60px]">
        <Outlet />
      </div>
    </>
  );
};

export default Layout;
