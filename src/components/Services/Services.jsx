import React, { useEffect, useRef } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import "./Services.css";
import CodeIcon from "@mui/icons-material/Code";
import DesignServicesIcon from "@mui/icons-material/DesignServices";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";

const iconMap = {
  "Web Development": <CodeIcon style={{ fontSize: "2.5rem", color: "#0077ff" }} />,
  "UI/UX Design": <DesignServicesIcon style={{ fontSize: "2.5rem", color: "#6fae6f" }} />,
  "Consulting": <SupportAgentIcon style={{ fontSize: "2.5rem", color: "#ff9900" }} />,
  "توسعه وب": <CodeIcon style={{ fontSize: "2.5rem", color: "#0077ff" }} />,
  "طراحی UI/UX": <DesignServicesIcon style={{ fontSize: "2.5rem", color: "#6fae6f" }} />,
  "مشاوره": <SupportAgentIcon style={{ fontSize: "2.5rem", color: "#ff9900" }} />
};

const Services = () => {
  const { t, i18n } = useTranslation();
  const lang = i18n.language;
  const containerRef = useRef(null);

  const services = t("services", { returnObjects: true }) || [];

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

    if (containerRef.current) {
      const cards = containerRef.current.querySelectorAll(".service-card");
      cards.forEach((card, index) => {
        card.style.setProperty("--delay", `${index * 150}ms`);
        observer.observe(card);
      });
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section id="services" className="services-section">
      <Box className="services-container" ref={containerRef}>
        <Typography variant="h2" className="services-title">
          {t("servicesTitle")}
        </Typography>
        <Box className="services-grid">
          {services.map((s, i) => (
            <Box key={i} className="service-card fade-in-up">
              <Box className="service-icon">{iconMap[s.title] || <CodeIcon style={{ fontSize: "2.5rem" }} />}</Box>
              <Typography variant="h5" className="service-name">{s.title}</Typography>
              <Typography variant="body1" className="service-desc">{s.desc}</Typography>
            </Box>
          ))}
        </Box>
      </Box>
    </section>
  );
};

export default Services;
