import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import "./About.css";

const About = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("in-view");
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-section">
      <div className={`about-container ${lang === "fa" ? "rtl" : ""}`}>
        <h2 className="about-title">
          {lang === "fa" ? t("aboutTitle") : t("aboutTitle")}
        </h2>
        <p className="about-text">
          {lang === "fa" ? t("aboutText") : t("aboutText")}
        </p>
      </div>
    </section>
  );
};

export default About;
