import React from "react";
import { useTranslation } from "react-i18next";

const Services = () => {
  const { t } = useTranslation();
  const services = t("services", { returnObjects: true });

  return (
    <section id="services">
      <div className="container">
        <h2>{t("servicesTitle")}</h2>
        <div className="grid">
          {services.map((s, i) => (
            <div key={i} className="card">
              <h3>{s.title}</h3>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
