import React from "react";
import { useApp } from "./AppContext.jsx";
import { Link } from "./Router.jsx";
import { LEGAL, CONTACT_EMAIL } from "../i18n/legal.js";

export default function Footer() {
  const { t, lang, setLang } = useApp();
  const l = LEGAL[lang];
  return (
    <footer className="footer">
      <div className="container footer-in">
        <div className="footer-brand">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
            <rect width="24" height="24" rx="5" fill="#18181c" stroke="#34343c" />
            <path d="M9.5 7.5L16.5 12L9.5 16.5V7.5Z" fill="#f59e0b" />
          </svg>
          <span>{t.brand}</span>
        </div>

        <nav className="footer-links" aria-label="Footer">
          <Link to="/features">{t.navFeatures}</Link>
          <Link to="/platforms">{t.navPlatforms}</Link>
          <Link to="/wireframes">Wireframes</Link>
          <Link to="/faq">FAQ</Link>
          <Link to="/privacy">{l.privacy.title}</Link>
          <Link to="/terms">{l.terms.title}</Link>
          <Link to="/delete-account">{l.del.title}</Link>
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
        </nav>

        <div style={{ display: "flex", alignItems: "center", gap: 16, flexWrap: "wrap" }}>
          <button
            type="button"
            className="lang-toggle"
            onClick={() => setLang(lang === "en" ? "hi" : "en")}
            aria-label={lang === "en" ? "Switch language to Hindi" : "Switch language to English"}
          >
            {t.langSwitch}
          </button>
          <span>{t.footer}</span>
        </div>
      </div>
    </footer>
  );
}
