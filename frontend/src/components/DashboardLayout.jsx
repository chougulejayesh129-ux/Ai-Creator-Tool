import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);

  // Handle resize for mobile responsiveness
  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= 768);
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Reset body styles
  useEffect(() => {
    document.body.style.margin = "0";
    document.body.style.padding = "0";
    document.body.style.overflow = "hidden";
    document.documentElement.style.height = "100%";
    document.body.style.height = "100%";

    return () => {
      document.body.style.overflow = "auto";
    };
  }, []);

  const navigation = [
    { name: "Dashboard", href: "/dashboard", icon: "🏠", type: "link" },
    { name: "Script Generator", href: "/tools/script-generator", icon: "🎬", type: "link" },
    { name: "Caption Generator", href: "/tools/caption-generator", icon: "💬", type: "link" },
    { name: "Thumbnail Editor", href: "/tools/thumbnail-editor", icon: "🖼️", type: "link" },
  ];

  const bottomNavigation = [
    { name: "Upgrade Plan", href: "/pricing", icon: "👑", type: "link", special: "upgrade" },
    { name: "Sign Out", href: "#", icon: "🚪", type: "button", special: "logout" },
  ];

  const isActive = (path) => location.pathname === path;

  const getNavColor = (active, special) => {
    if (active) return "white";
    if (special === "upgrade") return "#f59e0b";
    if (special === "logout") return "#ef4444";
    return "#475569";
  };

  const getNavBackground = (active, special) => {
    if (active) return "linear-gradient(135deg, #4f46e5, #6366f1)";
    if (special === "upgrade") return "rgba(245, 158, 11, 0.1)";
    if (special === "logout") return "rgba(239, 68, 68, 0.1)";
    return "transparent";
  };

  const handleNavClick = (item) => {
    if (item.special === "logout") logout();
  };

  const renderNavItem = (item, index) => {
    const ItemComponent = item.type === "link" ? Link : "button";
    const itemProps = item.type === "link" ? { to: item.href } : { onClick: () => handleNavClick(item) };
    return (
      <ItemComponent
        key={index}
        {...itemProps}
        style={{
          display: "flex",
          alignItems: "center",
          padding: "0.75rem",
          borderRadius: "12px",
          textDecoration: "none",
          color: getNavColor(isActive(item.href), item.special),
          background: getNavBackground(isActive(item.href), item.special),
          fontWeight: 500,
          fontSize: "0.875rem",
          marginBottom: "0.5rem",
          transition: "all 0.3s ease",
          boxShadow: isActive(item.href) ? "0 4px 12px rgba(79, 70, 229, 0.3)" : "none",
          border: "none",
          width: "100%",
          textAlign: "left",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          if (!isActive(item.href)) {
            if (item.special === "upgrade") e.target.style.background = "rgba(245, 158, 11, 0.2)";
            else if (item.special === "logout") e.target.style.background = "rgba(239, 68, 68, 0.2)";
            else e.target.style.background = "rgba(79, 70, 229, 0.1)";
            e.target.style.transform = "translateX(4px)";
          }
        }}
        onMouseLeave={(e) => {
          if (!isActive(item.href)) {
            e.target.style.background = getNavBackground(false, item.special);
            e.target.style.color = getNavColor(false, item.special);
            e.target.style.transform = "translateX(0px)";
          }
        }}
      >
        <span style={{ fontSize: "1.25rem", marginRight: isSidebarOpen ? "0.75rem" : 0, display: "flex", justifyContent: "center" }}>
          {item.icon}
        </span>
        <span style={{ display: isSidebarOpen ? "block" : "none", whiteSpace: "nowrap" }}>{item.name}</span>
      </ItemComponent>
    );
  };

  // Sidebar width
  const sidebarWidth = isSidebarOpen ? 300 : 80; // desktop
  const sidebarMobileWidth = 280; // mobile

  const sidebarStyle = {
    width: isMobile ? sidebarMobileWidth : sidebarWidth,
    height: "100vh",
    background: "rgba(255, 255, 255, 0.98)",
    backdropFilter: "blur(20px)",
    borderRight: "1px solid #e2e8f0",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
    boxShadow: "2px 0 10px rgba(0,0,0,0.08)",
    position: isMobile ? "fixed" : "relative",
    top: 0,
    left: 0,
    transform: isMobile ? (isSidebarOpen ? "translateX(0)" : "translateX(-100%)") : "none",
    zIndex: 1000,
    overflow: "hidden",
  };

  const mainContentStyle = {
    flex: 1,
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "#f7fafc",
    overflow: "hidden",
    // marginLeft: isMobile ? 0 : sidebarWidth, // use sidebarWidth dynamically
    transition: "margin-left 0.3s ease",
  };

  return (
    <div style={{ display: "flex", height: "100vh", width: "100vw", fontFamily: "'Inter', sans-serif", margin: 0, padding: 0, background: "#f7fafc", overflow: "hidden", position: "fixed", top: 0, left: 0 }}>
      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          style={{ position: "fixed", inset: 0, background: "rgba(0,0,0,0.4)", zIndex: 999 }}
        />
      )}

      {/* Sidebar */}
      <aside style={sidebarStyle}>
        {/* Logo + Close */}
        <div style={{ padding: "1.5rem", borderBottom: "1px solid #e2e8f0", background: "white", flexShrink: 0, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Link to="/dashboard" style={{ display: "flex", alignItems: "center", gap: "0.75rem", textDecoration: "none", color: "#0f172a", fontWeight: 700, fontSize: "1.25rem" }}>
            <span>✨</span>
            {isSidebarOpen && <span>Creator Tools</span>}
          </Link>
          {isMobile && (
            <button onClick={() => setIsSidebarOpen(false)} style={{ background: "none", border: "none", fontSize: "1.25rem", cursor: "pointer" }}>✕</button>
          )}
        </div>

        {/* User Info */}
        {isSidebarOpen && (
          <div style={{ padding: "1.5rem", borderBottom: "1px solid #e2e8f0", background: "white", flexShrink: 0 }}>
            <div style={{ width: 50, height: 50, borderRadius: "50%", background: "linear-gradient(135deg, #4f46e5, #6366f1)", color: "white", display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 700, fontSize: "1.25rem", marginBottom: "0.75rem", boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)" }}>
              {user?.name?.charAt(0)?.toUpperCase() || "U"}
            </div>
            <h4 style={{ margin: 0, fontSize: "1rem", fontWeight: 600, color: "#0f172a" }}>{user?.name || "User"}</h4>
            <p style={{ margin: "0.25rem 0 0 0", fontSize: "0.875rem", color: "#6b7280" }}>{user?.plan || "free"} plan</p>
          </div>
        )}

        {/* Navigation */}
        <div style={{ flex: 1, display: "flex", flexDirection: "column", background: "white", overflow: "hidden", minHeight: 0 }}>
          <div style={{ padding: "1.5rem 1rem 1rem 1rem", flex: 1, display: "flex", flexDirection: "column", overflow: "auto", minHeight: 0 }}>
            {navigation.map((item, index) => renderNavItem(item, index))}
          </div>

          {/* Bottom Navigation */}
          <div style={{ marginTop: "auto", paddingTop: "1rem", paddingBottom: "1rem", borderTop: "1px solid #e2e8f0", background: "white", flexShrink: 0 }}>
            {bottomNavigation.map((item, index) => renderNavItem(item, index + 100))}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={mainContentStyle}>
        {/* Top Bar */}
        <header style={{ display: "flex", alignItems: "center", padding: "1rem 2rem", background: "white", borderBottom: "1px solid #e2e8f0", boxShadow: "0 1px 3px rgba(0,0,0,0.08)", minHeight: 70, flexShrink: 0 }}>
          <button
            style={{ background: "none", border: "none", padding: "0.5rem", borderRadius: 8, cursor: "pointer", fontSize: "1.25rem", transition: "all 0.3s ease", color: "#374151" }}
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            onMouseEnter={(e) => { e.target.style.background = "rgba(79, 70, 229, 0.1)"; e.target.style.color = "#4f46e5"; }}
            onMouseLeave={(e) => { e.target.style.background = "none"; e.target.style.color = "#374151"; }}
          >
            ☰
          </button>
          <span style={{ marginLeft: "1rem", fontWeight: 600, color: "#0f172a" }}>Dashboard</span>
        </header>

        {/* Page Content */}
        <div style={{ flex: 1, overflow: "auto", background: "#f7fafc", height: "calc(100vh - 70px)" }}>
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;
