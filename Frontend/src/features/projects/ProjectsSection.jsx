import { useQuery } from '@tanstack/react-query';
import { fetchProjects } from '../../shared/api/projectsApi';
import { LoadingSkeleton } from '../../shared/ui/LoadingSkeleton';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import styles from './ProjectsSection.module.css';

export function ProjectsSection() {
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['projects'], queryFn: fetchProjects });
  const projects = data?.data || [];

  if (isLoading) {
    return <LoadingSkeleton label="Loading projects..." className={styles.sectionCard} />;
  }

  if (isError) {
    return <div className={styles.error}>{error?.friendlyMessage || 'Unable to load projects.'}</div>;
  }

  return (
    <section id="projects" className={styles.sectionCard}>
      <SectionTitle label="PROJECTS" description="Portfolio work" />
      <div className={styles.grid}>
        {projects.map((project) => {
          const attrs = project.attributes || {};
          const imageUrl = attrs.image?.data?.attributes?.url || '';

          return (
            <article key={project.id} className={styles.projectCard}>
              {imageUrl && <img src={imageUrl} alt={attrs.title || 'Project image'} loading="lazy" />}
              <div className={styles.projectBody}>
                <h3>{attrs.title || 'Untitled project'}</h3>
                <p>{attrs.description || 'Project description not available.'}</p>
                <div className={styles.tags}>
                  {(attrs.technologies || []).map((tech) => (
                    <span key={tech} className={styles.tag}>
                      {tech}
                    </span>
                  ))}
                </div>
                {attrs.externalUrl && (
                  <a className={styles.projectLink} href={attrs.externalUrl} target="_blank" rel="noreferrer">
                    Visit project
                  </a>
                )}
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
