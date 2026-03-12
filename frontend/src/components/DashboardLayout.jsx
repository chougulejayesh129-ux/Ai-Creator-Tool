import React, { useState, useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useTheme } from "../context/ThemeContext";
import "../styles/DashboardLayout.css";
import "../styles/AboutUs.css";
import {
  Home,
  Clapperboard,
  MessageCircle,
  Image,
  Menu,
  X,
  LayoutDashboard,
  Crown,
  LogOut
} from "lucide-react";

const DashboardLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();

  // ✅ Initialize from sessionStorage (persists across route changes)
  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    if (typeof window !== "undefined") {
      const saved = sessionStorage.getItem("dashboardSidebarOpen");
      return saved ? JSON.parse(saved) : false;
    }
    return false;
  });

  const [isMobile, setIsMobile] = useState(window.innerWidth <= 768);
  const { isDark } = useTheme();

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

  // Apply theme class to body
  useEffect(() => {
    document.body.classList.remove("light", "dark");
    document.body.classList.add(isDark ? "dark" : "light");
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  // ✅ NEW: Clear sidebar state when component unmounts
useEffect(() => {
  return () => {
    // Jab DashboardLayout unmount ho, sidebar state clear kar do
    sessionStorage.removeItem("dashboardSidebarOpen");
  };
}, []);

  // ✅ Save sidebar state to sessionStorage on every change
  useEffect(() => {
    if (typeof window !== "undefined") {
      sessionStorage.setItem("dashboardSidebarOpen", JSON.stringify(isSidebarOpen));
    }
  }, [isSidebarOpen]);

  const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: <LayoutDashboard size={20}/>, type: "link" },
  { name: "Script Generator", href: "/tools/script-generator", icon: <Clapperboard size={20}/>, type: "link" },
  { name: "Caption Generator", href: "/tools/caption-generator", icon: <MessageCircle size={20}/>, type: "link" },
  { name: "Thumbnail Editor", href: "/tools/thumbnail-editor", icon: <Image size={20}/>, type: "link" },
  { name: "Home", href: "/", icon: <Home size={20}/>, type: "link" },
];

