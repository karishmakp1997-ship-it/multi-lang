import React from "react";
import { useTranslation } from "react-i18next";

export default function Hero() {
  const { t } = useTranslation();

  return (
    <section className="hero">
      <div className="hero-content">
        <div className="hero-badge">{t("hero.badge")}</div>
        <h1 className="hero-title" dangerouslySetInnerHTML={{ __html: t('hero.title') }} />
        <p className="hero-desc">{t("hero.desc")}</p>
        <button className="cta-primary">{t("hero.cta")}</button>
      </div>
    </section>
  );
}
