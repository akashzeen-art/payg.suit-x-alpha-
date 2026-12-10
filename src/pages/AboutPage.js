import React, { useEffect } from "react";
import { ABOUT } from "../legalContent";
import "./Pages.css";

export default function AboutPage() {
  useEffect(() => {
    document.title = "About Us | Bypass365";
  }, []);

  return (
    <main className="page">
      <div className="page__inner">
        <header className="page__header">
          <span className="page__eyebrow">{ABOUT.eyebrow}</span>
          <h1 className="page__title">{ABOUT.title}</h1>
        </header>

        <article className="page__card">
          <section className="legal__section about__intro">
            {ABOUT.intro.map((p) => <p key={p} className="legal__p">{p}</p>)}
          </section>

          <section className="legal__section">
            <h2 className="legal__heading">What We Offer</h2>
            <div className="about__grid">
              {ABOUT.offerings.map((o) => (
                <div key={o.title} className="about__offer">
                  <div className="about__offer-icon">{o.icon}</div>
                  <h3 className="about__offer-title">{o.title}</h3>
                  <p>{o.body}</p>
                </div>
              ))}
            </div>
          </section>

          <section className="legal__section">
            <h2 className="legal__heading">Our Mission</h2>
            <p className="legal__p">{ABOUT.mission}</p>
          </section>

          <section className="legal__section">
            <h2 className="legal__heading">Our Commitment</h2>
            <p className="legal__p">At Bypass365, we are committed to:</p>
            <ul className="about__commit">
              {ABOUT.commitments.map(([title, body]) => (
                <li key={title}><strong>{title}:</strong> {body}</li>
              ))}
            </ul>
          </section>

          <section className="legal__section">
            <h2 className="legal__heading">{ABOUT.closingTitle}</h2>
            <p className="legal__p">{ABOUT.closing}</p>
            <p className="about__tagline">{ABOUT.tagline}</p>
          </section>
        </article>
      </div>
    </main>
  );
}
