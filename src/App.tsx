import { useCallback, useState } from 'react';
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
import { SplashScreen } from './components/SplashScreen';
import { scrollToTop } from './utils/scroll';

export function App() {
  const [terminalOpen, setTerminalOpen] = useState(false);
  const [showSplash, setShowSplash] = useState(true);

  const handleSplashComplete = useCallback(() => {
    setShowSplash(false);
  }, []);

  const handleReplayIntro = useCallback(() => {
    scrollToTop();
    setShowSplash(true);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-sand text-kajal overflow-x-clip">
        <div className="khadi-grain" aria-hidden="true" />

        <SplashScreen visible={showSplash} onComplete={handleSplashComplete} />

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

        <Footer
          onOpenTerminal={() => setTerminalOpen(true)}
          onReplayIntro={handleReplayIntro}
        />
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
