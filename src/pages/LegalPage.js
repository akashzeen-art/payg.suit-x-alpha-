import React, { useEffect } from "react";
import { NavLink } from "react-router-dom";
import ContactDetails from "./ContactDetails";
import "./Pages.css";

export const LEGAL_LINKS = [
  { to: "/terms", label: "Terms & Conditions" },
  { to: "/privacy-policy", label: "Privacy Policy" },
  { to: "/refund-policy", label: "Refund & Cancellation" },
];

function Block({ block }) {
  if (typeof block === "string") return <p className="legal__p">{block}</p>;
  if (block.list) {
    return (
      <ul className="legal__list">
        {block.list.map((item) => <li key={item}>{item}</li>)}
      </ul>
    );
  }
  if (block.contact) return <ContactDetails />;
  if (block.sub) {
    return (
      <>
        <h3 className="legal__sub">{block.sub}</h3>
        {block.blocks.map((b, i) => <Block key={i} block={b} />)}
      </>
    );
  }
  return null;
}

export default function LegalPage({ doc }) {
  useEffect(() => {
    document.title = `${doc.title} | Bypass365`;
  }, [doc.title]);

  return (
    <main className="page">
      <div className="page__inner">
        <header className="page__header">
          <span className="page__eyebrow">{doc.eyebrow}</span>
          <h1 className="page__title">{doc.title}</h1>
        </header>

        <nav className="legal__toc" aria-label="Legal documents">
          {LEGAL_LINKS.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              className={({ isActive }) => "legal__toc-link" + (isActive ? " legal__toc-link--active" : "")}
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <article className="page__card">
          {doc.sections.map((s) => (
            <section key={s.heading} className="legal__section">
              <h2 className="legal__heading">{s.heading}</h2>
              {s.blocks.map((b, i) => <Block key={i} block={b} />)}
            </section>
          ))}
        </article>
      </div>
    </main>
  );
}
