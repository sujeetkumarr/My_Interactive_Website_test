import { useEffect, useRef, useState } from 'react';

interface LocalAudioPlayerProps {
  isAudioMuted: boolean;
  onAudioStatusChange?: (isPlaying: boolean) => void;
}

// List of audio files in the assets/audio folder
// Update this array when you add new audio files
const AUDIO_TRACKS = [
  // Add your audio files here, for example:
  // '/assets/audio/classical-track-1.mp3',
  // '/assets/audio/thumri-performance.mp3', 
  // '/assets/audio/ambient-music.mp3',
];

// Auto-detect function (placeholder for future enhancement)
const getAvailableAudioTracks = async (): Promise<string[]> => {
  // For now, return the manually defined list
  // In the future, this could scan the assets/audio directory
  return AUDIO_TRACKS;
};

export function LocalAudioPlayer({ isAudioMuted, onAudioStatusChange }: LocalAudioPlayerProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);

  // Initialize audio
  useEffect(() => {
    const initializeAudio = async () => {
      const tracks = await getAvailableAudioTracks();
      
      if (tracks.length === 0) {
        console.log('🎵 No audio tracks available in /assets/audio/');
        console.log('📁 Please upload MP3 files to /assets/audio/ folder');
        return;
      }
      
      console.log('🎵 Found audio tracks:', tracks);
    };
    
    initializeAudio();
    
    if (AUDIO_TRACKS.length === 0) {
      console.log('🎵 No audio tracks configured yet');
      console.log('📁 Add your MP3 files to /assets/audio/ and update AUDIO_TRACKS array');
      return;
    }

    // Create audio element
    const audio = new Audio();
    audio.volume = 0.4; // 40% volume
    audio.loop = false; // We'll handle looping manually for track switching
    audio.preload = 'auto';
    
    // Set initial track (random)
    const randomIndex = Math.floor(Math.random() * AUDIO_TRACKS.length);
    setCurrentTrackIndex(randomIndex);
    audio.src = AUDIO_TRACKS[randomIndex];
    
    audioRef.current = audio;

    // Event listeners
    const handleCanPlay = () => {
      console.log('🎵 Audio ready to play:', AUDIO_TRACKS[currentTrackIndex]);
      if (!isAudioMuted) {
        audio.play().catch(console.error);
      }
    };

    const handlePlay = () => {
      console.log('🎵 Audio started playing');
      setIsPlaying(true);
      onAudioStatusChange?.(true);
    };

    const handlePause = () => {
      console.log('⏸️ Audio paused');
      setIsPlaying(false);
      onAudioStatusChange?.(false);
    };

    const handleEnded = () => {
      console.log('🔄 Track ended, switching to next...');
      // Play next random track
      const nextIndex = Math.floor(Math.random() * AUDIO_TRACKS.length);
      setCurrentTrackIndex(nextIndex);
      audio.src = AUDIO_TRACKS[nextIndex];
      if (!isAudioMuted) {
        audio.play().catch(console.error);
      }
    };

    const handleError = (e: Event) => {
      console.error('❌ Audio error:', e);
    };

    audio.addEventListener('canplay', handleCanPlay);
    audio.addEventListener('play', handlePlay);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('error', handleError);

    return () => {
      audio.removeEventListener('canplay', handleCanPlay);
      audio.removeEventListener('play', handlePlay);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('error', handleError);
      audio.pause();
      audio.src = '';
    };
  }, []);

  // Handle mute/unmute
  useEffect(() => {
    if (!audioRef.current) return;

    if (isAudioMuted) {
      audioRef.current.pause();
      console.log('🔇 Audio muted');
    } else {
      audioRef.current.play().catch((error) => {
        console.log('🔇 Audio play prevented (user interaction required):', error.message);
      });
      console.log('🎵 Audio unmuted');
    }
  }, [isAudioMuted]);

  // Manual play function for user interaction
  const forcePlay = () => {
    if (audioRef.current && !isAudioMuted) {
      audioRef.current.play().catch(console.error);
    }
  };

  // Expose forcePlay method globally for debugging
  useEffect(() => {
    (window as any).__forceAudioPlay = forcePlay;
    return () => {
      delete (window as any).__forceAudioPlay;
    };
  }, [isAudioMuted]);

  // Don't render anything - this is an invisible audio player
  return null;
}