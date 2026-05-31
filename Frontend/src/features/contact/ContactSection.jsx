import { useQuery } from '@tanstack/react-query';
import { fetchContact } from '../../shared/api/contactApi';
import { LoadingSkeleton } from '../../shared/ui/LoadingSkeleton';
import { SectionTitle } from '../../shared/ui/SectionTitle';
import styles from './ContactSection.module.css';

export function ContactSection() {
  const { data, isLoading, isError, error } = useQuery({ queryKey: ['contact'], queryFn: fetchContact });
  const contact = data?.data?.attributes || data?.attributes || {};

  if (isLoading) {
    return <LoadingSkeleton label="Loading contact info..." className={styles.sectionCard} />;
  }

  if (isError) {
    return <div className={styles.error}>{error?.friendlyMessage || 'Unable to load contact information.'}</div>;
  }

  return (
    <section id="contact" className={styles.sectionCard}>
      <SectionTitle label="CONTACT" description="Get in touch" />
      <div className={styles.contactGrid}>
        <div className={styles.contactCard}>
          <h3>Email</h3>
          <p>{contact.email || 'contact@portfolio.local'}</p>
        </div>
        <div className={styles.contactCard}>
          <h3>LinkedIn</h3>
          <p>{contact.linkedin || 'linkedin.com/in/portfolio'}</p>
        </div>
        <div className={styles.contactCard}>
          <h3>GitHub</h3>
          <p>{contact.github || 'github.com/portfolio'}</p>
        </div>
      </div>
    </section>
  );
}
