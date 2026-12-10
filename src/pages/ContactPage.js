import React, { useEffect } from "react";
import ContactDetails from "./ContactDetails";
import "./Pages.css";

export default function ContactPage() {
  useEffect(() => {
    document.title = "Contact Us | Bypass365";
  }, []);

  return (
    <main className="page">
      <div className="page__inner">
        <header className="page__header">
          <span className="page__eyebrow">Contact Us</span>
          <h1 className="page__title">We're Here to Help</h1>
          <p className="page__subtitle">
            For refund, cancellation or payment-related assistance, please contact:
          </p>
        </header>

        <article className="page__card">
          <ContactDetails showAddress />
        </article>
      </div>
    </main>
  );
}
