import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Music } from 'lucide-react';
import { Button } from './ui/button';

interface AudioTooltipProps {
  isVisible: boolean;
  onClose: () => void;
}

export function AudioTooltip({ isVisible, onClose }: AudioTooltipProps) {
  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, y: -10, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.95 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="absolute top-full right-0 mt-2 w-80 bg-card border border-border rounded-lg shadow-xl p-4 z-50"
          style={{ transform: 'translateX(0)' }}
        >
          {/* Arrow pointing up */}
          <div className="absolute -top-2 right-4 w-4 h-4 bg-card border-l border-t border-border rotate-45"></div>
          
          <div className="flex items-start gap-3">
            <div className="flex-shrink-0 w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center mt-0.5">
              <Music className="w-4 h-4 text-accent" />
            </div>
            
            <div className="flex-1 space-y-2">
              <h4 className="font-semibold text-foreground text-sm">
                Musical Experience
              </h4>
              <p className="text-xs text-muted-foreground leading-relaxed">
                You're listening to carefully selected classical Indian music that reflects my cultural heritage. 
                You can mute the audio anytime using this button if you prefer a quiet experience.
              </p>
              
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs text-muted-foreground font-medium">
                  Raga: Gujri Todi by Bade Ghulam Ali Khan
                </span>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={onClose}
                  className="h-6 w-6 p-0 hover:bg-muted"
                >
                  <X className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}