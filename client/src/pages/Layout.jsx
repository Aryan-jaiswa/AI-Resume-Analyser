import React from "react";
import { Outlet } from "react-router-dom";
import Navbar from "../components/Navbar";

const Layout = () => {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(20,184,166,0.14),_transparent_35%),linear-gradient(180deg,_#f8fafc_0%,_#eef7f5_100%)]">
      <div className="min-h-screen">
        <Navbar />
        <Outlet />
      </div>
    </div>
  );
};

export default Layout;
