import { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { Moon, Sun, Volume2, VolumeX, Download } from 'lucide-react';
import { AudioTooltip } from './AudioTooltip';

interface HeaderProps {
  isDark: boolean;
  onThemeToggle: () => void;
  isAudioMuted: boolean;
  onAudioToggle: () => void;
  onShowCVModal: () => void;
}

export function Header({ isDark, onThemeToggle, isAudioMuted, onAudioToggle, onShowCVModal }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showAudioTooltip, setShowAudioTooltip] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    // Show audio tooltip for first-time visitors
    const hasSeenAudioTooltip = localStorage.getItem('hasSeenAudioTooltip');
    if (!hasSeenAudioTooltip) {
      // Show tooltip after a short delay to let the page load
      setTimeout(() => {
        setShowAudioTooltip(true);
      }, 2000);
    }
  }, []);

  const handleCloseAudioTooltip = () => {
    setShowAudioTooltip(false);
    localStorage.setItem('hasSeenAudioTooltip', 'true');
  };

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCVClick = () => {
    // Scroll to contact first, then show CV modal
    const contactSection = document.querySelector('#contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
      // Small delay to let scroll complete, then show modal
      setTimeout(() => {
        onShowCVModal();
      }, 500);
    }
  };

  const navItems = [
    { label: 'Home', href: '#home' },
    { label: 'About Me', href: '#about' },
    { label: 'My Creds', href: '#creds' },
    { label: 'My Gigs', href: '#gigs' },
    { label: 'Ping Me', href: '#contact' },
  ];

  return (
    <header 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled 
          ? 'bg-background/80 backdrop-blur-md border-b border-border' 
          : 'bg-transparent'
      }`}
    >
      <nav className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-8">
            <button
              onClick={() => scrollToSection('#home')}
              className="text-lg font-bold text-foreground hover:text-accent transition-colors"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              SK
            </button>
            
            <div className="hidden md:flex items-center space-x-6">
              {navItems.map((item) => (
                <button
                  key={item.href}
                  onClick={() => scrollToSection(item.href)}
                  className="text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center space-x-3">
            <div className="relative">
              <Button
                variant="ghost"
                size="sm"
                onClick={onAudioToggle}
                className="p-2"
                aria-label="Toggle ambient audio"
              >
                {isAudioMuted ? (
                  <VolumeX className="h-4 w-4" />
                ) : (
                  <Volume2 className="h-4 w-4" />
                )}
              </Button>
              
              <AudioTooltip 
                isVisible={showAudioTooltip} 
                onClose={handleCloseAudioTooltip} 
              />
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              onClick={onThemeToggle}
              className="p-2"
              aria-label="Toggle theme"
            >
              {isDark ? (
                <Sun className="h-4 w-4" />
              ) : (
                <Moon className="h-4 w-4" />
              )}
            </Button>

            <Button
              variant="outline"
              size="sm"
              onClick={handleCVClick}
              className="border-accent text-accent hover:bg-accent hover:text-black flex items-center space-x-2"
            >
              <Download className="h-3 w-3" />
              <span>Download CV</span>
            </Button>
          </div>
        </div>
      </nav>
    </header>
  );
}