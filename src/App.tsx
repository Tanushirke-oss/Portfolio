
import { MotionConfig } from 'framer-motion';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExplorationSection } from './components/ExplorationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { TerminalOverlay } from './components/TerminalOverlay';

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-obsidian text-ivory overflow-x-clip">
        <div className="subtle-grain" aria-hidden="true" />

        <Navbar />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExplorationSection />
          <ContactSection />
        </main>

        <Footer />
        <TerminalOverlay />
      </div>
    </MotionConfig>
  );
}

export default App;
