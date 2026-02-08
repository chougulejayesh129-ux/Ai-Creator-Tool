import React, { useState, useRef, useEffect } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
import "../styles/Support.css";

const categories = [
  {
    title: "Payment not going through",
    answer: "Manage your payments, subscriptions, and invoices if payment fails.",
  },
  {
    title: "Account login or password reset",
    answer: "Resolve login issues, reset your password, or update profile settings.",
  },
  {
    title: "Tips to improve AI results",
    answer: "Follow best practices to enhance the AI-generated content quality.",
  },
  {
    title: "Contact support",
    answer: "If you can’t find your answer, reach out directly to our support team.",
  },
  {
    title: "Tool not generating captions",
    answer: "please Re-Login And check Again",
  },
  {
    title: "Reset Account",
    answer: "If you want to Reset your acoount ",
  },
  {
    title: "Payment not going through",
    answer:
      "Check your card details or try a different payment method. Make sure your card supports online transactions.",
  },
  {
    title: "How can I update my payment method?",
    answer:
      "You can update or add a new payment method from your account’s billing section.",
  },
  {
    title: "Can I get a refund for my subscription?",
    answer:
      "Refunds are available only under specific conditions as per our refund policy.",
  },
  {
    title: "Do you offer student or creator discounts?",
    answer:
      "Yes, we offer occasional discount codes for creators and students. Stay tuned to our official updates.",
  },
  {
    title: "How can I download my payment invoice?",
    answer:
      "Go to your Billing History and click ‘Download Invoice’ next to the relevant payment.",
  },
  {
    title: "I forgot my password",
    answer:
      "Use the ‘Forgot Password’ link on the login page to reset your password safely.",
  },
  {
    title: "How do I change my email or username?",
    answer:
      "You can change your email or username under Account Settings > Profile.",
  },
  {
    title: "Why am I not receiving the verification email?",
    answer:
      "Please check your spam or promotions folder. If it’s not there, try resending the verification email.",
  },
  {
    title: "How do I delete my account?",
    answer:
      "You can permanently delete your account from the Privacy & Security section in settings.",
  },
  {
    title: "My account was suspended — what should I do?",
    answer:
      "Contact our support team to understand the reason and request a review.",
  },
  {
    title: "How do I generate my first script?",
    answer:
      "Go to the Script Generator, enter your topic and style, then click ‘Generate’. Your AI script will appear instantly.",
  },
  {
    title: "Why is my AI output not accurate?",
    answer:
      "Try being more specific with your prompt. The more details you give, the better the results.",
  },
  {
    title: "How can I edit or re-generate results?",
    answer:
      "You can re-run the generation or modify the text manually from the results page.",
  },
  {
    title: "How can I use this tool for Instagram content?",
    answer:
      "Choose ‘Instagram’ in the platform option to get optimized caption and script suggestions.",
  },
  {
    title: "Can I use this tool on mobile devices?",
    answer:
      "Yes, our platform is fully responsive and works seamlessly on smartphones and tablets.",
  },
  {
    title: "Website isn’t loading properly",
    answer:
      "Try refreshing the page, clearing your cache, or using a different browser.",
  },
  {
    title: "AI generation stopped midway",
    answer:
      "This may occur due to a temporary network glitch. Please try again after a few seconds.",
  },
  {
    title: "I’m getting an authentication error",
    answer: "Log out and sign in again to refresh your session token.",
  },
  {
    title: "Output page is blank",
    answer:
      "Make sure your internet connection is stable and re-run the tool.",
  },
  {
    title: "My data disappeared",
    answer:
      "Check your saved drafts section or contact support for recovery assistance.",
  },
  {
    title: "How can I contact customer support?",
    answer:
      "You can reach us through the Contact form or via support@aicreatortool.com.",
  },
  {
    title: "How long does it take to get a response?",
    answer:
      "We usually respond within 24–48 hours during business days.",
  },
  {
    title: "Can I request a new feature?",
    answer:
      "Yes! Use the Feedback form to suggest new features or improvements.",
  },
  {
    title: "Do you offer live chat support?",
    answer:
      "Live chat is available for Pro users during working hours.",
  },
  {
    title: "Where can I report bugs or issues?",
    answer:
      "Please report any bugs from the Help > Report Issue section.",
  },
];

