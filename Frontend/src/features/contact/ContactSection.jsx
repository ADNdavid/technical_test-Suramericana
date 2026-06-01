import { useQuery } from "@tanstack/react-query";
import { fetchContact } from "../../shared/api/contactApi";
import { LoadingSkeleton } from "../../shared/ui/LoadingSkeleton";
import { SectionTitle } from "../../shared/ui/SectionTitle";
import { Mail, Calendar } from "lucide-react";
import styles from "./ContactSection.module.css";

export default function ContactSection() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["contact"],
    queryFn: fetchContact,
  });
  const contact = data?.data?.attributes || data?.attributes || {};
  if (isLoading) {
    return (
      <LoadingSkeleton
        label="Loading contact info..."
        className={styles.section}
      />
    );
  }

  if (isError) {
    return (
      <div className={styles.error}>
        {error?.friendlyMessage || "Unable to load contact information."}
      </div>
    );
  }

  return (
    <section id="contact" className={styles.section}>
      <div>
        <h2 className={styles.title}>Shall we work together?</h2>
        <p className={styles.text}>
          Tell me about your project. I'll reply as soon as possible.
        </p>
      </div>
      <div className={styles.actions}>
        <a className={styles.btnPrimary} href="mailto:{contact.email}">
          <Mail size={16} />
          <span>{contact.email}</span>
        </a>
        <a className={styles.btnGhost} href="#">
          <Calendar size={16} />
          <span>Schedule a meeting</span>
        </a>
      </div>
    </section>
  );
}
