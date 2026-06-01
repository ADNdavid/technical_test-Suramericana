import { useQuery } from "@tanstack/react-query";
import { fetchSkills } from "../../shared/api/skillsApi";
import { LoadingSkeleton } from "../../shared/ui/LoadingSkeleton";
import * as LucideIcons from "lucide-react";
import styles from "./SkillsSection.module.css";

export default function SkillsSection() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["skills"],
    queryFn: fetchSkills,
  });
  const skills = data?.data || [];

  if (isLoading) {
    return (
      <LoadingSkeleton label="Loading skills..." className={styles.section} />
    );
  }

  if (isError) {
    return (
      <div className={styles.error}>
        {error?.friendlyMessage || "Unable to load skills."}
      </div>
    );
  }

  return (
    <section className={styles.grid}>
      {skills.map((skill) => {
        const attrs = skill.attributes || {};

        const iconName = attrs.description;
        const IconComponent = LucideIcons[iconName] || LucideIcons.HelpCircle;

        return (
          <div key={skill.id} className={styles.card}>
            <div className={styles.iconBox}>
              <IconComponent size={18} />
            </div>
            <div>
              <p className={styles.label}>{attrs.level}</p>
              <p className={styles.value}>{attrs.name}</p>
            </div>
          </div>
        );
      })}
    </section>
  );
}
