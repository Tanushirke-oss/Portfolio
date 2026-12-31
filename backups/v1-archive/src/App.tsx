import { useState } from 'react';
import { MotionConfig } from 'framer-motion';

import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { AboutSection } from './components/AboutSection';
import { SkillsSection } from './components/SkillsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ExplorationSection } from './components/ExplorationSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SectionIndex } from './components/SectionIndex';
import { TerminalOverlay } from './components/TerminalOverlay';

export function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-charcoal text-ivory overflow-x-clip">
        <div className="archive-grain" aria-hidden="true" />

        <Navbar />
        <SectionIndex />

        <main>
          <HeroSection />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <ExplorationSection />
          <ContactSection />
        </main>

        <Footer onOpenTerminal={() => setTerminalOpen(true)} />
        <TerminalOverlay
          open={terminalOpen}
          onOpen={() => setTerminalOpen(true)}
          onClose={() => setTerminalOpen(false)}
        />
      </div>
    </MotionConfig>
  );
}

export default App;
