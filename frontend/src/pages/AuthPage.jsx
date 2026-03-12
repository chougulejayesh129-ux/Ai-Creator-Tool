import React, { useState, useCallback } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcApproval } from "react-icons/fc";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate, Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/AuthPage.css";

const AuthPage = () => {
  const { login, signup, loading, user } = useAuth();
  const navigate = useNavigate();
  // const errorTimerRef = useRef(null);

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
  const [emailVerified, setEmailVerified] = useState(false);

  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [successMessage, setSuccessMessage] = useState("");
  const [acceptedTerms, setAcceptedTerms] = useState(false);

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    confirmPassword: "",
    name: "",
  });

  const [errors, setErrors] = useState({});
  // const [submitted, setSubmitted] = useState(false); // informational only now

  const initialPasswordRules = {
    length: false,
    uppercase: false,
    number: false,
    symbol: false,
  };

  const [passwordRules, setPasswordRules] = useState(initialPasswordRules);

  const validate = useCallback(() => {
    let newErrors = {};

    // Required checks
    if (!isLogin && !formData.name.trim())
      newErrors.name = "Username is required";
    if (!formData.email.trim())
      newErrors.email = "Email is required";
    if (!formData.password && isLogin)
      newErrors.password = "Password is required";
    if (!isLogin && !formData.confirmPassword)
      newErrors.confirmPassword = "Confirm your password";

    // Email format
    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    // Max password length
    if (formData.password && formData.password.length > 15) {
      newErrors.password = "Password cannot exceed 15 characters";
    }

    if (!isLogin) {
      // Signup rules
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

      // Terms & conditions must be accepted for signup
      if (!acceptedTerms) {
        newErrors.terms = "Please accept our terms & conditions.";
      }
    } else {
      // Login min length
      if (formData.password && formData.password.length < 6)
        newErrors.password = "Minimum 6 characters required";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isLogin, passwordRules, acceptedTerms]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "password") {
      // Agar length 15 se zyada → error dikhao
      if (value.length > 15) {
        setErrors({ password: "Password cannot exceed 15 characters" });
        return;
      }
      // Jaise hi length 15 ya usse kam ho → error hata do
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
      const updated = { ...prev };
      // Input type karte hi field ka error clear
      delete updated[name];
      // General login error bhi clear
      delete updated.general;
      return updated;
    });
  };

  // ===== FORGOT PASSWORD START =====

  const handleForgotPassword = () => {
    setIsForgot(true);
    setEmailVerified(false);

    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
    });
    setPasswordRules(initialPasswordRules);
    setAcceptedTerms(false);
    setErrors({});
  };

  const handleVerifyEmail = () => {
    const users = JSON.parse(localStorage.getItem("users")) || [];

    const exist = users.find((u) => u.email === formData.email);

    if (!exist) {
      setErrors({ email: "Enter your registered email" });
      return;
    }

    setEmailVerified(true);
    setErrors({});
  };

  const handleSetNewPassword = () => {
    // ==== SAME RULES AS SIGNUP ====

    if (formData.password.length < 8) {
      setErrors({ password: "Minimum 8 characters required" });
      return;
    }

    if (!/[A-Z]/.test(formData.password)) {
      setErrors({ password: "One uppercase required" });
      return;
    }

    if (!/\d/.test(formData.password)) {
      setErrors({ password: "One number required" });
      return;
    }

    if (!/[\W_]/.test(formData.password)) {
      setErrors({ password: "One special symbol required" });
      return;
    }

    if (formData.password !== formData.confirmPassword) {
      setErrors({ confirmPassword: "Passwords do not match" });
      return;
    }

    // ==== UPDATE LOCAL STORAGE ====

    let users = JSON.parse(localStorage.getItem("users")) || [];

    users = users.map((u) =>
      u.email === formData.email
        ? { ...u, password: formData.password }
        : u
    );

    localStorage.setItem("users", JSON.stringify(users));

    setSuccessMessage("Password updated successfully");

    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
    });
    setPasswordRules(initialPasswordRules);

    setTimeout(() => {
      setIsForgot(false);
      setIsLogin(true);
      navigate("/auth");
      setSuccessMessage("");
    }, 1000);
  };

  // ===== FORGOT PASSWORD END =====

  const handleSubmit = async (e) => {
    e.preventDefault();
    // setSubmitted(true);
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
        setPasswordRules(initialPasswordRules);
        setAcceptedTerms(false);

        // setSubmitted(false);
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
        <h1>
          {isForgot ? (
            emailVerified ? (
              <>
                Email Verified{" "}
                <FcApproval
                  style={{
                    verticalAlign: "middle",
                    marginLeft: "2px",
                    marginBottom: "6px"
                  }}
                  size={30}
                />
              </>
            ) : (
              "Reset Password ?"
            )
          ) : isLogin ? (
            "Login"
          ) : (
            "Sign Up"
          )}
        </h1>

        {successMessage && <div className="success-msg">{successMessage}</div>}
        {errors.general && <div className="error-text">{errors.general}</div>}

        <form onSubmit={handleSubmit}>
          {/* FORGOT PASSWORD FLOW */}
          {isForgot ? (
            <>
              {!emailVerified && (
                <div className="form-group">
                  <input
                    name="email"
                    placeholder="Enter your registered email"
                    value={formData.email}
                    onChange={handleChange}
                  />
                  {errors.email && (
                    <span className="error-text">{errors.email}</span>
                  )}
                  <button
                    type="button"
                    className="verify-btn"
                    onClick={handleVerifyEmail}
                  >
                    Verify Email
                  </button>
                </div>
              )}

              {emailVerified && (
                <>
                  {/* NEW PASSWORD */}
                  <div className="form-group">
                    <div className="password-input-wrapper">
                      <input
                        type={showPassword ? "text" : "password"}
                        name="password"
                        placeholder="New Password"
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

                  {/* PASSWORD RULES */}
                  <div className="password-tips vertical">
                    <p className={passwordRules.length ? "valid" : ""}>
                      ✓ 8 characters
                    </p>
                    <p className={passwordRules.uppercase ? "valid" : ""}>
                      ✓ One uppercase
                    </p>
                    <p className={passwordRules.number ? "valid" : ""}>
                      ✓ One number
                    </p>
                    <p className={passwordRules.symbol ? "valid" : ""}>
                      ✓ One special symbol
                    </p>
                  </div>

                  {/* CONFIRM PASSWORD */}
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
                      <span className="error-text">
                        {errors.confirmPassword}
                      </span>
                    )}
                  </div>

                  <button
                    type="button"
                    className="setpass-btn"
                    onClick={handleSetNewPassword}
                  >
                    Update Password
                  </button>
                </>
              )}
            </>
          ) : (
            <>
              {/* LOGIN / SIGNUP FLOW */}
              {!isLogin && (
                <div className="form-group">
                  <input
                    name="name"
                    placeholder="Full Name"
                    value={formData.name}
                    onChange={handleChange}
                  />
                  {errors.name && (
                    <span className="error-text">{errors.name}</span>
                  )}
                </div>
              )}

              <div className="form-group">
                <input
                  name="email"
                  placeholder="Email Address"
                  value={formData.email}
                  onChange={handleChange}
                />
                {errors.email && (
                  <span className="error-text">{errors.email}</span>
                )}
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
                  <p className={passwordRules.length ? "valid" : ""}>
                    ✓ 8 characters
                  </p>
                  <p className={passwordRules.uppercase ? "valid" : ""}>
                    ✓ One uppercase
                  </p>
                  <p className={passwordRules.number ? "valid" : ""}>
                    ✓ One number
                  </p>
                  <p className={passwordRules.symbol ? "valid" : ""}>
                    ✓ One special symbol
                  </p>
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
                    <span className="error-text">
                      {errors.confirmPassword}
                    </span>
                  )}
                </div>
              )}

              {/* Terms & Conditions – only on Sign Up */}
              {!isLogin && (
                <div>
                  <div className="terms-box">
                    <input
                      type="checkbox"
                      id="terms"
                      checked={acceptedTerms}
                      onChange={(e) => {
                        setAcceptedTerms(e.target.checked);
                        setErrors((prev) => {
                          const updated = { ...prev };
                          delete updated.terms;
                          delete updated.general;
                          return updated;
                        });
                      }}
                    />
                    <label htmlFor="terms">
                      I agree to the{" "}
                      <a href="/terms" target="_blank" rel="noreferrer">
                        Terms & Conditions
                      </a>
                    </label>
                  </div>
                  {errors.terms && (
                    <span className="error-text">{errors.terms}</span>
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
            </>
          )}
        </form>

        {!isForgot && (
          <div className="toggle-login">
            <button
              onClick={() => {
                const nextIsLogin = !isLogin;
                setIsLogin(nextIsLogin);
                setErrors({});
                setFormData({
                  email: "",
                  password: "",
                  confirmPassword: "",
                  name: "",
                });
                setPasswordRules(initialPasswordRules);
                setAcceptedTerms(false);
              }}
            >
              {isLogin
                ? "Don't have an account? Sign Up"
                : "Already registered? Login"}
            </button>
          </div>
        )}

        {isForgot ? (
          <div className="back-login">
            <button
              type="button"
              onClick={() => {
                setIsForgot(false);
                setEmailVerified(false);
                setErrors({});
                setFormData({
                  email: "",
                  password: "",
                  confirmPassword: "",
                  name: "",
                });
                setPasswordRules(initialPasswordRules);
                setAcceptedTerms(false);
              }}
            >
              Back to Login
            </button>
          </div>
        ) : (
          <div className="back-home">
            <Link to="/"> Back to Home</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;