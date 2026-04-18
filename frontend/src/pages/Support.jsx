import React, { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Support.css";

const Support = () => {
  const [supportPageData, setSupportPageData] = useState(null);

  const [search, setSearch] = useState("");
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    category: "",
    message: "",
    file: null,
  });

  const [errors, setErrors] = useState({
    name: "",
    email: "",
    category: "",
    message: "",
  });

  const [showModal, setShowModal] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [submitLoading, setSubmitLoading] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/support-page")
      .then((res) => res.json())
      .then((data) => setSupportPageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const validateName = (value) => {
    let err = "";
    if (/\d/.test(value)) err = "Name cannot contain numbers";
    else if (value.length > 35) err = "Name must be 35 characters or less";
    else if (value.trim() === "") err = "Name is required";
    return err;
  };

  const validateEmail = (value) => {
    const strictEmailRegex =
      /^[a-zA-Z0-9._%+-]{1,50}@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
    if (!strictEmailRegex.test(value)) return "Invalid email format";
    return "";
  };

  const validateCategory = (value) => {
    if (!value) return "Please select a category";
    return "";
  };

  const validateMessage = (value) => {
    if (!value || value.trim() === "") return "Please describe your issue";
    return "";
  };

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (name === "email") {
      setFormData({ ...formData, email: value });
      const emailErr = validateEmail(value);
      setEmailError(emailErr);
      setErrors((prev) => ({ ...prev, email: emailErr }));
    } else if (name === "file") {
      setFormData({ ...formData, file: files[0] || null });
    } else if (name === "name") {
      setFormData({ ...formData, name: value });
      const nameErr = validateName(value);
      setErrors((prev) => ({ ...prev, name: nameErr }));
    } else if (name === "message") {
      setFormData({ ...formData, message: value });
      const msgErr = validateMessage(value);
      setErrors((prev) => ({ ...prev, message: msgErr }));
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleDeleteFile = () => {
    setFormData({ ...formData, file: null });
    const fileInput = document.getElementById("file-upload");
    if (fileInput) fileInput.value = "";
  };

  const handleNameBlur = () => {
    const err = validateName(formData.name);
    setErrors((prev) => ({ ...prev, name: err }));
  };

  const handleEmailBlur = () => {
    const err = validateEmail(formData.email);
    setEmailError(err);
    setErrors((prev) => ({ ...prev, email: err }));
  };

  const handleCategoryBlur = () => {
    const err = validateCategory(formData.category);
    setErrors((prev) => ({ ...prev, category: err }));
  };

  const handleMessageBlur = () => {
    const err = validateMessage(formData.message);
    setErrors((prev) => ({ ...prev, message: err }));
  };

  const convertFileToBase64 = (file) => {
    return new Promise((resolve, reject) => {
      if (!file) return resolve(null);

      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(file);
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateName(formData.name);
    const emailErr = validateEmail(formData.email);
    const catErr = validateCategory(formData.category);
    const msgErr = validateMessage(formData.message);

    setErrors({
      name: nameErr,
      email: emailErr,
      category: catErr,
      message: msgErr,
    });

    if (nameErr || emailErr || catErr || msgErr) return;

    try {
      setSubmitLoading(true);

      const fileDataURL = await convertFileToBase64(formData.file);

      const response = await fetch("http://localhost:5000/api/support-requests", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          category: formData.category,
          message: formData.message,
          fileName: formData.file ? formData.file.name : null,
          fileDataURL: fileDataURL,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        console.log(data);
        return;
      }

      setShowModal(true);

      setFormData({
        name: "",
        email: "",
        category: "",
        message: "",
        file: null,
      });

      setErrors({ name: "", email: "", category: "", message: "" });
      setEmailError("");

      const fileInput = document.getElementById("file-upload");
      if (fileInput) fileInput.value = "";

      setTimeout(() => setShowModal(false), 2000);
    } catch (error) {
      console.log("Submit error:", error);
    } finally {
      setSubmitLoading(false);
    }
  };

  if (!supportPageData) {
    return <div>Loading...</div>;
  }

  const filteredCategories = supportPageData.faqs.filter(
    (cat) =>
      cat.title.toLowerCase().includes(search.toLowerCase()) ||
      cat.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="support-page">
      <Header />

      {showModal && (
        <div
          style={{
            position: "fixed",
            top: 0,
            left: 0,
            width: "100%",
            height: "100%",
            backgroundColor: "rgba(0,0,0,0.5)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            zIndex: 9999,
          }}
        >
          <div
            style={{
              backgroundColor: "#fff",
              padding: "30px",
              borderRadius: "10px",
              textAlign: "center",
              width: "90%",
              maxWidth: "400px",
              boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
            }}
          >
            <h3 style={{ marginBottom: "10px", color: "#16a34a" }}>
              {supportPageData.successTitle}
            </h3>
            <p style={{ fontSize: "15px", lineHeight: "1.5" }}>
              {supportPageData.successMessage}
            </p>
          </div>
        </div>
      )}

      <section className="support-hero">
        <h1>{supportPageData.heroTitle}</h1>
        <p>{supportPageData.heroDescription}</p>

        <input
          type="text"
          className="support-search"
          placeholder={supportPageData.searchPlaceholder}
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="common-searches">
          {supportPageData.commonSearches.map((item, index) => (
            <span key={index} onClick={() => setSearch(item)}>
              {item}
            </span>
          ))}
        </div>
      </section>

      <section className="support-questions-section">
        <ul className="support-question-list">
          {filteredCategories.map((cat, index) => (
            <li key={index} className="support-question-item">
              <h3>{cat.title}</h3>
              <p>{cat.answer}</p>
            </li>
          ))}
        </ul>
      </section>

      <section className="support-contact-section">
        <h2>{supportPageData.contactHeading}</h2>
        <p>{supportPageData.contactDescription}</p>

        <form className="support-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder={supportPageData.namePlaceholder}
            value={formData.name}
            onChange={handleChange}
            onBlur={handleNameBlur}
          />
          {errors.name && (
            <p style={{ color: "red", marginTop: "-4px", fontSize: "14px" }}>
              {errors.name}
            </p>
          )}

          <input
            type="email"
            name="email"
            placeholder={supportPageData.emailPlaceholder}
            value={formData.email}
            onChange={handleChange}
            onBlur={handleEmailBlur}
            style={{
              borderColor: emailError ? "red" : "#ccc",
            }}
          />
          {emailError && (
            <p style={{ color: "red", marginTop: "-8px", fontSize: "14px" }}>
              {emailError}
            </p>
          )}
          {errors.email && !emailError && (
            <p style={{ color: "red", marginTop: "-8px", fontSize: "14px" }}>
              {errors.email}
            </p>
          )}

          <div className="custom-dropdown" ref={dropdownRef}>
            <div
              className="dropdown-selected"
              onClick={() => setDropdownOpen(!dropdownOpen)}
              onBlur={handleCategoryBlur}
            >
              {formData.category || supportPageData.categoryPlaceholder}
              <span className="arrow">▼</span>
            </div>

            {dropdownOpen && (
              <ul className="dropdown-options">
                {supportPageData.issueCategories.map((cat, i) => (
                  <li
                    key={i}
                    onClick={() => {
                      setFormData({ ...formData, category: cat });
                      setDropdownOpen(false);
                      setErrors((prev) => ({ ...prev, category: "" }));
                    }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            )}
          </div>
          {errors.category && (
            <p style={{ color: "red", marginTop: "-8px", fontSize: "14px" }}>
              {errors.category}
            </p>
          )}

          <textarea
            name="message"
            placeholder={supportPageData.messagePlaceholder}
            rows="5"
            value={formData.message}
            onChange={handleChange}
            onBlur={handleMessageBlur}
          ></textarea>
          {errors.message && (
            <p style={{ color: "red", marginTop: "-8px", fontSize: "14px" }}>
              {errors.message}
            </p>
          )}

          <div className="custom-file-input">
            <h4 className="FileName">{supportPageData.fileUploadLabel}</h4>

            <label
              htmlFor={!formData.file ? "file-upload" : undefined}
              className={formData.file ? "file-selected" : ""}
            >
              {formData.file ? formData.file.name : supportPageData.chooseFileText}
            </label>

            <input
              type="file"
              id="file-upload"
              name="file"
              accept="image/*"
              onChange={handleChange}
            />

            {formData.file && (
              <button
                type="button"
                className="delete-file-btn"
                onClick={handleDeleteFile}
              >
                ✖
              </button>
            )}
          </div>

          <button type="submit" className="btn-primary" disabled={submitLoading}>
            {submitLoading
              ? supportPageData.submittingButtonText
              : supportPageData.submitButtonText}
          </button>

          <p className="response-note">{supportPageData.responseNote}</p>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Support;