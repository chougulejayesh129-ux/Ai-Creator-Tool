import React, { useState } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/AuthPage.css";

const AuthPage = () => {
  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    name: "",
  });
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [showSuccesMessageAfterSignUp , setShowSuccessMessageAfterSignUp] = useState(false);

  const { login, signup, resetPassword, loading, user } = useAuth();
  const navigate = useNavigate();

  // ✅ already logged-in user ko auth page par aane mat do
  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate("/dashboard", { replace: true });
      } else {
        await signup(formData.email, formData.password, formData.name);
        setShowSuccessMessageAfterSignUp(true);
        setTimeout(()=>{
          setShowSuccessMessageAfterSignUp(false);
          navigate("/auth", { replace: true });
        },2000);
        setIsLogin(true);
        setFormData({ email: "", password: "", name: "" });
      }
    } catch (err) {
      setError(err.message || "Authentication failed");
    }
  };

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (error) setError("");
  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setError("Please enter your email first");
      return;
    }
    setError("");
    setMessage("");
    try {
      await resetPassword(formData.email);
      setMessage("✅ Password reset link sent to your email!");
    } catch (err) {
      setError(err.message || "Failed to send reset email");
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{isLogin ? "Login" : "Sign Up"}</h1>

        <p className="subtitle">
          {isLogin
            ? "Enter your email and password to login"
            : "Create a new account and get 10 free credits!"}
        </p>

        {error && <div className="error">{error}</div>}
        {message && <div className="success">{message}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                placeholder="Full Name"
                required
              />
            </div>
          )}

          <div className="form-group">
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleInputChange}
              placeholder="Email"
              required
            />
          </div>

          {/* PASSWORD */}
          <div className="form-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              value={formData.password}
              onChange={handleInputChange}
              placeholder="Password"
              required
            />
            <button
              type="button"
              className="eye-btn"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
          </div>

          {/* FORGOT PASSWORD BUTTON */}
          {isLogin && (
            <div className="forgot-password">
              <button type="button" onClick={handleForgotPassword}>
                Forgot Password?
              </button>
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading
              ? "Loading..."
              : isLogin
              ? "Login"
              : "Sign Up & Get 10 Credits!"}
          </button>
        </form>

        <div className="toggle-login">
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already have an account? Login"}
          </button>
        </div>

        <div className="back-home">
          <Link to="/">← Back to Home</Link>
        </div>

        {showSuccesMessageAfterSignUp && (
          
          <div className="success-popup" style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '15px 20px',
            borderRadius: '10px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            zIndex: 1000,
            animation: 'slideIn 0.5s ease-out'
          }}>
            🎉 You have successfully signed up , please login to get started 
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;
