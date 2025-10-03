import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import { FaHandsHelping, FaPhoneAlt, FaTelegramPlane } from "react-icons/fa";
import "./Contact.css";

const Contact = () => {
  const { t } = useTranslation();
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach(entry => {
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

  const renderButtonContent = (Icon, text) => (
    <>
      <Icon className="btn-icon" />
      <span className="btn-text">{text}</span>
    </>
  );

  return (
    <section id="contact" ref={sectionRef} className="contact-section">
      <div className="contact-container">
        <div className="contact-icon"><FaHandsHelping /></div>
        <p className="contact-text">{t("contactText")}</p>
        <div className="contact-buttons">
          <a href="tel:+989107492202" className="contact-btn primary tooltip">
            {renderButtonContent(FaPhoneAlt, t("contactCall"))}
            <span className="tooltip-text">+98 910 749 2202</span>
          </a>
          <a href="https://t.me/MohamadReza_chaghomi" target="_blank" rel="noopener noreferrer" className="contact-btn secondary">
            {renderButtonContent(FaTelegramPlane, t("contactTelegram"))}
          </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
