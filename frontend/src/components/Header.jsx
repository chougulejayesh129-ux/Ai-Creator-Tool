import React, { useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  // 🔥 initials logic
  const getInitials = (name) => {
    if (!name) return "";
    const parts = name.trim().split(" ");
    const first = parts[0]?.charAt(0).toUpperCase() || "";
    const last =
      parts.length > 1
        ? parts[parts.length - 1].charAt(0).toUpperCase()
        : "";
    return first + last;
  };

  const handleLogout = () => {
    logout();
    setIsMenuOpen(false);
    navigate("/", { replace: true });
  };

  return (
    <header className="header">
      <div className="header-content">

        {/* ===== LOGO ===== */}
        <NavLink to="/" className="logo">
          <span>Creator Tools</span>
        </NavLink>

        {/* ===== DESKTOP NAV LINKS ===== */}
        <nav className="nav desktop-nav">
          <NavLink to="/" className="nav-link">Home</NavLink>
          <NavLink to="/features" className="nav-link">Features</NavLink>
          <NavLink to="/pricing" className="nav-link">Pricing</NavLink>
          <NavLink to="/support" className="nav-link">Support</NavLink>
           <NavLink to="/Dashboard" className="nav-link">Dashboard</NavLink>
        </nav>

        {/* ===== USER ACTIONS (DESKTOP + MOBILE VISIBLE) ===== */}
        <div className="user-actions">
          {!user ? (
            <>
              <NavLink to="/auth" className="nav-link desktop-nav">
                Sign In
              </NavLink>
              <NavLink to="/auth" className="btn btn-primary desktop-nav">
                Get Started
              </NavLink>
            </>
          ) : (
            <div className="profile-wrapper">
              <div className="profile-circle">
                {getInitials(user.name)}
              </div>

              <div className="profile-dropdown">
                <p className="profile-name">{user.name}</p>
                <button onClick={handleLogout}>Logout</button>
              </div>
            </div>
          )}

          {/* ☰ Mobile Menu Toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            
          </button>
        </div>
      </div>

      {/* ===== MOBILE NAV ===== */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <nav className="mobile-links">

            <NavLink to="/" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Home
            </NavLink>
            <NavLink to="/features" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Features
            </NavLink>
            <NavLink to="/pricing" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Pricing
            </NavLink>
            <NavLink to="/support" className="nav-link" onClick={() => setIsMenuOpen(false)}>
              Support
            </NavLink>

            {!user ? (
              <>
                <NavLink to="/auth" className="nav-link" onClick={() => setIsMenuOpen(false)}>
                  Sign In
                </NavLink>
                <NavLink to="/auth" className="btn btn-primary" onClick={() => setIsMenuOpen(false)}>
                  Get Started
                </NavLink>
              </>
            ) : (
              <button className="mobile-logout" onClick={handleLogout}>
                Logout
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
