import React, { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.css";

const LanguageSwitcher = () => {
  const { i18n } = useTranslation();
  const [hover, setHover] = useState(false);
  const [isLightBg, setIsLightBg] = useState(true);

  // چک کردن رنگ بک‌گراند (hero سبز یا بخش سفید)
  useEffect(() => {
    const handleScroll = () => {
      const hero = document.getElementById("hero");
      if (hero) {
        const rect = hero.getBoundingClientRect();
        setIsLightBg(rect.bottom >= 0); // اگر hero قابل دید است → سبز
      }
    };
    window.addEventListener("scroll", handleScroll);
    handleScroll(); // اجرا در بارگذاری اولیه
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const toggleLanguage = () => {
    const newLang = i18n.language === "en" ? "fa" : "en";
    i18n.changeLanguage(newLang);
  };

  return (
    <div
      className={`language-switcher ${isLightBg ? "light-bg" : "dark-bg"}`}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      onClick={toggleLanguage}
    >
      <span className={`current-lang ${hover ? "hide" : "show"}`}>
        {i18n.language.toUpperCase()}
      </span>
      <span className={`other-lang ${hover ? "show" : "hide"}`}>
        {i18n.language === "en" ? "FA" : "EN"}
      </span>
    </div>
  );
};

export default LanguageSwitcher;
