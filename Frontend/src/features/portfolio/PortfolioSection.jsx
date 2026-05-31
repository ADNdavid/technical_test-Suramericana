import { useQuery } from '@tanstack/react-query';
import { fetchPortfolio } from '../../shared/api/portfolioApi';
import { LoadingSkeleton } from '../../shared/ui/LoadingSkeleton';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import styles from './PortfolioSection.module.css';

export function PortfolioSection() {
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['portfolio'], queryFn: fetchPortfolio });
  const portfolio = data?.data?.attributes || data?.attributes || {};

  if (isLoading) {
    return <LoadingSkeleton label="Loading portfolio..." className={styles.sectionCard} />;
  }

  if (isError) {
    return <div className={styles.error}>{error?.friendlyMessage || 'Unable to load portfolio.'}</div>;
  }

  return (
    <section id="home" className={styles.sectionCard}>
      <SectionTitle label="HOME" description="Welcome to the pixel portfolio" />
      <h1>{portfolio.name || 'Developer Name'}</h1>
      <p>{portfolio.profession || 'Full-stack developer with a love for game-inspired interfaces.'}</p>
      <div className={styles.summary}>{portfolio.shortDescription || 'Building responsive, containerized web experiences with Strapi and React.'}</div>
    </section>
  );
}
