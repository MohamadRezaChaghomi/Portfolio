import React from "react";
import { useTranslation } from "react-i18next";
import "./Projects.css";

const Projects = () => {
  const { t } = useTranslation();

  const projects = [
    {
      title: t("projects.0.title"),
      desc: t("projects.0.desc"),
      link: "https://calculator-l37h.onrender.com",
      image: "/images/calculator.png",
    },
    {
      title: t("projects.1.title"),
      desc: t("projects.1.desc"),
      link: "https://conversion-table.onrender.com",
      image: "/images/conversion.png",
    },
    {
      title: t("projects.2.title"),
      desc: t("projects.2.desc"),
      link: "https://rezervation.onrender.com",
      image: "/images/rezervation.png",
    },
    {
      title: t("projects.3.title"),
      desc: t("projects.3.desc"),
      link: "https://pastrysupplies-sozp.onrender.com",
      image: "/images/pastry.png",
    },
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2>{t("projectsTitle")}</h2>
        <div className="grid">
          {projects.map((p, i) => (
            <div key={i} className="project-card">
              <img src={p.image} alt={p.title} className="project-img" />
              <div className="project-body">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>
                <a
                  href={p.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="project-btn"
                >
                  {t("viewProject")}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