const bottomNavigation = [
  {
    name: "Upgrade Plan",
    href: "/pricing",
    icon: <Crown size={20} />,
    type: "link",
    special: "upgrade"
  },
  {
    name: "Sign Out",
    href: "#",
    icon: <LogOut size={20} />,
    type: "button",
    special: "logout"
  }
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
    const active = isActive(item.href);
    const ItemComponent = item.type === "link" ? Link : "button";
    const itemProps =
      item.type === "link"
        ? {
            to: item.href,
            // ✅ MOBILE: Auto-close sidebar on link click
            onClick: () => {
              if (isMobile) {
                setIsSidebarOpen(false);
                sessionStorage.setItem("dashboardSidebarOpen", JSON.stringify(false));
              }
            },
          }
        : { onClick: () => handleNavClick(item) };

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
          color: getNavColor(active, item.special),
          background: getNavBackground(active, item.special),
          fontWeight: 500,
          fontSize: "0.875rem",
          marginBottom: "0.5rem",
          transition: "all 0.3s ease",
          boxShadow: active
            ? "0 4px 12px rgba(79, 70, 229, 0.3)"
            : "none",
          border: "none",
          width: "100%",
          textAlign: "left",
          cursor: "pointer",
        }}
        onMouseEnter={(e) => {
          if (!active) {
            if (item.special === "upgrade")
              e.currentTarget.style.background = "rgba(245, 158, 11, 0.2)";
            else if (item.special === "logout")
              e.currentTarget.style.background = "rgba(239, 68, 68, 0.2)";
            else e.currentTarget.style.background = "rgba(79, 70, 229, 0.1)";
            e.currentTarget.style.transform = "translateX(4px)";
          }
        }}
        onMouseLeave={(e) => {
          if (!active) {
            e.currentTarget.style.background = getNavBackground(false, item.special);
            e.currentTarget.style.color = getNavColor(false, item.special);
            e.currentTarget.style.transform = "translateX(0px)";
          }
        }}
      >
        <span
          style={{
            fontSize: "1.25rem",
            marginRight: isSidebarOpen ? "0.75rem" : 0,
            display: "flex",
            justifyContent: "center",
          }}
        >
          {item.icon}
        </span>
        <span
          style={{
            display: isSidebarOpen ? "block" : "none",
            whiteSpace: "nowrap",
          }}
        >
          {item.name}
        </span>
      </ItemComponent>
    );
  };

  // Sidebar width
  const sidebarWidth = isSidebarOpen ? 300 : 80;
  const sidebarMobileWidth = 280;

  const sidebarStyle = {
    width: isMobile ? sidebarMobileWidth : sidebarWidth,
    height: "100vh",
    background: "var(--sidebar-bg)",
    backdropFilter: "blur(20px)",
    borderRight: "1px solid var(--border-color)",
    display: "flex",
    flexDirection: "column",
    transition: "all 0.3s ease",
    boxShadow: "2px 0 10px rgba(0,0,0,0.08)",
    position: isMobile ? "fixed" : "relative",
    top: 0,
    left: 0,
    transform: isMobile
      ? isSidebarOpen
        ? "translateX(0)"
        : "translateX(-100%)"
      : "none",
    zIndex: isMobile ? 2000 : 1000,
    overflow: "hidden",
  };

  const mainContentStyle = {
    flex: 1,
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    background: "var(--app-bg)",
    color: "var(--text-main)",
    overflow: "hidden",
    transition: "margin-left 0.3s ease",
  };

  const renderUserNameChar = () => {
    if (!isSidebarOpen) return null;

    return (
      <div
        style={{
          padding: "1.5rem",
          borderBottom: "1px solid var(--border-color)",
          background: "var(--surface-bg)",
          flexShrink: 0,
        }}
      >
        <div
          style={{
            width: 50,
            height: 50,
            borderRadius: "50%",
            background: "linear-gradient(135deg, #4f46e5, #6366f1)",
            color: "white",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 700,
            fontSize: "1.25rem",
            marginBottom: "0.75rem",
            boxShadow: "0 4px 12px rgba(79, 70, 229, 0.3)",
          }}
        >
          {user?.name?.charAt(0)?.toUpperCase() || "U"}
        </div>
        <h4
          style={{
            margin: 0,
            fontSize: "1rem",
            fontWeight: 600,
            color: "var(--text-main)",
          }}
        >
          {user?.name || "User"}
        </h4>
        <p
          style={{
            margin: "0.25rem 0 0 0",
            fontSize: "0.875rem",
            color: "var(--text-muted)",
          }}
        >
          {user?.plan || "free"} plan
        </p>
      </div>
    );
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        width: "100vw",
        fontFamily: "'Inter', sans-serif",
        margin: 0,
        padding: 0,
        background: "var(--app-bg)",
        color: "var(--text-main)",
        overflow: "hidden",
        position: "fixed",
        top: 0,
        left: 0,
      }}
    >
      {/* Mobile Overlay */}
      {isMobile && isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          style={{
            position: "fixed",
            inset: 0,
            background: "rgba(0,0,0,0.5)",
            zIndex: 1999,
          }}
        />
      )}

      {/* Sidebar */}
      <aside style={sidebarStyle}>
        {/* Logo + Toggle Icon */}
        <div
          style={{
            padding: "1.5rem",
            borderBottom: "1px solid var(--border-color)",
            background: "var(--surface-bg)",
            flexShrink: 0,
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
          }}
        >
          <div
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            style={{
              display: "flex",
              alignItems: "center",
              gap: "0.75rem",
              cursor: "pointer",
              color: "var(--text-main)",
              fontWeight: 700,
              fontSize: "1.25rem",
            }}
          >
            <span style={{ fontSize: "1.4rem" }}>
              {isSidebarOpen ? <X size={22}/> : <Menu size={22}/>}
            </span>
            {isSidebarOpen && <span>Creator Tools</span>}
          </div>
        </div>

        {/* User Info */}
        {renderUserNameChar()}

        {/* Navigation */}
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            background: "var(--surface-bg)",
            overflow: "hidden",
            minHeight: 0,
          }}
        >
          <div
            style={{
              padding: "1.5rem 1rem 1rem 1rem",
              flex: 1,
              display: "flex",
              flexDirection: "column",
              overflow: "auto",
              minHeight: 0,
            }}
          >
            {navigation.map((item, index) => renderNavItem(item, index))}
          </div>

          {/* Bottom Navigation */}
          <div
            style={{
              marginTop: "auto",
              paddingTop: "1rem",
              paddingBottom: "1rem",
              borderTop: "1px solid var(--border-color)",
              background: "var(--surface-bg)",
              flexShrink: 0,
            }}
          >
            {bottomNavigation.map((item, index) =>
              renderNavItem(item, index + 100)
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main style={mainContentStyle}>
        {/* Top Bar */}
        <header
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            padding: "1rem 2rem",
            background: "var(--surface-bg)",
            borderBottom: "1px solid var(--border-color)",
            boxShadow: "0 1px 3px rgba(0,0,0,0.12)",
            minHeight: 70,
            flexShrink: 0,
            color: "var(--text-main)",
            marginLeft: "20px",
          }}
        >
          {/* Left side - Mobile Toggle Button */}
          <div style={{ display: "flex", alignItems: "center" }}>
            {isMobile && (
              <button
                onClick={() => setIsSidebarOpen(true)}
                style={{
                  background: "none",
                  border: "none",
                  padding: "0.5rem",
                  borderRadius: 8,
                  cursor: "pointer",
                  fontSize: "1.25rem",
                  transition: "all 0.3s ease",
                  color: "var(--text-main)",
                  marginLeft: "-1.2rem",
                }}
                aria-label="Open sidebar"
              >
                <Menu size={22}/>
              </button>
            )}

            <span
              style={{
                marginLeft: "1rem",
                fontWeight: 600,
                color: "var(--text-main)",
              }}
            >
              Dashboard
            </span>
          </div>
        </header>

        {/* Page Content */}
        <div
          style={{
            flex: 1,
            overflow: "auto",
            background: "var(--app-bg)",
            color: "var(--text-main)",
            height: "calc(100vh - 70px)",
          }}
        >
          {children}
        </div>
      </main>
    </div>
  );
};

export default DashboardLayout;