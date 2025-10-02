import React from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Button from "@mui/material/Button";
import Avatar from "@mui/material/Avatar";
import "./Hero.css";

const Hero = () => {
  const { i18n } = useTranslation();
  const lang = i18n.language;

  const handleScroll = () => {
    const element = document.getElementById("projects");
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <Box className="hero" id="hero">
      {/* بک‌گراند مدرن خطوط */}
      <Box className="hero-background">
        <Box className="hero-line line1" />
        <Box className="hero-line line2" />
        <Box className="hero-line line3" />
      </Box>

      {/* محتوا وسط صفحه */}
      <Box className="hero-content">
        <Avatar
          className="hero-avatar"
          src="/avatar.jpg"
          alt="Mohammadreza Chaghami"
        />

        <Typography variant="h3" component="h1" className="hero-title">
          {lang === "fa"
            ? "سلام، من محمدرضا چاقمی هستم"
            : "Hello, I'm Mohammadreza Chaghami"}
        </Typography>

        <Typography variant="h5" component="p" className="hero-subtitle">
          {lang === "fa"
            ? "توسعه‌دهنده فرانت‌اند و علاقه‌مند به طراحی رابط کاربری"
            : "Frontend Developer & UI Enthusiast"}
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
