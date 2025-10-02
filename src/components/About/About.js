import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import "./About.css";

const About = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const imgRef = useRef(null);
  const textRef = useRef(null);

  // اسکرول نرم به تماس
  const handleContact = () => {
    const el = document.getElementById("contact");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // استفاده از custom property --delay برای stagger
            const el = entry.target;
            // اگر قبلا آنیمیشن اجرا شده بود، unobserve کن
            el.classList.add("in-view");
            obs.unobserve(el);
          }
        });
      },
      { threshold: 0.18 }
    );

    if (imgRef.current) {
      // می‌تونیم تاخیر دلخواه بذاریم با تنظیم CSS variable
      imgRef.current.style.setProperty("--delay", "0ms");
      observer.observe(imgRef.current);
    }
    if (textRef.current) {
      textRef.current.style.setProperty("--delay", "150ms");
      observer.observe(textRef.current);
    }

    return () => observer.disconnect();
  }, []);

  // skills ممکنه در ترجمه آرایه باشه
  const skills = t("about.skills", { returnObjects: true }) || [];

  return (
    <section id="about" className="about-section">
      <div className={`about-container ${lang === "fa" ? "rtl" : ""}`}>
        {/* تصویر / کارت */}
        <div
          ref={imgRef}
          className="about-image fade-in-left"
          aria-hidden="false"
          role="img"
        >
          <img
            src="/about-photo.jpg"
            alt={t("about.imageAlt") || "Profile"}
            className="about-img"
            loading="lazy"
          />
          <div className="accent-ring" aria-hidden="true" />
        </div>

        {/* محتوا */}
        <div ref={textRef} className="about-content fade-in-right">
          <h2 className="about-title">{t("about.title")}</h2>

          <p className="about-intro">
            <strong>
              {lang === "fa"
                ? `سلام، من ${t("about.name")}`
                : `Hello, I'm ${t("about.name")}`}
            </strong>
          </p>

          <p className="about-bio">{t("about.bioShort")}</p>

          <div className="about-skills">
            <h4>{t("about.skillsTitle")}</h4>
            <ul className="skill-list">
              {Array.isArray(skills) && skills.length
                ? skills.map((s, i) => (
                    <li key={i} className="skill">
                      {s}
                    </li>
                  ))
                : null}
            </ul>
          </div>

          <div className="about-ctas">
            <button className="btn primary" onClick={handleContact}>
              {t("about.ctaContact")}
            </button>
            <a
              className="btn outline"
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
            >
              {t("about.ctaResume")}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
