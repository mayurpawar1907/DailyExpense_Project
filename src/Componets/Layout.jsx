// src/components/Layout.jsx
import React from "react";
import { Outlet } from "react-router-dom";

import Navbar from "./Navbar";


const Layout = () => {
  return (

    <>
      {/* Login Form */}
      <Navbar/>

        <Outlet />
        </>
  );
};

export default Layout;
