import { Route, Routes } from 'react-router-dom';
import MainLayout from './app/layouts/MainLayout';
import { PortfolioSection } from './features/portfolio/PortfolioSection';
import { AboutSection } from './features/about/AboutSection';
import { SkillsSection } from './features/skills/SkillsSection';
import { ProjectsSection } from './features/projects/ProjectsSection';
import { ContactSection } from './features/contact/ContactSection';
import ErrorBoundary from './shared/ui/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <MainLayout>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <PortfolioSection />
                <AboutSection />
                <SkillsSection />
                <ProjectsSection />
                <ContactSection />
              </>
            }
          />
        </Routes>
      </MainLayout>
    </ErrorBoundary>
  );
}

export default App;
