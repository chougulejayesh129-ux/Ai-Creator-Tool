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
  const [slidebarData, setSlidebarData] = useState(null);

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
    fetch("http://localhost:5000/api/slidebar")
      .then((res) => res.json())
      .then((data) => setSlidebarData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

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

  if (!slidebarData) {
    return <div>Loading...</div>;
  }

  if (!slidebarData.allowedRoutes.includes(location.pathname.toLowerCase())) {
    return null;
  }

  const iconMap = {
    Home: <Home size={18} />,
    Sparkles: <Sparkles size={18} />,
    IndianRupee: <IndianRupee size={18} />,
    LifeBuoy: <LifeBuoy size={18} />,
    LayoutDashboard: <LayoutDashboard size={18} />,
    Rocket: <Rocket size={18} style={{ marginRight: "6px" }} />,
  };

  return (
    <>
      <button
        className={`sidebar-toggle ${isOpen ? "active" : ""}`}
        onClick={toggleSidebar}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {isOpen && (
        <div
          className="sidebar-overlay active"
          onClick={closeSidebar}
        />
      )}

      <aside className={`sidebar ${isOpen ? "open" : ""}`}>
        <div className="sidebar-header">
          <h2>{slidebarData.title}</h2>
        </div>

        <nav className="sidebar-nav">
          {slidebarData.navLinks.map((link, index) => (
            <NavLink
              key={index}
              to={link.path}
              className={({ isActive }) =>
                `nav-link ${isActive ? "active" : ""}`
              }
              onClick={closeSidebar}
            >
              {iconMap[link.icon]} <span>{link.label}</span>
            </NavLink>
          ))}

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
                {slidebarData.themeLabel}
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
            {iconMap[slidebarData.footerButtonIcon]}
            {slidebarData.footerButtonText}
          </button>
        </div>
      </aside>
    </>
  );
};

export default Slidebar;