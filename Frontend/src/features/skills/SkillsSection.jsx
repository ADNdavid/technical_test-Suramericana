import { Code2, Palette, Zap } from "lucide-react";
import styles from "./SkillsSection.module.css";

const skills = [
  { icon: Code2, label: "Desarrollo", value: "Frontend & Backend" },
  { icon: Palette, label: "Diseño", value: "UI / UX Systems" },
  { icon: Zap, label: "Performance", value: "Web Optimization" },
];

export default function SkillsSection() {
  return (
    <section className={styles.grid}>
      {skills.map(({ icon: Icon, label, value }) => (
        <div key={label} className={styles.card}>
          <div className={styles.iconBox}><Icon size={18} /></div>
          <div>
            <p className={styles.label}>{label}</p>
            <p className={styles.value}>{value}</p>
          </div>
        </div>
      ))}
    </section>
  );
}
