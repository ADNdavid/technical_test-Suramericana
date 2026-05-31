import './MainLayout.css';

export default function MainLayout({ children }) {
  return (
    <div className="app-shell">
      <header className="app-header">
        <div className="brand">Pixel Portfolio</div>
        <nav className="site-nav" aria-label="Primary navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>
      <main className="app-main">{children}</main>
      <footer className="app-footer">Built for the Strapi portfolio showcase.</footer>
    </div>
  );
}
