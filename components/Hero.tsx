import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { motion } from 'motion/react';
import { siteContent } from '../data/content';
import Dither from './Dither';

interface HeroProps {
  onScrollToContact: () => void;
  onShowCVModal: () => void;
  isDark: boolean;
}

export function Hero({ onScrollToContact, onShowCVModal, isDark }: HeroProps) {
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Check for reduced motion preference
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mediaQuery.matches);
    
    const handleChange = (e: MediaQueryListEvent) => {
      setPrefersReducedMotion(e.matches);
    };
    
    mediaQuery.addEventListener('change', handleChange);
    
    // Check if mobile device
    const isMobileDevice = window.matchMedia('(pointer: coarse)').matches || 
                          window.innerWidth < 768 ||
                          navigator.deviceMemory < 4;
    setIsMobile(isMobileDevice);
    
    return () => {
      mediaQuery.removeEventListener('change', handleChange);
    };
  }, []);

  const handlePrimaryCTA = () => {
    onScrollToContact();
  };

  const handleSecondaryCTA = () => {
    onScrollToContact();
    setTimeout(() => {
      onShowCVModal();
    }, 800);
  };

  // Dither wave colors based on theme
  const getDitherWaveColor = (): [number, number, number] => {
    if (isDark) {
      return [0.15, 0.4, 0.25]; // Dark theme: subtle green tint
    } else {
      return [0.8, 0.8, 0.9]; // Light theme: light grey
    }
  };

  const renderBackground = () => {
    if (isMobile) {
      // Mobile fallback: static gradient with noise
      return (
        <div 
          className="absolute inset-0 w-full h-full"
          style={{
            background: isDark 
              ? 'linear-gradient(135deg, #0a0a0a 0%, #111111 50%, #0a0a0a 100%)' 
              : 'linear-gradient(135deg, #ffffff 0%, #f5f5f5 50%, #ffffff 100%)',
            backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox="0 0 256 256" xmlns="http://www.w3.org/2000/svg"%3E%3Cfilter id="noiseFilter"%3E%3CfeTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="1" stitchTiles="stitch"/%3E%3C/filter%3E%3Crect width="100%25" height="100%25" filter="url(%23noiseFilter)" opacity="0.03"/%3E%3C/svg%3E")',
          }}
        />
      );
    }

    return (
      <div className="absolute inset-0 w-full h-full">
        <Dither
          waveColor={getDitherWaveColor()}
          disableAnimation={prefersReducedMotion}
          enableMouseInteraction={!prefersReducedMotion}
          mouseRadius={0.4}
          colorNum={6}
          waveAmplitude={0.4}
          waveFrequency={2.5}
          waveSpeed={0.03}
        />
      </div>
    );
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 grid-overlay">
      {/* Background - Dither or Mobile Fallback */}
      {renderBackground()}
      
      {/* Content */}
      <div className="relative z-10 container mx-auto px-6 py-24 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-5xl mx-auto"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="inline-block px-4 py-2 rounded-full bg-gradient-to-r from-accent/20 to-accent-secondary/20 border border-accent/30 mb-8"
          >
            <span className="text-sm font-mono text-accent font-medium">
              Hi, my name is
            </span>
          </motion.div>
          
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8, ease: "easeOut" }}
            className="text-5xl md:text-7xl lg:text-8xl xl:text-9xl font-black mb-4 relative"
            style={{ 
              fontFamily: 'Space Grotesk, sans-serif',
              background: 'linear-gradient(135deg, #ffffff 0%, #00ff88 50%, #8b5cf6 100%)',
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
              backgroundClip: 'text',
              letterSpacing: '-0.02em',
              lineHeight: '0.9'
            }}
          >
            {siteContent.home.hero.name}
            <motion.div
              className="absolute -inset-1 bg-gradient-to-r from-accent/20 via-accent-secondary/20 to-accent-tertiary/20 rounded-lg blur-xl"
              animate={{
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.h1>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-sm text-muted-foreground mb-8 font-mono tracking-wider"
          >
            <span className="text-accent-secondary">[</span>
            <span className="text-muted-foreground">but you can call me </span>
            <span className="text-accent font-medium">Sujeet</span>
            <span className="text-accent-secondary">]</span>
          </motion.p>
          
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="text-xl md:text-2xl lg:text-3xl text-foreground/90 mb-16 max-w-4xl mx-auto leading-tight font-light"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            {siteContent.home.hero.tagline}
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7 }}
            className="flex flex-col sm:flex-row gap-6 justify-center items-center"
          >
            <Button
              onClick={handlePrimaryCTA}
              className="bg-gradient-to-r from-accent to-accent/80 hover:from-accent/90 hover:to-accent/70 text-black px-10 py-4 text-lg font-semibold rounded-xl shadow-lg hover:shadow-accent/25 transition-all duration-300 hover:scale-105"
            >
              {siteContent.home.hero.primary_cta.label}
            </Button>
            
            <Button
              onClick={handleSecondaryCTA}
              variant="outline"
              className="border-2 border-accent-secondary text-accent-secondary hover:bg-accent-secondary hover:text-white px-10 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-accent-secondary/25"
            >
              {siteContent.home.hero.secondary_cta.label}
            </Button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}