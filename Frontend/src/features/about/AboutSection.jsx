import { useQuery } from "@tanstack/react-query";
import { fetchAboutMe } from "../../shared/api/aboutApi";
import { LoadingSkeleton } from "../../shared/ui/LoadingSkeleton";
import { SectionTitle } from "../../shared/ui/SectionTitle";
import styles from "./AboutSection.module.css";

const stack = ["Python", "Java", "JavaScript", "Docker", "MySQL"];

export default function AboutSection() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["about"],
    queryFn: fetchAboutMe,
  });
  const about = data?.data?.attributes || data?.attributes || {};

  if (isLoading) {
    return (
      <LoadingSkeleton
        label="Loading about section..."
        className={styles.section}
      />
    );
  }

  if (isError) {
    return (
      <div className={styles.error}>
        {error?.friendlyMessage || "Unable to load about section."}
      </div>
    );
  }
  return (
    <section id="about" className={styles.section}>
      <h2 className={styles.title}>About me</h2>
      <p className={styles.text}>{about.biography}</p>
      <div className={styles.tags}>
        {stack.map((s) => (
          <span key={s} className={styles.tag}>
            {s}
          </span>
        ))}
      </div>
    </section>
  );
}
