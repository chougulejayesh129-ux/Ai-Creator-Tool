import React, { useState, useEffect, useRef } from "react";
import { useLocation, Link } from "react-router-dom";
import "../styles/Slidebar.css";

const CinematicSidebar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const sidebarRef = useRef(null);
  const location = useLocation();

  const toggleSidebar = () => setIsOpen((prev) => !prev);
  const closeSidebar = () => setIsOpen(false);

  // ── ESC key se close ─────────────────────────
  useEffect(() => {
    const closeOnEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", closeOnEscape);
    return () => document.removeEventListener("keydown", closeOnEscape);
  }, []);

  // ── focus for accessibility ──────────────────
  useEffect(() => {
    if (isOpen && sidebarRef.current) sidebarRef.current.focus();
  }, [isOpen]);

  // ── sirf allowed routes pe sidebar ────────────
  const allowedRoutes = ["/", "/features", "/pricing", "/support"];
  if (!allowedRoutes.includes(location.pathname)) return null;

  return (
    <>
      {/* ── toggle button ───────────────────────── */}
      <button
        className={`sidebar-toggle ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
        aria-label="Toggle sidebar"
        aria-expanded={isOpen}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* ── sidebar ─────────────────────────────── */}
      <aside
        className={`sidebar ${isOpen ? "open" : ""}`}
        ref={sidebarRef}
        tabIndex="-1"
      >
        <div className="sidebar-header">
          <h2>Creator Tool</h2>
        </div>

        <nav className="sidebar-nav">
          <Link to="/" className="nav-link" onClick={closeSidebar}>
             Dashboard
          </Link>

          <Link to="/features" className="nav-link" onClick={closeSidebar}>
             Features
          </Link>

          <Link to="/pricing" className="nav-link" onClick={closeSidebar}>
             Pricing
          </Link>

          <Link to="/support" className="nav-link" onClick={closeSidebar}>
             Support
          </Link>
          <Link to="/auth" className="nav-link" onClick={closeSidebar}>
             Signin/Login
          </Link>
        </nav>
      </aside>

      {/* ── overlay click se close ───────────────── */}
      {isOpen && <div className="sidebar-overlay" onClick={closeSidebar} />}
    </>
  );
};

export default CinematicSidebar;
