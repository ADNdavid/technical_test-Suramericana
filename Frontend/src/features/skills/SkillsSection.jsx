import { useQuery } from '@tanstack/react-query';
import { fetchSkills } from '../../shared/api/skillsApi';
import { LoadingSkeleton } from '../../shared/ui/LoadingSkeleton';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import { PixelCard } from '../../shared/ui/PixelCard';
import styles from './SkillsSection.module.css';

export function SkillsSection() {
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['skills'], queryFn: fetchSkills });
  const skills = data?.data || [];

  if (isLoading) {
    return <LoadingSkeleton label="Loading skills..." className={styles.sectionCard} />;
  }

  if (isError) {
    return <div className={styles.error}>{error?.friendlyMessage || 'Unable to load skills.'}</div>;
  }

  return (
    <section id="skills" className={styles.sectionCard}>
      <SectionTitle label="SKILLS" description="Technical skills" />
      <div className={styles.grid}>
        {skills.map((skill) => {
          const attrs = skill.attributes || {};
          return (
            <PixelCard key={skill.id} title={attrs.name || 'Skill'}>
              <p>{attrs.description || 'No description available.'}</p>
              <span className={styles.badge}>{attrs.level || 'Intermediate'}</span>
            </PixelCard>
          );
        })}
      </div>
    </section>
  );
}
