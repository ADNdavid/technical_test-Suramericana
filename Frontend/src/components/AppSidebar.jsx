import { useState } from "react";
import { Home, User, Briefcase, Mail, Sparkles, Menu, ShoppingCart } from "lucide-react";
import styles from "./AppSidebar.module.css";

const items = [
  { title: "Home", url: "#", icon: Home },
  { title: "About me", url: "#about", icon: User },
  { title: "Projects", url: "#projects", icon: Briefcase },
  { title: "Products", url: "#products", icon: ShoppingCart },
  { title: "Contact", url: "#contact", icon: Mail },
];

export default function AppSidebar() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button
        className={styles.mobileToggle}
        onClick={() => setOpen((v) => !v)}
        aria-label="Open menu"
      >
        <Menu size={18} />
      </button>
      <aside className={`${styles.sidebar} ${open ? styles.open : ""}`}>
        <div className={styles.header}>
          <div className={styles.logo}>
            <Sparkles size={16} />
          </div>
          <span className={styles.brand}>Portfolio</span>
        </div>
        <nav className={styles.nav}>
          <p className={styles.label}>Navigation</p>
          {items.map((it) => (
            <a
              key={it.title}
              href={it.url}
              className={styles.link}
              onClick={() => setOpen(false)}
            >
              <it.icon size={16} />
              <span>{it.title}</span>
            </a>
          ))}
        </nav>
      </aside>
      {open && <div className={styles.backdrop} onClick={() => setOpen(false)} />}
    </>
  );
}
