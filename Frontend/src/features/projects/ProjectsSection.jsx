import { ArrowRight, ExternalLink } from "lucide-react";
import styles from "./ProjectsSection.module.css";

const projects = [
  {
    title: "Plataforma SaaS",
    description: "Dashboard analítico con visualización en tiempo real.",
    tags: ["React", "TypeScript", "D3"],
    span: styles.spanBig,
  },
  {
    title: "App Mobile",
    description: "Aplicación de productividad multiplataforma.",
    tags: ["React Native"],
  },
  {
    title: "E-commerce",
    description: "Tienda con pagos integrados.",
    tags: ["Next.js", "Stripe"],
  },
  {
    title: "Brand System",
    description: "Sistema de diseño completo para startup.",
    tags: ["Figma", "Design"],
    span: styles.spanWide,
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className={styles.section}>
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>Proyectos seleccionados</h2>
          <p className={styles.sub}>Una muestra de trabajo reciente.</p>
        </div>
        <a className={styles.link} href="#">
          Ver todos <ArrowRight size={14} />
        </a>
      </div>
      <div className={styles.grid}>
        {projects.map((p) => (
          <article key={p.title} className={`${styles.card} ${p.span ?? ""}`}>
            <div className={styles.cardOverlay} />
            <div className={styles.cardTop}>
              <div className={styles.icon} />
              <ExternalLink size={16} className={styles.ext} />
            </div>
            <div className={styles.body}>
              <h3 className={styles.cardTitle}>{p.title}</h3>
              <p className={styles.cardText}>{p.description}</p>
              <div className={styles.tags}>
                {p.tags.map((t) => (
                  <span key={t} className={styles.tag}>{t}</span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
