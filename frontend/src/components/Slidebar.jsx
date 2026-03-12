import React, { useState, useEffect } from "react";
import { useLocation, NavLink } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import ThemeToggle from "./ThemeToggle";
import "../styles/Slidebar.css";

import {
  Home,
  Sparkles,
  IndianRupee,
  LifeBuoy,
  LayoutDashboard,
  Rocket
} from "lucide-react";

const Slidebar = () => {

  const [isOpen, setIsOpen] = useState(false);

  const location = useLocation();
  const { isDark, toggleTheme } = useTheme();

  const toggleSidebar = () => {
    setIsOpen(!isOpen);
  };

  const closeSidebar = () => {
    setIsOpen(false);
  };

  const handleThemeToggle = () => {
    toggleTheme();
    closeSidebar();
  };

  useEffect(() => {

    const handleEscape = (event) => {
      if (event.key === "Escape") {
        closeSidebar();
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };

  }, []);

  useEffect(() => {

    if (isOpen) {
      document.body.style.overflow = "hidden";
      document.body.classList.add("sidebar-open");
    } else {
      document.body.style.overflow = "";
      document.body.classList.remove("sidebar-open");
    }

  }, [isOpen]);

  const allowedRoutes = ["/", "/features", "/pricing", "/support"];

  if (!allowedRoutes.includes(location.pathname.toLowerCase())) {
    return null;
  }

  return (
    <>
      {/* toggle button */}
      <button
        className={`sidebar-toggle ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* overlay */}
      {isOpen && (
        <div
          className="sidebar-overlay active"
          onClick={closeSidebar}
        />
      )}

      {/* sidebar */}
      <aside className={`sidebar ${isOpen ? "open" : ""}`}>

        <div className="sidebar-header">
          <h2>Creator Tool</h2>
        </div>

        <nav className="sidebar-nav">

          <NavLink
            to="/"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeSidebar}
          >
            <Home size={18} /> <span>Home</span>
          </NavLink>

          <NavLink
            to="/features"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeSidebar}
          >
            <Sparkles size={18} /> <span>Features</span>
          </NavLink>

          <NavLink
            to="/pricing"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeSidebar}
          >
            <IndianRupee size={18} /> <span>Pricing</span>
          </NavLink>

          <NavLink
            to="/support"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeSidebar}
          >
            <LifeBuoy size={18} /> <span>Support</span>
          </NavLink>

          <NavLink
            to="/dashboard"
            className={({ isActive }) =>
              `nav-link ${isActive ? "active" : ""}`
            }
            onClick={closeSidebar}
          >
            <LayoutDashboard size={18} /> <span>Dashboard</span>
          </NavLink>

          {/* theme toggle */}
          <div className="theme-toggle-static">

            <div
              style={{
                padding: "0.75rem 1rem",
                borderTop: "1px solid rgba(148,163,184,0.45)",
                borderBottom: "1px solid rgba(148,163,184,0.45)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                background: "rgba(15,23,42,0.96)",
                borderRadius: "12px",
                marginTop: "6px",
              }}
            >
              <span
                style={{
                  fontSize: "0.8rem",
                  color: "#94a3b8",
                  fontWeight: 500,
                }}
              >
                Theme
              </span>

              <ThemeToggle
                isDark={isDark}
                onToggle={handleThemeToggle}
              />

            </div>

          </div>

        </nav>

        <div className="sidebar-footer">
          <button className="logout-btn" onClick={closeSidebar}>
            <Rocket size={18} style={{ marginRight: "6px" }} />
            Get Started
          </button>
        </div>

      </aside>
    </>
  );
};

export default Slidebar;