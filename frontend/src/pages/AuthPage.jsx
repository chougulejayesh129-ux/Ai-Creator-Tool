import React, { useState, useCallback, useRef } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/AuthPage.css";

const AuthPage = () => {
  const { login, signup, loading, user, resetPassword } = useAuth();
  const navigate = useNavigate();
  const errorTimerRef = useRef(null);

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");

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

  const validate = useCallback(() => {
    let newErrors = {};

    if (!isLogin && !formData.name.trim())
      newErrors.name = "Username is required";
    if (!formData.email.trim())
      newErrors.email = "Email is required";
    if (!formData.password && isLogin)
      newErrors.password = "Password is required";
    if (!isLogin && !formData.confirmPassword)
      newErrors.confirmPassword = "Confirm your password";

    if (submitted) {
      if (
        formData.email &&
        !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
      ) {
        newErrors.email = "Invalid email format";
      }

      if (formData.password && formData.password.length > 15) {
        newErrors.password = "Password cannot exceed 15 characters";
      }

      if (!isLogin) {
        if (!passwordRules.length)
          newErrors.password = "Password must be at least 8 characters";
        else if (!passwordRules.uppercase)
          newErrors.password = "Password must have an uppercase letter";
        else if (!passwordRules.number)
          newErrors.password = "Password must include a number";
        else if (!passwordRules.symbol)
          newErrors.password = "Password must include a special symbol";

        if (formData.password !== formData.confirmPassword)
          newErrors.confirmPassword = "Passwords do not match";

        if (formData.name && !/^[A-Za-z ]+$/.test(formData.name))
          newErrors.name = "Only alphabets allowed";
      } else {
        if (formData.password && formData.password.length < 6)
          newErrors.password = "Minimum 6 characters required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isLogin, submitted, passwordRules]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "password" && value.length > 15) {
      setErrors({ password: "Password cannot exceed 15 characters" });

      clearTimeout(errorTimerRef.current);
      errorTimerRef.current = setTimeout(() => {
        setErrors({});
      }, 2000);

      return;
    }
    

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
  if (!prev) return {};

  const updated = { ...prev };

  // field ka error hatao
  delete updated[name];

  // jaise hi user type kare ya field blank kare
  if (value.trim() === "") {
    delete updated.general;
  }

  // typing pe bhi general error hatao
  delete updated.general;

  return Object.keys(updated).length ? updated : {};
});

  };

  const handleForgotPassword = async () => {
    if (!formData.email) {
      setErrors({ email: "Enter email to reset password" });
      return;
    }

    try {
      await resetPassword(formData.email);
      setSuccessMessage("Password reset link sent to your email");

      setTimeout(() => {
        setSuccessMessage("");
      }, 2000);
    } catch (err) {
      setErrors({ general: err.message || "Failed to send reset email" });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);
    if (!validate()) return;

    try {
      if (isLogin) {
        await login(formData.email, formData.password);
        navigate("/dashboard");
      } else {
        await signup(
          formData.email,
          formData.password,
          formData.confirmPassword,
          formData.name
        );

        setSuccessMessage("Signup successful! Please login.");

        setFormData({
          email: "",
          password: "",
          confirmPassword: "",
          name: "",
        });

        setSubmitted(false);
        setIsLogin(true);

        setTimeout(() => {
          setSuccessMessage("");
        }, 2000);
      }
    } catch (err) {
      setErrors({ general: err.message || "Authentication failed" });
    }
  };

  if (user) return <Navigate to="/dashboard" replace />;

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>{isLogin ? "Login" : "Sign Up"}</h1>

        {successMessage && <div className="success-msg">{successMessage}</div>}
        {errors.general && <div className="error-text">{errors.general}</div>}

        <form onSubmit={handleSubmit}>
          {!isLogin && (
            <div className="form-group">
              <input
                name="name"
                placeholder="Full Name"
                value={formData.name}
                onChange={handleChange}
              />
              {errors.name && <span className="error-text">{errors.name}</span>}
            </div>
          )}

          <div className="form-group">
            <input
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
            />
            {errors.email && <span className="error-text">{errors.email}</span>}
          </div>

          <div className="form-group">
            <div className="password-input-wrapper">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                placeholder="Password"
                value={formData.password}
                onChange={handleChange}
              />
              <button
                type="button"
                className="eye-btn"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            {errors.password && (
              <span className="error-text">{errors.password}</span>
            )}
          </div>

          {isLogin && (
            <div className="forgot-password">
              <button type="button" onClick={handleForgotPassword}>
                Forgot Password?
              </button>
            </div>
          )}

          {!isLogin && (
            <div className="password-tips vertical">
              <p className={passwordRules.length ? "valid" : ""}>✓ 8 characters</p>
              <p className={passwordRules.uppercase ? "valid" : ""}>✓ One uppercase</p>
              <p className={passwordRules.number ? "valid" : ""}>✓ One number</p>
              <p className={passwordRules.symbol ? "valid" : ""}>✓ One symbol</p>
            </div>
          )}

          {!isLogin && (
            <div className="form-group">
              <div className="password-input-wrapper">
                <input
                  type={showConfirmPassword ? "text" : "password"}
                  name="confirmPassword"
                  placeholder="Confirm Password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                />
                <button
                  type="button"
                  className="eye-btn"
                  onClick={() =>
                    setShowConfirmPassword(!showConfirmPassword)
                  }
                >
                  {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>
              {errors.confirmPassword && (
                <span className="error-text">{errors.confirmPassword}</span>
              )}
            </div>
          )}

          <button type="submit" disabled={loading}>
            {isLogin ? "Login" : "Sign Up"}
          </button>

          <div className="google-auth">
            <button type="button" className="google-btn">
              <FcGoogle size={20} />
              <span>Continue with Google</span>
            </button>
          </div>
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
