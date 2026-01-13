import React, { useState, useCallback } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/AuthPage.css";


const AuthPage = () => {
  const { login, signup, resetPassword, loading, user } = useAuth();
  const navigate = useNavigate();

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);

  const [passwordRules, setPasswordRules] = useState({
    length: false,
    uppercase: false,
    number: false,
    symbol: false,
  });

  // ---------------- VALIDATION ----------------
  const validate = useCallback(() => {
    let newErrors = {};

    if (!isLogin && !formData.name.trim()) newErrors.name = "Username is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.password) newErrors.password = "Password is required";
    if (!isLogin && !formData.confirmPassword)
      newErrors.confirmPassword = "Confirm your password";

    if (submitted) {
      if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email))
        newErrors.email = "Invalid email format";

      // ---------- SIGNUP STRONG PASSWORD CHECK ----------
      if (!isLogin) {
        if (!passwordRules.length) newErrors.password = "Password must be at least 8 characters";
        else if (!passwordRules.uppercase) newErrors.password = "Password must have an uppercase letter";
        else if (!passwordRules.number) newErrors.password = "Password must include a number";
        else if (!passwordRules.symbol) newErrors.password = "Password must include a special symbol";

        if (formData.password !== formData.confirmPassword)
          newErrors.confirmPassword = "Passwords do not match";

        if (formData.name && !/^[A-Za-z ]+$/.test(formData.name))
          newErrors.name = "Only alphabets allowed";
      } else {
        // Login: check minimal length
        if (formData.password && formData.password.length < 6)
          newErrors.password = "Minimum 6 characters required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isLogin, submitted, passwordRules]);

  // ---------------- HANDLE CHANGE ----------------
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });

    if (name === "password") {
      setPasswordRules({
        length: value.length >= 8,
        uppercase: /[A-Z]/.test(value),
        number: /\d/.test(value),
        symbol: /[\W_]/.test(value),
      });
    }

    setErrors((prev) => {
      const updated = { ...prev };
      if (value.trim() !== "") delete updated[name];
      return updated;
    });
  };

  // ---------------- HANDLE SUBMIT ----------------
  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    const isValid = validate();

    // ---------- BLOCK PROCESS IF SIGNUP RULES FAIL ----------
    if (!isValid) return; // Stop here if validation fails

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate("/dashboard");
      } else {
        await signup(formData.email, formData.password,formData.confirmPassword, formData.name);
        alert("Sign Up successful — please login.");
        setIsLogin(true);
        setFormData({ email: "", password: "", confirmPassword: "", name: "" });
        setPasswordRules({ length: false, uppercase: false, number: false, symbol: false });
        setSubmitted(false);
      }
    } catch (err) {
      alert(err.message || "Authentication failed");
    }
  };

  const handleForgotPassword = async () => {
    if (!formData.email)
      return setErrors({ email: "Enter your email first" });
    await resetPassword(formData.email);
    alert("Password reset email sent!");
  };

  return user ? (
    <Navigate to="/dashboard" replace />
  ) : (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{isLogin ? "Login" : "Sign Up"}</h1>

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <input
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
                maxLength={30}
              />
              {errors.name && submitted && <span className="error-text">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <input
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              maxLength={60}
            />
            {errors.email && submitted && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group password-group">
            <input
              type={showPassword ? "text" : "password"}
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              maxLength={32}
            />
            <button type="button" className="eye-btn" onClick={() => setShowPassword(!showPassword)}>
              {showPassword ? <FaEyeSlash /> : <FaEye />}
            </button>
            {errors.password && submitted && <span className="error-text">{errors.password}</span>}
          </div>

          {!isLogin && (
            <div className="password-tips">
              <p className={passwordRules.length ? "valid" : ""}>
                {passwordRules.length ? "✓" : "•"} At least 8 characters
              </p>
              <p className={passwordRules.uppercase ? "valid" : ""}>
                {passwordRules.uppercase ? "✓" : "•"} One uppercase letter
              </p>
              <p className={passwordRules.number ? "valid" : ""}>
                {passwordRules.number ? "✓" : "•"} One number
              </p>
              <p className={passwordRules.symbol ? "valid" : ""}>
                {passwordRules.symbol ? "✓" : "•"} One special symbol
              </p>
            </div>
          )}

          {!isLogin && (
            <div className="form-group password-group">
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                maxLength={32}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
              >
                {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
              {errors.confirmPassword && submitted && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}
            </div>
          )}

          {isLogin && (
            <div className="forgot-password">
              <button type="button" onClick={handleForgotPassword}>
                Forgot Password?
              </button>
            </div>
          )}

          <button type="submit" disabled={loading}>
            {loading ? "Processing..." : isLogin ? "Login" : "Sign Up"}
          </button>
        </form>

        <div className="toggle-login">
          <button onClick={() => setIsLogin(!isLogin)}>
            {isLogin
              ? "Don't have an account? Sign Up"
              : "Already registered? Login"}
          </button>
        </div>

        <div className="back-home">
          <Link to="/">← Back to Home</Link>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
