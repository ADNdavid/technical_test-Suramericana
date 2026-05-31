import { ArrowRight } from "lucide-react";
import styles from "./PortfolioSection.module.css";
import heroPortrait from "@/assets/hero-portrait.jpg";

export default function PortfolioSection() {
  return (
    <section className={styles.section}>
      <div>
        <span className={styles.badge}>
          <span className={styles.dot} />
          Disponible para proyectos
        </span>
        <h1 className={styles.title}>
          Construyo productos digitales{" "}
          <span className={styles.gradient}>elegantes y rápidos</span>.
        </h1>
        <p className={styles.subtitle}>
          Diseñador y desarrollador full-stack. Combino estética minimalista
          con código limpio para crear experiencias memorables.
        </p>
        <div className={styles.ctas}>
          <a className={styles.btnPrimary} href="#projects">
            Ver proyectos <ArrowRight size={16} />
          </a>
          <a className={styles.btnOutline} href="#">
            Descargar CV
          </a>
        </div>
      </div>
      <div className={styles.visual}>
        <div className={styles.glow} />
        <img
          className={styles.image}
          src={heroPortrait}
          alt="Retrato del autor"
          width={1024}
          height={1024}
        />
      </div>
    </section>
  );
}
