import React, { useState, useEffect, useRef } from "react";
import { useLocation, NavLink } from "react-router-dom";
import "../styles/Slidebar.css";

const CinematicSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const closeSidebar = () => setIsOpen(false);

  useEffect(() => {
    const closeOnEscape = (e) => e.key === "Escape" && setIsOpen(false);
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  useEffect(() => {
    if (isOpen && sidebarRef.current) sidebarRef.current.focus();
  }, [isOpen]);

  const allowedRoutes = [
    "/",
    "/features",
    "/pricing",
    "/support",
    "/dashboard"
  ];

  if (!allowedRoutes.includes(location.pathname.toLowerCase())) return null;

  return (
    <>
      <button
        className={`sidebar-toggle ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
        aria-expanded={isOpen}
      >
        <span></span><span></span><span></span>
      </button>

      <aside
        className={`sidebar ${isOpen ? "open" : ""}`}
        ref={sidebarRef}
        tabIndex="-1"
      >
        <div className="sidebar-header">
          <h2>Creator Tool</h2>
        </div>

        <nav className="sidebar-nav">

          <NavLink 
            to="/" 
            className="nav-link"
            onClick={closeSidebar}
          >
            Dashboard
          </NavLink>

          <NavLink 
            to="/features"
            className="nav-link"
            onClick={closeSidebar}
          >
            Features
          </NavLink>

          <NavLink 
            to="/pricing"
            className="nav-link"
            onClick={closeSidebar}
          >
            Pricing
          </NavLink>

          <NavLink 
            to="/support"
            className="nav-link"
            onClick={closeSidebar}
          >
            Support
          </NavLink>

          <NavLink 
            to="/auth"
            className="nav-link"
            onClick={closeSidebar}
          >
            Signin/Login
          </NavLink>

        </nav>
      </aside>

      {isOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}
    </>
  );
};

export default CinematicSidebar;
