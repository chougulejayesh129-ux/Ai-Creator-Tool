import React, { useState } from "react";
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
    answer: "If you want to Reset your acoount "
  },
  {
  title: "Payment not going through",
  answer: "Check your card details or try a different payment method. Make sure your card supports online transactions."
},
{
  title: "How can I update my payment method?",
  answer: "You can update or add a new payment method from your account’s billing section."
},
{
  title: "Can I get a refund for my subscription?",
  answer: "Refunds are available only under specific conditions as per our refund policy."
},
{
  title: "Do you offer student or creator discounts?",
  answer: "Yes, we offer occasional discount codes for creators and students. Stay tuned to our official updates."
},
{
  title: "How can I download my payment invoice?",
  answer: "Go to your Billing History and click ‘Download Invoice’ next to the relevant payment."
},
{
  title: "I forgot my password",
  answer: "Use the ‘Forgot Password’ link on the login page to reset your password safely."
},
{
  title: "How do I change my email or username?",
  answer: "You can change your email or username under Account Settings > Profile."
},
{
  title: "Why am I not receiving the verification email?",
  answer: "Please check your spam or promotions folder. If it’s not there, try resending the verification email."
},
{
  title: "How do I delete my account?",
  answer: "You can permanently delete your account from the Privacy & Security section in settings."
},
{
  title: "My account was suspended — what should I do?",
  answer: "Contact our support team to understand the reason and request a review."
},
{
  title: "How do I generate my first script?",
  answer: "Go to the Script Generator, enter your topic and style, then click ‘Generate’. Your AI script will appear instantly."
},
{
  title: "Why is my AI output not accurate?",
  answer: "Try being more specific with your prompt. The more details you give, the better the results."
},
{
  title: "How can I edit or re-generate results?",
  answer: "You can re-run the generation or modify the text manually from the results page."
},
{
  title: "How can I use this tool for Instagram content?",
  answer: "Choose ‘Instagram’ in the platform option to get optimized caption and script suggestions."
},
{
  title: "Can I use this tool on mobile devices?",
  answer: "Yes, our platform is fully responsive and works seamlessly on smartphones and tablets."
},
{
  title: "Website isn’t loading properly",
  answer: "Try refreshing the page, clearing your cache, or using a different browser."
},
{
  title: "AI generation stopped midway",
  answer: "This may occur due to a temporary network glitch. Please try again after a few seconds."
},
{
  title: "I’m getting an authentication error",
  answer: "Log out and sign in again to refresh your session token."
},
{
  title: "Output page is blank",
  answer: "Make sure your internet connection is stable and re-run the tool."
},
{
  title: "My data disappeared",
  answer: "Check your saved drafts section or contact support for recovery assistance."
},
{
  title: "How can I contact customer support?",
  answer: "You can reach us through the Contact form or via support@aicreatortool.com."
},
{
  title: "How long does it take to get a response?",
  answer: "We usually respond within 24–48 hours during business days."
},
{
  title: "Can I request a new feature?",
  answer: "Yes! Use the Feedback form to suggest new features or improvements."
},
{
  title: "Do you offer live chat support?",
  answer: "Live chat is available for Pro users during working hours."
},
{
  title: "Where can I report bugs or issues?",
  answer: "Please report any bugs from the Help > Report Issue section."
},



];

const Support = () => {
  const [search, setSearch] = useState("");

  const filteredCategories = categories.filter(
    (cat) =>
      cat.title.toLowerCase().includes(search.toLowerCase()) ||
      cat.answer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="support-page">
      <Header />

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
          <span onClick={() => setSearch("Payment not going through")}>Payment not going through</span>
          <span onClick={() => setSearch("Tool not generating captions")}>Tool not generating captions</span>
          <span onClick={() => setSearch("Reset account")}>Reset account</span>
        </div>
      </section>

      {/* Questions List Section */}
      <section className="support-questions-section">
        <ul className="support-question-list">
          {filteredCategories.map((cat, index) => (
            <li key={index} className="support-question-item">
              <h3>{cat.title}</h3>
              <p>{cat.answer}</p>
            </li>
          ))}
          {filteredCategories.length === 0 && (
            <p style={{ textAlign: "center", marginTop: "1rem" }}>
              No results found for "{search}"
            </p>
          )}
        </ul>
      </section>

      {/* Contact / Inquiry Section */}
      <section className="support-contact-section">
        <h2>Didn't find what you're looking for?</h2>
        <p>Our team is here to help. Fill out the form or start a live chat.</p>
        <form className="support-form">
          <input type="text" placeholder="Your Name" required />
          <input type="email" placeholder="Email Address" required />
          <select required>
            <option value="">Issue Category</option>
            <option>Using AI Tools</option>
            <option>Technical Support</option>
            <option>Billing & Payments</option>
            <option>Account Help</option>
            <option>Other</option>
          </select>
          <textarea placeholder="Describe your issue..." rows="5" required></textarea>
          <input type="file" accept="image/*" />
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