const Support = () => {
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

  const [showModal, setShowModal] = useState(false);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const filteredCategories = categories.filter(
    (cat) =>
      cat.title.toLowerCase().includes(search.toLowerCase()) ||
      cat.answer.toLowerCase().includes(search.toLowerCase())
  );

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "file") {
      setFormData({ ...formData, file: files[0] || null });
    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleDeleteFile = () => {
    setFormData({ ...formData, file: null });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const existingData =
      JSON.parse(localStorage.getItem("supportFormSubmissions")) || [];

    const newEntry = {
      ...formData,
      submittedAt: new Date().toISOString(),
    };

    localStorage.setItem(
      "supportFormSubmissions",
      JSON.stringify([...existingData, newEntry])
    );

    setShowModal(true);

    setFormData({
      name: "",
      email: "",
      category: "",
      message: "",
      file: null,
    });

    setTimeout(() => {
      setShowModal(false);
    }, 2000);
  };

  const issueCategories = [
    "Using AI Tools",
    "Technical Support",
    "Billing & Payments",
    "Account Help",
    "Other",
  ];

  return (
    <div className="support-page">
      <Header />

      {/* Success Modal */}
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
              ✅ Success
            </h3>
            <p style={{ fontSize: "15px", lineHeight: "1.5" }}>
              Form submitted successfully. <br />
              Our team will get in touch with you as soon as possible.
            </p>
          </div>
        </div>
      )}

      {/* Hero Section */}
      <section className="support-hero">
        <h1>How can we help you?</h1>
        <p>Find answers, troubleshoot issues, or contact our support team.</p>
        <input
          type="text"
          className="support-search"
          placeholder="Search for topics like billing, errors, or AI output"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <div className="common-searches">
          <span onClick={() => setSearch("Payment not going through")}>
            Payment not going through
          </span>
          <span onClick={() => setSearch("Tool not generating captions")}>
            Tool not generating captions
          </span>
          <span onClick={() => setSearch("Reset account")}>Reset account</span>
        </div>
      </section>

      {/* Questions Section */}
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

      {/* Contact Form Section */}
      <section className="support-contact-section">
        <h2>Didn't find what you're looking for?</h2>
        <p>Our team is here to help. Fill out the form or start a live chat.</p>

        <form className="support-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Your Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address"
            value={formData.email}
            onChange={handleChange}
            required
          />

          {/* ===== Modern Custom Dropdown ===== */}
          <div className="custom-dropdown" ref={dropdownRef}>
            <div
              className="dropdown-selected"
              onClick={() => setDropdownOpen(!dropdownOpen)}
            >
              {formData.category || "Select Issue Category"}
              <span className="arrow">▼</span>
            </div>
            {dropdownOpen && (
              <ul className="dropdown-options">
                {issueCategories.map((cat, i) => (
                  <li
                    key={i}
                    onClick={() => {
                      setFormData({ ...formData, category: cat });
                      setDropdownOpen(false);
                    }}
                  >
                    {cat}
                  </li>
                ))}
              </ul>
            )}
          </div>

          <textarea
            name="message"
            placeholder="Describe your issue..."
            rows="5"
            value={formData.message}
            onChange={handleChange}
            required
          ></textarea>

          {/* Custom File Upload */}
          <div className="custom-file-input">
            <label
              htmlFor={!formData.file ? "file-upload" : undefined}
              className={formData.file ? "file-selected" : ""}
            >
              {formData.file ? formData.file.name : "Choose File"}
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

          <button type="submit" className="btn-primary">
            Submit
          </button>

          <p className="response-note">We'll reply within 24 hours.</p>
        </form>
      </section>

      <Footer />
    </div>
  );
};

export default Support;
