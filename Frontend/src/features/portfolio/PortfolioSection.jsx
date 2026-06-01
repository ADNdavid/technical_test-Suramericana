import { useQuery } from "@tanstack/react-query";
import { fetchPortfolio } from "../../shared/api/portfolioApi";
import { LoadingSkeleton } from "../../shared/ui/LoadingSkeleton";
import { ArrowRight } from "lucide-react";
import styles from "./PortfolioSection.module.css";
import heroPortrait from "@/assets/hero-portrait.jpg";

export default function PortfolioSection() {
  const { data, isLoading, isError, error } = useQuery({
    queryKey: ["portfolio"],
    queryFn: fetchPortfolio,
  });
  const portfolio = data?.data?.attributes || data?.attributes || {};
  if (isLoading) {
    return (
      <LoadingSkeleton
        label="Loading portfolio..."
        className={styles.section}
      />
    );
  }

  if (isError) {
    return (
      <div className={styles.error}>
        {error?.friendlyMessage || "Unable to load portfolio."}
      </div>
    );
  }
  return (
    <section className={styles.section}>
      <div>
        <span className={styles.badge}>
          <span className={styles.dot} />
          Available to build solutions
        </span>
        <h1 className={styles.title}>
          {portfolio.name}{" "}
          <span className={styles.gradient}>{portfolio.profession}</span>
        </h1>
        <p className={styles.subtitle}>{portfolio.shortDescription}</p>
        <div className={styles.ctas}>
          <a className={styles.btnPrimary} href="#projects">
            See projects
            <ArrowRight size={16} />
          </a>
          <a className={styles.btnOutline} href="#">
            Download CV
          </a>
        </div>
      </div>
      <div className={styles.visual}>
        <div className={styles.glow} />
        <img
          className={styles.image}
          src={heroPortrait}
          alt="Retrato del autor"
          width={1024}
          height={1024}
        />
      </div>
    </section>
  );
}
