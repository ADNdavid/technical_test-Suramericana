import { useQuery } from "@tanstack/react-query";
import { fetchProjects } from "../../shared/api/projectsApi";
import { LoadingSkeleton } from "../../shared/ui/LoadingSkeleton";
import { ArrowRight, ExternalLink } from "lucide-react";
import styles from "./ProjectsSection.module.css";

export default function ProjectsSection() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["projects"],
    queryFn: fetchProjects,
  });

  const projects = data?.data || [];
  console.log(projects);

  if (isLoading) {
    return (
      <LoadingSkeleton label="Loading projects..." className={styles.section} />
    );
  }

  if (isError) {
    return (
      <div className={styles.error}>
        {error?.friendlyMessage || "Unable to load projects."}
      </div>
    );
  }

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.head}>
        <div>
          <h2 className={styles.title}>Selected projects</h2>
          <p className={styles.sub}>A sample of my recent work.</p>
        </div>
        <a className={styles.link} href="https://github.com/ADNdavid?tab=repositories">
          See all <ArrowRight size={14} />
        </a>
      </div>
      <div className={styles.grid}>
        {projects.map((p) => {
          const attrs = p.attributes || {};

          return (
            <article
              key={p.id}
              className={`${styles.card} ${attrs.featured ? styles.spanWide : ""}`}
            >
              <div className={styles.cardOverlay} />
              <div className={styles.cardTop}>
                <div className={styles.icon} />
                <a href={attrs.github} target="_blank">
                  <ExternalLink size={16} className={styles.ext} />
                </a>
              </div>
              <div className={styles.body}>
                <h3 className={styles.cardTitle}>{attrs.title}</h3>
                <p className={styles.cardText}>{attrs.description}</p>
                <div className={styles.tags}>
                  {(attrs.technologies || []).map((t) => (
                    <span key={t} className={styles.tag}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
