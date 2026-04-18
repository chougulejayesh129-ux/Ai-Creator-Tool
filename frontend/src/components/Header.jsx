import React, { useState, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/Header.css";

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [headerData, setHeaderData] = useState(null);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetch("http://localhost:5000/api/header")
      .then((res) => res.json())
      .then((data) => setHeaderData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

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

  if (!headerData) {
    return <div>Loading...</div>;
  }

  return (
    <header className="header">
      <div className="header-content">
        {/* LOGO */}
        <NavLink to="/" className="logo">
          <span>{headerData.logoText}</span>
        </NavLink>

        {/* DESKTOP NAV LINKS */}
        <nav className="nav desktop-nav">
          {headerData.desktopNavLinks.map((link, index) => (
            <NavLink key={index} to={link.path} className="nav-link">
              {link.label}
            </NavLink>
          ))}
        </nav>

        {/* USER ACTIONS */}
        <div className="user-actions">
          {!user ? (
            <>
              <NavLink to={headerData.signInPath} className="nav-link desktop-nav">
                {headerData.signInText}
              </NavLink>
              <NavLink to={headerData.getStartedPath} className="btn btn-primary desktop-nav">
                {headerData.getStartedText}
              </NavLink>
            </>
          ) : (
            <div className="profile-wrapper">
              <div className="profile-circle">
                {getInitials(user.name)}
              </div>

              <div className="profile-dropdown">
                <p className="profile-name">{user.name}</p>
                <button onClick={handleLogout}>{headerData.logoutText}</button>
              </div>
            </div>
          )}

          {/* Mobile Menu Toggle */}
          <button
            className="mobile-menu-btn"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
          </button>
        </div>
      </div>

      {/* MOBILE NAV */}
      {isMenuOpen && (
        <div className="mobile-nav">
          <nav className="mobile-links">
            {headerData.mobileNavLinks.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                className="nav-link"
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </NavLink>
            ))}

            {!user ? (
              <>
                <NavLink
                  to={headerData.signInPath}
                  className="nav-link"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {headerData.signInText}
                </NavLink>
                <NavLink
                  to={headerData.getStartedPath}
                  className="btn btn-primary"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {headerData.getStartedText}
                </NavLink>
              </>
            ) : (
              <button className="mobile-logout" onClick={handleLogout}>
                {headerData.logoutText}
              </button>
            )}
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;