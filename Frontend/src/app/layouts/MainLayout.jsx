import { ArrowRight, Github, Linkedin } from "lucide-react";
import AppSidebar from "@/components/AppSidebar";

import PortfolioSection from "@/features/portfolio/PortfolioSection";
import SkillsSection from "@/features/skills/SkillsSection";
import ProjectsSection from "@/features/projects/ProjectsSection";
import AboutSection from "@/features/about/AboutSection";
import ContactSection from "@/features/contact/ContactSection";
import ProductsSection from "@/features/products/ProductsSection";

import styles from "./MainLayout.module.css";

export default function MainLayout() {
  return (
    <div className={styles.shell}>
      <AppSidebar />
      <div className={styles.main}>
        <header className={styles.header}>
          <div className={styles.headerLeft}>
            <span className={styles.crumb}>/ Index</span>
          </div>
          <div className={styles.headerRight}>
            <a className={styles.iconBtn} href="https://github.com/ADNdavid" aria-label="GitHub">
              <Github size={16} />
            </a>
            <a className={styles.iconBtn} href="https://linkedin.com/in/adndavid/" aria-label="LinkedIn">
              <Linkedin size={16} />
            </a>
            <a className={styles.cta} href="#contact">
              Contact <ArrowRight size={14} />
            </a>
          </div>
        </header>

        <main className={styles.content}>
          <div className={styles.inner}>
            <PortfolioSection />
            <SkillsSection />
            <ProjectsSection />
            <ProductsSection></ProductsSection>
            <div className={styles.about}>
              <AboutSection />
              <ContactSection />
            </div>
            <footer className={styles.footer}>
              © {new Date().getFullYear()} Portfolio. By Anderson Sepulveda.
            </footer>
          </div>
        </main>
      </div>
    </div>
  );
}
