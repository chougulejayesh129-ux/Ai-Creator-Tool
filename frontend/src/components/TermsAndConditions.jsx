import React, { useEffect, useState } from "react";
import "../styles/TermsAndConditions.css";

const TermsAndConditions = () => {
  const [termsData, setTermsData] = useState(null);

  useEffect(() => {
    fetch("http://localhost:5000/api/terms-page")
      .then((res) => res.json())
      .then((data) => setTermsData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  if (!termsData) {
    return <div>Loading...</div>;
  }

  return (
    <main className="terms-page">
      <div className="terms-card">
        <header className="terms-header">
          <h1>{termsData.pageTitle}</h1>
          <p className="terms-subtitle">
            {termsData.pageSubtitle.replace("{COMPANY_NAME}", termsData.companyName)}
          </p>
          <div className="terms-meta">
            <span>Last updated: {termsData.lastUpdated}</span>
          </div>
        </header>

        {termsData.sections.map((section, index) => (
          <section className="terms-section" key={index}>
            <h2>
              {section.sectionNumber}. {section.heading}
            </h2>

            {section.paragraphs.map((para, i) => (
              <p key={i}>
                {para
                  .replaceAll("{COMPANY_NAME}", termsData.companyName)
                  .replaceAll("{WEBSITE_URL}", termsData.websiteUrl)
                  .replaceAll("{CONTACT_EMAIL}", termsData.contactEmail)}
              </p>
            ))}

            {section.listItems.length > 0 && (
              <ul>
                {section.listItems.map((item, i) => (
                  <li
                    key={i}
                    dangerouslySetInnerHTML={{
                      __html: item
                        .replaceAll("{COMPANY_NAME}", termsData.companyName)
                        .replaceAll("{WEBSITE_URL}", termsData.websiteUrl)
                        .replaceAll("{CONTACT_EMAIL}", termsData.contactEmail),
                    }}
                  />
                ))}
              </ul>
            )}

            {section.note && (
              <p className="terms-note">
                {section.note
                  .replaceAll("{COMPANY_NAME}", termsData.companyName)
                  .replaceAll("{WEBSITE_URL}", termsData.websiteUrl)
                  .replaceAll("{CONTACT_EMAIL}", termsData.contactEmail)}
              </p>
            )}
          </section>
        ))}
      </div>
    </main>
  );
};

export default TermsAndConditions;