import React from "react";
import "../styles/TermsAndConditions.css"

const COMPANY_NAME = "CreatorTools AI"; // change to your company name
const WEBSITE_URL = "https://aicreatortool.netlify.app"; // change to your domain
const CONTACT_EMAIL = "chougulejayesh129@gmail.com"; // change to your support email

const TermsAndConditions = () => {
  return (
    <main className="terms-page">
      <div className="terms-card">
        {/* Header */}
        <header className="terms-header">
          <h1>Terms Conditions</h1>
          <p className="terms-subtitle">
            Please read these Terms &amp; Conditions carefully before using {COMPANY_NAME}.
          </p>
          <div className="terms-meta">
            <span>Last updated: 24 February 2025</span>
          </div>
        </header>

        {/* Intro */}
        <section className="terms-section">
          <h2>1. Acceptance of Terms</h2>
          <p>
            By accessing or using {COMPANY_NAME}, our website ({WEBSITE_URL}), dashboard,
            AI tools (including but not limited to script generator, caption generator,
            thumbnail editor, and hashtag tools), or any related services (collectively,
            the &quot;Service&quot;), you agree to be bound by these Terms &amp; Conditions
            (the &quot;Terms&quot;).
          </p>
          <p>
            If you do not agree with these Terms, you must not access or use the Service.
            If you are using the Service on behalf of a company or organization, you
            represent and warrant that you have authority to bind that entity to these Terms.
          </p>
        </section>

        {/* Eligibility */}
        <section className="terms-section">
          <h2>2. Eligibility</h2>
          <p>
            You may use the Service only if you:
          </p>
          <ul>
            <li>are at least 13 years old (or the minimum legal age in your jurisdiction);</li>
            <li>have the legal capacity to enter into a binding contract; and</li>
            <li>are not barred from using the Service under applicable law.</li>
          </ul>
        </section>

        {/* Accounts */}
        <section className="terms-section">
          <h2>3. Accounts &amp; Security</h2>
          <p>
            To access certain features, including the dashboard and AI creator tools,
            you may need to create an account. You agree to:
          </p>
          <ul>
            <li>Provide accurate, current, and complete information during registration.</li>
            <li>Keep your login credentials confidential and secure.</li>
            <li>Promptly update your information if it changes.</li>
          </ul>
          <p>
            You are responsible for all activities that occur under your account.
            Notify us immediately at {CONTACT_EMAIL} if you suspect any unauthorized use
            of your account or security breach.
          </p>
        </section>

        {/* Credits & Pricing */}
        <section className="terms-section">
          <h2>4. Credits, Plans &amp; Payments</h2>
          <p>
            {COMPANY_NAME} may use a credit‑based system and/or subscription plans for
            accessing AI tools and features.
          </p>
          <ul>
            <li>
              <strong>Credits.</strong> Certain actions (e.g., generating scripts, captions,
              thumbnails, or hashtags) may consume credits. The number of credits required
              for each feature will be displayed in the Service and may change over time.
            </li>
            <li>
              <strong>Plans.</strong> We may offer free, trial, and paid plans with different
              limits and features. Details will be available on the pricing page within the app
              or website.
            </li>
            <li>
              <strong>Billing.</strong> If you purchase a paid plan, you authorize us (or our
              payment processor) to charge the applicable fees to your selected payment method.
              Fees are typically non‑refundable except where required by law.
            </li>
            <li>
              <strong>Changes.</strong> We may change our pricing, credit system, or plans at
              any time. Changes will apply going forward and will be communicated where
              required by law.
            </li>
          </ul>
        </section>

        {/* Use of Service */}
        <section className="terms-section">
          <h2>5. Acceptable Use</h2>
          <p>
            You agree to use the Service only for lawful purposes, in accordance with these Terms
            and all applicable laws. You must not:
          </p>
          <ul>
            <li>Use the Service to create, upload, or share illegal, harmful, or abusive content.</li>
            <li>Infringe or violate any intellectual property, privacy, or other rights of others.</li>
            <li>Use the Service to generate content that promotes hate, violence, self‑harm, or harassment.</li>
            <li>Attempt to reverse engineer, decompile, or otherwise extract source code from the Service.</li>
            <li>Interfere with or disrupt the integrity or performance of the Service or its infrastructure.</li>
            <li>Use bots, scrapers, or automated tools to access the Service except through documented APIs, if any.</li>
          </ul>
          <p>
            We reserve the right (but have no obligation) to review, suspend, or remove content
            or accounts that we believe violate these Terms.
          </p>
        </section>

        {/* AI Output & Responsibility */}
        <section className="terms-section">
          <h2>6. AI‑Generated Content</h2>
          <p>
            {COMPANY_NAME} uses artificial intelligence models to generate suggestions such as
            scripts, captions, hashtags, thumbnails, and other creative outputs (&quot;AI Output&quot;).
            You understand and agree that:
          </p>
          <ul>
            <li>
              AI Output may occasionally be inaccurate, incomplete, or inappropriate, and should
              be reviewed and edited by you before publishing or relying on it.
            </li>
            <li>
              You are solely responsible for how you use AI Output, including compliance with
              platform rules (e.g., YouTube, Instagram, TikTok) and applicable laws.
            </li>
            <li>
              We do not guarantee any specific results, such as views, engagements, or revenue,
              from AI Output generated by the Service.
            </li>
          </ul>
        </section>

        {/* User Content */}
        <section className="terms-section">
          <h2>7. Your Content</h2>
          <p>
            You may upload, paste, or otherwise provide content to the Service (e.g., ideas,
            prompts, existing media, brand assets) (&quot;User Content&quot;). You retain
            ownership of your User Content. However, by using the Service you grant {COMPANY_NAME}:
          </p>
          <ul>
            <li>
              A worldwide, non‑exclusive, royalty‑free license to host, process, and display
              your User Content as necessary to operate and improve the Service.
            </li>
          </ul>
          <p>
            You represent and warrant that you have all necessary rights to provide your User
            Content to the Service and that your User Content does not violate any laws or the
            rights of any third parties.
          </p>
        </section>

        {/* Intellectual Property */}
        <section className="terms-section">
          <h2>8. Intellectual Property</h2>
          <p>
            The Service, including but not limited to the website, dashboard, UI design,
            code, algorithms, and branding, is owned or licensed by {COMPANY_NAME} and
            is protected by copyright, trademark, and other intellectual property laws.
          </p>
          <p>
            Except for the limited rights expressly granted in these Terms, no rights are
            granted to you in or to the Service or any of our intellectual property.
            You must not copy, modify, distribute, sell, or lease any part of the Service
            without our prior written permission.
          </p>
        </section>

        {/* Third-Party Services */}
        <section className="terms-section">
          <h2>9. Third‑Party Services &amp; Links</h2>
          <p>
            The Service may integrate with or link to third‑party platforms (e.g., YouTube,
            Instagram, TikTok, payment providers). Those services are governed by their own
            terms and privacy policies, not these Terms.
          </p>
          <p>
            {COMPANY_NAME} is not responsible for third‑party services, content, or actions.
            Your use of third‑party platforms is at your own risk.
          </p>
        </section>

        {/* Termination */}
        <section className="terms-section">
          <h2>10. Suspension &amp; Termination</h2>
          <p>
            We may suspend or terminate your access to the Service (in whole or in part),
            with or without notice, if:
          </p>
          <ul>
            <li>You violate these Terms or applicable laws;</li>
            <li>We are required to do so by law or court order; or</li>
            <li>We decide to discontinue the Service (in whole or in part).</li>
          </ul>
          <p>
            Upon termination, your right to use the Service will end, but certain provisions
            of these Terms (including limitation of liability, indemnity, and intellectual
            property rights) will continue to apply.
          </p>
        </section>

        {/* Disclaimers */}
        <section className="terms-section">
          <h2>11. Disclaimer of Warranties</h2>
          <p>
            The Service is provided on an &quot;AS IS&quot; and &quot;AS AVAILABLE&quot;
            basis. To the maximum extent permitted by law, {COMPANY_NAME} disclaims all
            warranties of any kind, whether express, implied, or statutory, including but
            not limited to warranties of merchantability, fitness for a particular purpose,
            and non‑infringement.
          </p>
          <p>
            We do not warrant that the Service will be uninterrupted, error‑free, secure, or
            free from harmful components, or that any AI Output will be accurate, complete,
            or suitable for any particular purpose.
          </p>
        </section>

        {/* Limitation of Liability */}
        <section className="terms-section">
          <h2>12. Limitation of Liability</h2>
          <p>
            To the maximum extent permitted by law, {COMPANY_NAME} and its affiliates,
            directors, employees, and partners will not be liable for any indirect,
            incidental, special, consequential, or punitive damages, or any loss of profits,
            revenues, data, or goodwill arising out of or related to your use of (or
            inability to use) the Service, even if we have been advised of the possibility
            of such damages.
          </p>
          <p>
            To the extent permitted by law, our total liability for any claim arising out of
            or relating to the Service will be limited to the amount you paid to us (if any)
            for the Service in the 3 months preceding the event giving rise to the claim.
          </p>
        </section>

        {/* Indemnity */}
        <section className="terms-section">
          <h2>13. Indemnification</h2>
          <p>
            You agree to indemnify, defend, and hold harmless {COMPANY_NAME} and its
            affiliates, directors, employees, and partners from and against any claims,
            liabilities, damages, losses, and expenses (including reasonable legal fees)
            arising out of or in any way related to:
          </p>
          <ul>
            <li>Your use or misuse of the Service;</li>
            <li>Your User Content or AI Output you publish;</li>
            <li>Your violation of these Terms; or</li>
            <li>Your violation of any rights of another person or entity.</li>
          </ul>
        </section>

        {/* Changes */}
        <section className="terms-section">
          <h2>14. Changes to the Service &amp; Terms</h2>
          <p>
            We may update the Service and these Terms from time to time. When we make
            material changes to the Terms, we will update the &quot;Last updated&quot; date
            at the top of this page and, where required, provide additional notice (such as
            via email or in‑app notification).
          </p>
          <p>
            Your continued use of the Service after changes become effective constitutes
            your acceptance of the updated Terms.
          </p>
        </section>

        {/* Governing Law */}
        <section className="terms-section">
          <h2>15. Governing Law</h2>
          <p>
            These Terms will be governed by and construed in accordance with the laws of
            your applicable jurisdiction, without regard to its conflict of law principles.
            Any disputes arising under or in connection with these Terms will be subject to
            the exclusive jurisdiction of the courts located in your applicable jurisdiction,
            unless otherwise required by law.
          </p>
        </section>

        {/* Contact */}
        <section className="terms-section">
          <h2>16. Contact Us</h2>
          <p>
            If you have any questions about these Terms &amp; Conditions, you can contact us at:
          </p>
          <ul>
            <li>
              Website:{" "}
              <a href={WEBSITE_URL} target="_blank" rel="noreferrer">
                {WEBSITE_URL}
              </a>
            </li>
            <li>
              Email:{" "}
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </li>
          </ul>
          <p className="terms-note">
            This Terms &amp; Conditions page is provided as a general template. You should
            ask a qualified legal professional to review and adapt it for your business and
            jurisdiction.
          </p>
        </section>
      </div>
    </main>
  );
};

export default TermsAndConditions;