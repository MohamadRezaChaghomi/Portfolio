import React from "react";
import { useTranslation } from "react-i18next";

const Projects = () => {
  const { t } = useTranslation();

  const projects = [
    { title: "Portfolio Website", link: "#" },
    { title: "E-commerce App", link: "#" },
    { title: "Blog Platform", link: "#" }
  ];

  return (
    <section id="projects">
      <div className="container">
        <h2>{t("projectsTitle")}</h2>
        <div className="grid">
          {projects.map((p, i) => (
            <a key={i} href={p.link}>
              <h3>{p.title}</h3>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
