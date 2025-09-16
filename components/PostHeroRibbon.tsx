import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ChevronUp, ChevronDown } from 'lucide-react';
import { siteContent } from '../data/content';

export function PostHeroRibbon() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const startYRef = useRef(0);
  const startIndexRef = useRef(0);

  const facts = siteContent.home.hero.quick_facts;

  useEffect(() => {
    if (isHovered || isDragging) return;

    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % facts.length);
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered, isDragging, facts.length]);

  const handlePrevious = () => {
    setCurrentIndex((prev) => (prev - 1 + facts.length) % facts.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % facts.length);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowUp') {
      e.preventDefault();
      handlePrevious();
    } else if (e.key === 'ArrowDown') {
      e.preventDefault();
      handleNext();
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    startYRef.current = e.clientY;
    startIndexRef.current = currentIndex;
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    
    const deltaY = e.clientY - startYRef.current;
    const threshold = 50;
    
    if (Math.abs(deltaY) > threshold) {
      const direction = deltaY > 0 ? 1 : -1;
      const newIndex = (startIndexRef.current + direction + facts.length) % facts.length;
      
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
        startYRef.current = e.clientY;
        startIndexRef.current = newIndex;
      }
    }
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    startYRef.current = e.touches[0].clientY;
    startIndexRef.current = currentIndex;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging) return;
    
    const deltaY = e.touches[0].clientY - startYRef.current;
    const threshold = 50;
    
    if (Math.abs(deltaY) > threshold) {
      const direction = deltaY > 0 ? 1 : -1;
      const newIndex = (startIndexRef.current + direction + facts.length) % facts.length;
      
      if (newIndex !== currentIndex) {
        setCurrentIndex(newIndex);
        startYRef.current = e.touches[0].clientY;
        startIndexRef.current = newIndex;
      }
    }
  };

  const handleTouchEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleGlobalMouseMove = (e: MouseEvent) => {
      if (isDragging) {
        const deltaY = e.clientY - startYRef.current;
        const threshold = 50;
        
        if (Math.abs(deltaY) > threshold) {
          const direction = deltaY > 0 ? 1 : -1;
          const newIndex = (startIndexRef.current + direction + facts.length) % facts.length;
          
          if (newIndex !== currentIndex) {
            setCurrentIndex(newIndex);
            startYRef.current = e.clientY;
            startIndexRef.current = newIndex;
          }
        }
      }
    };

    const handleGlobalMouseUp = () => {
      setIsDragging(false);
    };

    if (isDragging) {
      document.addEventListener('mousemove', handleGlobalMouseMove);
      document.addEventListener('mouseup', handleGlobalMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleGlobalMouseMove);
      document.removeEventListener('mouseup', handleGlobalMouseUp);
    };
  }, [isDragging, currentIndex, facts.length]);

  return (
    <div className="fixed right-8 top-1/2 transform -translate-y-1/2 z-40 hidden lg:block">
      <div
        ref={containerRef}
        className="bg-background/80 backdrop-blur-md border border-border rounded-lg p-4 w-80 cursor-grab active:cursor-grabbing select-none"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onKeyDown={handleKeyDown}
        tabIndex={0}
        role="region"
        aria-label="Quick facts carousel"
        aria-live="polite"
      >
        <div className="flex items-center justify-between mb-3">
          <span className="text-xs text-muted-foreground uppercase tracking-wide">
            Quick Facts
          </span>
          <div className="flex items-center space-x-1">
            <button
              onClick={handlePrevious}
              className="p-1 hover:bg-muted rounded transition-colors"
              aria-label="Previous fact"
            >
              <ChevronUp className="h-3 w-3" />
            </button>
            <button
              onClick={handleNext}
              className="p-1 hover:bg-muted rounded transition-colors"
              aria-label="Next fact"
            >
              <ChevronDown className="h-3 w-3" />
            </button>
          </div>
        </div>

        <div className="relative h-16 overflow-hidden">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0 flex items-center"
          >
            <p className="text-sm text-foreground leading-relaxed">
              {facts[currentIndex]}
            </p>
          </motion.div>
        </div>

        <div className="flex items-center justify-center space-x-1 mt-3">
          {facts.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentIndex(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex ? 'bg-[#00C6FF]' : 'bg-muted'
              }`}
              aria-label={`Go to fact ${index + 1}`}
            />
          ))}
        </div>

        <div className="text-xs text-muted-foreground text-center mt-2">
          {isHovered ? 'Click dots or use ↑↓ keys' : 'Drag or hover to control'}
        </div>
      </div>
    </div>
  );
}