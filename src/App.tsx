import { useCallback, useState } from 'react';
import { MotionConfig } from 'motion/react';
import { AboutSection } from './components/AboutSection';
import { ContactSection } from './components/ContactSection';
import { BackToTop, Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero, type LightboxImage } from './components/Hero';
import { Lightbox } from './components/Lightbox';
import { ProcessSection } from './components/ProcessSection';
import { SkillsSection } from './components/SkillsSection';
import { WorkSection } from './components/WorkSection';
import { useTheme } from './hooks/useTheme';

export function App() {
  const { theme, toggleTheme } = useTheme();
  const [lightboxImage, setLightboxImage] = useState<LightboxImage | null>(null);

  const handleOpenImage = useCallback((image: LightboxImage) => {
    setLightboxImage(image);
  }, []);

  const handleCloseImage = useCallback(() => {
    setLightboxImage(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <a href="#work" className="skip-link">
        Skip to work
      </a>

      <div id="top" className="min-h-dvh bg-[var(--bg)] text-[var(--ink)]">
        <Header theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero onOpenImage={handleOpenImage} />
          <WorkSection onOpenImage={handleOpenImage} />
          <SkillsSection />
          <ProcessSection />
          <AboutSection />
          <ContactSection />
        </main>

        <Footer />
        <BackToTop />
        <Lightbox image={lightboxImage} onClose={handleCloseImage} />
      </div>
    </MotionConfig>
  );
}

export default App;
