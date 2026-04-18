import React, { useState, useCallback, useEffect } from "react";
import { FaEye, FaEyeSlash } from "react-icons/fa";
import { FcGoogle } from "react-icons/fc";
import { Link, useNavigate, Navigate, useSearchParams } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import "../styles/AuthPage.css";

const AuthPage = () => {
  const {
    login,
    signup,
    loading,
    user,
    forgotPassword,
    resetPasswordWithToken,
  } = useAuth();

  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const resetToken = searchParams.get("token");

  const [authPageData, setAuthPageData] = useState(null);

  const [isLogin, setIsLogin] = useState(true);
  const [showPassword, setShowPassword] = useState(false);
  const [isForgot, setIsForgot] = useState(false);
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

  const initialPasswordRules = {
    length: false,
    uppercase: false,
    number: false,
    symbol: false,
  };

  const [passwordRules, setPasswordRules] = useState(initialPasswordRules);

  useEffect(() => {
    fetch("http://localhost:5000/api/auth-page")
      .then((res) => res.json())
      .then((data) => setAuthPageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const validate = useCallback(() => {
    let newErrors = {};

    if (!isLogin && !formData.name.trim()) {
      newErrors.name = "Username is required";
    }

    if (!formData.email.trim() && !resetToken) {
      newErrors.email = "Email is required";
    }

    if (!formData.password && isLogin) {
      newErrors.password = "Password is required";
    }

    if (!isLogin && !formData.confirmPassword) {
      newErrors.confirmPassword = "Confirm your password";
    }

    if (
      formData.email &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Invalid email format";
    }

    if (formData.password && formData.password.length > 15) {
      newErrors.password = "Password cannot exceed 15 characters";
    }

    if (!isLogin && !resetToken) {
      if (!passwordRules.length)
        newErrors.password = "Password must be at least 8 characters";
      else if (!passwordRules.uppercase)
        newErrors.password = "Password must have an uppercase letter";
      else if (!passwordRules.number)
        newErrors.password = "Password must include a number";
      else if (!passwordRules.symbol)
        newErrors.password = "Password must include a special symbol";

      if (formData.password !== formData.confirmPassword) {
        newErrors.confirmPassword = "Passwords do not match";
      }

      if (formData.name && !/^[A-Za-z ]+$/.test(formData.name)) {
        newErrors.name = "Only alphabets allowed";
      }

      if (!acceptedTerms) {
        newErrors.terms = "Please accept our terms & conditions.";
      }
    } else if (isLogin) {
      if (formData.password && formData.password.length < 6) {
        newErrors.password = "Minimum 6 characters required";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  }, [formData, isLogin, passwordRules, acceptedTerms, resetToken]);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "password") {
      if (value.length > 15) {
        setErrors({ password: "Password cannot exceed 15 characters" });
        return;
      }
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
      delete updated[name];
      delete updated.general;
      return updated;
    });
  };

  const handleForgotPassword = () => {
    setIsForgot(true);
    setFormData({
      email: "",
      password: "",
      confirmPassword: "",
      name: "",
    });
    setPasswordRules(initialPasswordRules);
    setAcceptedTerms(false);
    setErrors({});
    setSuccessMessage("");
  };

  const handleForgotPasswordSend = async () => {
    try {
      const message = await forgotPassword(formData.email);
      setSuccessMessage(message);
      setErrors({});
      setFormData((prev) => ({
        ...prev,
        email: "",
      }));
      // setTimeout(() => {
      //       setSuccessMessage("");
      //       setIsForgot(false);
      //     }, 2000);
    } catch (err) {
      setErrors({ email: err.message });
    }
  };

  const handleResetPasswordSubmit = async () => {
    try {
      const message = await resetPasswordWithToken(
        resetToken,
        formData.password,
        formData.confirmPassword
      );

      setSuccessMessage(message);
      setErrors({});

      setTimeout(() => {
        navigate("/auth");
        window.location.reload();
      }, 1500);
    } catch (err) {
      if (err.message.toLowerCase().includes("match")) {
        setErrors({ confirmPassword: err.message });
      } else {
        setErrors({ password: err.message });
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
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

        setSuccessMessage(authPageData.signupSuccessMessage);

        setFormData({
          email: "",
          password: "",
          confirmPassword: "",
          name: "",
        });
        setPasswordRules(initialPasswordRules);
        setAcceptedTerms(false);
        setIsLogin(true);

        setTimeout(() => {
          setSuccessMessage("");
        }, 2000);
      }
    } catch (err) {
      setErrors({ general: err.message || "Authentication failed" });
    }
  };

  if (!authPageData) return <div>Loading...</div>;
  if (user && !resetToken) return <Navigate to="/dashboard" replace />;

  return (
    <div className="auth-page">
      <div className="auth-container">
        <h1>
          {resetToken
            ? authPageData.forgotPasswordTitle
            : isForgot
              ? authPageData.forgotPasswordTitle
              : isLogin
                ? authPageData.loginTitle
                : authPageData.signupTitle}
        </h1>

        {successMessage && <div className="success-msg">{successMessage}</div>}
        {errors.general && <div className="error-text">{errors.general}</div>}

        <form onSubmit={handleSubmit}>
          {resetToken ? (
            <>
              <div className="form-group">
                <div className="password-input-wrapper">
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password"
                    placeholder={authPageData.newPasswordPlaceholder}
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

              <div className="password-tips vertical">
                <p className={passwordRules.length ? "valid" : ""}>
                  {authPageData.passwordTips[0]?.text}
                </p>
                <p className={passwordRules.uppercase ? "valid" : ""}>
                  {authPageData.passwordTips[1]?.text}
                </p>
                <p className={passwordRules.number ? "valid" : ""}>
                  {authPageData.passwordTips[2]?.text}
                </p>
                <p className={passwordRules.symbol ? "valid" : ""}>
                  {authPageData.passwordTips[3]?.text}
                </p>
              </div>

              <div className="form-group">
                <div className="password-input-wrapper">
                  <input
                    type={showConfirmPassword ? "text" : "password"}
                    name="confirmPassword"
                    placeholder={authPageData.confirmPasswordPlaceholder}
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
                onClick={handleResetPasswordSubmit}
              >
                {authPageData.updatePasswordButtonText}
              </button>
            </>
          ) : isForgot ? (
            <div className="form-group">
              <input
                name="email"
                placeholder={authPageData.registeredEmailPlaceholder}
                value={formData.email}
                onChange={handleChange}
              />
              {errors.email && (
                <span className="error-text">{errors.email}</span>
              )}
              <button
                type="button"
                className="verify-btn"
                onClick={handleForgotPasswordSend}
              >
                {authPageData.verifyEmailButtonText}
              </button>
            </div>
          ) : (
            <>
              {!isLogin && (
                <div className="form-group">
                  <input
                    name="name"
                    placeholder={authPageData.namePlaceholder}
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
                  placeholder={authPageData.emailPlaceholder}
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
                    placeholder={authPageData.passwordPlaceholder}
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
                    {authPageData.forgotPasswordText}
                  </button>
                </div>
              )}

              {!isLogin && (
                <div className="password-tips vertical">
                  <p className={passwordRules.length ? "valid" : ""}>
                    {authPageData.passwordTips[0]?.text}
                  </p>
                  <p className={passwordRules.uppercase ? "valid" : ""}>
                    {authPageData.passwordTips[1]?.text}
                  </p>
                  <p className={passwordRules.number ? "valid" : ""}>
                    {authPageData.passwordTips[2]?.text}
                  </p>
                  <p className={passwordRules.symbol ? "valid" : ""}>
                    {authPageData.passwordTips[3]?.text}
                  </p>
                </div>
              )}

              {!isLogin && (
                <div className="form-group">
                  <div className="password-input-wrapper">
                    <input
                      type={showConfirmPassword ? "text" : "password"}
                      name="confirmPassword"
                      placeholder={authPageData.confirmPasswordPlaceholder}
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
                      {authPageData.termsTextPrefix}{" "}
                      <a href="/terms" target="_blank" rel="noreferrer">
                        {authPageData.termsLinkText}
                      </a>
                    </label>
                  </div>
                  {errors.terms && (
                    <span className="error-text">{errors.terms}</span>
                  )}
                </div>
              )}

              <button type="submit" disabled={loading}>
                {isLogin
                  ? authPageData.loginButtonText
                  : authPageData.signupButtonText}
              </button>

              <div className="google-auth">
                <button type="button" className="google-btn">
                  <FcGoogle size={20} />
                  <span>{authPageData.googleButtonText}</span>
                </button>
              </div>
            </>
          )}
        </form>

        {!isForgot && !resetToken && (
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
                ? authPageData.signupToggleText
                : authPageData.loginToggleText}
            </button>
          </div>
        )}

        {(isForgot || resetToken) ? (
          <div className="back-login">
            <button
              type="button"
              onClick={() => {
                navigate("/auth");
                window.location.reload();
              }}
            >
              {authPageData.backToLoginText}
            </button>
          </div>
        ) : (
          <div className="back-home">
            <Link to="/">{authPageData.backToHomeText}</Link>
          </div>
        )}
      </div>
    </div>
  );
};

export default AuthPage;