import { useQuery } from '@tanstack/react-query';
import { fetchAboutMe } from '../../shared/api/aboutApi';
import { LoadingSkeleton } from '../../shared/ui/LoadingSkeleton';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import styles from './AboutSection.module.css';

export function AboutSection() {
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['about'], queryFn: fetchAboutMe });
  const about = data?.data?.attributes || data?.attributes || {};

  if (isLoading) {
    return <LoadingSkeleton label="Loading about section..." className={styles.sectionCard} />;
  }

  if (isError) {
    return <div className={styles.error}>{error?.friendlyMessage || 'Unable to load about section.'}</div>;
  }

  return (
    <section id="about" className={styles.sectionCard}>
      <SectionTitle label="ABOUT" description="About me" />
      <p>{about.biography || 'A modern developer shaping pixel-inspired user experiences with clean architecture.'}</p>
    </section>
  );
}
