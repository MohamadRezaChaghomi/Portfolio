import React from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import "./Hero.css";

const Hero = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;

  const handleScroll = () => {
    const element = document.getElementById("projects");
    if (element) element.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <Box className="hero" id="hero">
      <Box className="hero-background">
        <Box className="hero-line line1" />
        <Box className="hero-line line2" />
        <Box className="hero-line line3" />
      </Box>
      <Box className="hero-content">
        <Avatar
          className="hero-avatar"
          src="/avatar.jpg"
          alt="Mohammadreza Chaghomi"
        />
        <Typography variant="h3" component="h1" className="hero-title">
          {t("heroTitle")}
        </Typography>
        <Typography variant="h5" component="p" className="hero-subtitle">
          {t("heroDesc")}
        </Typography>
        <Button
          className="hero-button hero-button-modern"
          onClick={handleScroll}
        >
          {lang === "fa" ? "مشاهده پروژه‌ها" : "View Projects"}
        </Button>
      </Box>
    </Box>
  );
};

export default Hero;
