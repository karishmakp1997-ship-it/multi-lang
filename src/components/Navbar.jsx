import React from "react";
import { useTranslation } from "react-i18next";

export default function Navbar() {
  const { t, i18n } = useTranslation();

  return (
    <nav className="navbar">
      <div className="nav-content">
        <div className="logo" dangerouslySetInnerHTML={{ __html: t('logo') }} />
        <div className="lang-switcher">
          <button className={`lang-btn ${i18n.language === 'en' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('en')}>EN</button>
          <button className={`lang-btn ${i18n.language === 'ta' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('ta')}>த</button>
          <button className={`lang-btn ${i18n.language === 'hi' ? 'active' : ''}`} onClick={() => i18n.changeLanguage('hi')}>ह</button>
        </div>
      </div>
    </nav>
  );
}
