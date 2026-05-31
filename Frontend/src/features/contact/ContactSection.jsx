import { Mail, Calendar } from "lucide-react";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  return (
    <section id="contact" className={styles.section}>
      <div>
        <h2 className={styles.title}>¿Trabajamos juntos?</h2>
        <p className={styles.text}>
          Cuéntame sobre tu proyecto. Respondo en menos de 24 horas.
        </p>
      </div>
      <div className={styles.actions}>
        <a className={styles.btnPrimary} href="mailto:hola@portfolio.com">
          <Mail size={16} />
          <span>hola@portfolio.com</span>
        </a>
        <a className={styles.btnGhost} href="#">
          <Calendar size={16} />
          <span>Agendar llamada</span>
        </a>
      </div>
    </section>
  );
}
