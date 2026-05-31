import { fetchAboutMe } from '../../shared/api/aboutApi';
import { LoadingSkeleton } from '../../shared/ui/LoadingSkeleton';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import styles from "./AboutSection.module.css";

const stack = ["TypeScript", "React", "Node", "Figma", "Tailwind"];

export default function AboutSection() {
  return (
    <section id="about" className={styles.section}>
      <h2 className={styles.title}>Sobre mí</h2>
      <p className={styles.text}>
        Más de 5 años creando productos digitales para startups y marcas.
        Me enfoco en la intersección entre diseño, ingeniería y producto,
        construyendo experiencias minimalistas y de alto rendimiento.
      </p>
      <div className={styles.tags}>
        {stack.map((s) => (
          <span key={s} className={styles.tag}>{s}</span>
        ))}
      </div>
    </section>
  );
}
