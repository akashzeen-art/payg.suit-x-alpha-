import React from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { BRAND_LOGO } from "../data";
import { COMPANY } from "../legalContent";
import { LEGAL_LINKS } from "../pages/LegalPage";
import { scrollToSection, scrollToProductByName } from "../utils/scrollToSection";
import "./Footer.css";

const PRODUCT_LINKS = ["VPN", "Antivirus", "WiFi"];
const COMPANY_LINKS = [
  { to: "/about", label: "About Us" },
  { to: "/contact", label: "Contact Us" },
];

export default function Footer() {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const onHome = pathname === "/";

  const goHome = () => (onHome ? scrollToSection("home") : navigate("/"));
  const goProduct = (name) =>
    onHome ? scrollToProductByName(name) : navigate("/", { state: { product: name } });

  return (
    <footer className="footer" id="contact">

      <div className="footer__main">
        <div className="footer__brand">
          <button
            type="button"
            className="footer__logo"
            onClick={goHome}
            aria-label="Back to top"
          >
            <img src={BRAND_LOGO} alt="Bypass365" className="footer__logo-img" />
          </button>
          <p className="footer__tagline">
            Military-grade VPN protection for everyone. Browse freely, stay anonymous, stay safe.
          </p>
          <p className="footer__contact">
            <a href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`}>{COMPANY.phone}</a>
          </p>
        </div>

        <div className="footer__cols">
          <div className="footer__col">
            <h4 className="footer__col-title">Product</h4>
            <ul>
              {PRODUCT_LINKS.map(item => (
                <li key={item}>
                  <button
                    type="button"
                    className="footer__col-link"
                    onClick={() => goProduct(item)}
                  >
                    {item === "VPN" ? "🔒 " : ""}{item}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Company</h4>
            <ul>
              {COMPANY_LINKS.map(l => (
                <li key={l.to}><Link className="footer__col-link" to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer__col">
            <h4 className="footer__col-title">Legal</h4>
            <ul>
              {LEGAL_LINKS.map(l => (
                <li key={l.to}><Link className="footer__col-link" to={l.to}>{l.label}</Link></li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      <div className="footer__bottom">
        <div className="footer__divider" />
        <div className="footer__bottom-inner">
          <span>© {new Date().getFullYear()} Bypass365. Operated by {COMPANY.name}. All rights reserved.</span>
          <span>🔒 Your privacy is our mission</span>
        </div>
      </div>
    </footer>
  );
}
