import React from "react";
import { useLocation } from "react-router-dom";
import Navbar from "./Navbar";

export default function AppLayout({ children }) {
  const location = useLocation();

  // Hide Navbar on Login and Registration pages
  const hideNavbar =
    location.pathname === "/" || location.pathname === "/registration";

  return (
    <>
      {!hideNavbar && <Navbar />}
      {children}
    </>
  );
}
