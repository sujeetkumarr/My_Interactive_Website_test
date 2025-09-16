import { useState, useEffect } from 'react';
import { Toaster } from 'sonner';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ScrollVelocitySection } from './components/ScrollVelocitySection';
import { About } from './components/About';
import { Testimonials } from './components/Testimonials';
import { Education } from './components/Education';
import { Experience } from './components/Experience';
import { Skills } from './components/Skills';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { CVModal } from './components/CVModal';
import { LocalAudioPlayer } from './components/LocalAudioPlayer';

export default function App() {
  const [isDark, setIsDark] = useState(true); // Default to dark theme
  const [showCVModal, setShowCVModal] = useState(false);
  const [isAudioMuted, setIsAudioMuted] = useState(false); // Default ON - playing by default

  useEffect(() => {
    // Set dark theme as default
    document.documentElement.classList.add('dark');
    
    // Load audio preference from localStorage
    const savedAudioPref = localStorage.getItem('audioMuted');
    const shouldMute = savedAudioPref ? JSON.parse(savedAudioPref) : false;
    setIsAudioMuted(shouldMute);
  }, []);

  const toggleTheme = () => {
    setIsDark(!isDark);
    document.documentElement.classList.toggle('dark');
  };

  const toggleAudio = () => {
    const newMutedState = !isAudioMuted;
    console.log(`🔄 Toggling audio: ${isAudioMuted ? 'MUTED' : 'PLAYING'} → ${newMutedState ? 'MUTED' : 'PLAYING'}`);
    
    setIsAudioMuted(newMutedState);
    localStorage.setItem('audioMuted', newMutedState.toString());

    // If unmuting and user interaction is needed, try to force play
    if (!newMutedState && (window as any).__forceAudioPlay) {
      (window as any).__forceAudioPlay();
    }
  };

  const scrollToContact = () => {
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleShowCVModal = () => {
    setShowCVModal(true);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Local Audio Player - Background Music */}
      <LocalAudioPlayer isAudioMuted={isAudioMuted} />

      <Header 
        isDark={isDark} 
        onThemeToggle={toggleTheme}
        isAudioMuted={isAudioMuted}
        onAudioToggle={toggleAudio}
        onShowCVModal={handleShowCVModal}
      />
      
      <main>
        <Hero 
          onScrollToContact={scrollToContact}
          onShowCVModal={handleShowCVModal}
          isDark={isDark}
        />

        <ScrollVelocitySection />

        <About />
        <Testimonials />
        <Education />
        <Experience />
        <Skills />
        <Contact onShowCVModal={handleShowCVModal} />
      </main>
      
      <Footer />

      <CVModal 
        isOpen={showCVModal} 
        onClose={() => setShowCVModal(false)} 
      />

      <Toaster 
        position="bottom-right"
        theme={isDark ? 'dark' : 'light'}
        richColors
      />
    </div>
  );
}