'use client';
import { createContext, useContext, useEffect, useRef, useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';

interface AudioContextType {
  playHover: () => void;
  playClick: () => void;
  startAmbience: () => void;
  isMuted: boolean;
  toggleMute: () => void;
}

const AudioContext = createContext<AudioContextType | null>(null);

export const useAudio = () => useContext(AudioContext);

export default function AudioManager({ children }: { children: React.ReactNode }) {
  const [isMuted, setIsMuted] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);

  // REFS
  const ambienceRef = useRef<HTMLAudioElement | null>(null);
  const hoverRef = useRef<HTMLAudioElement | null>(null);
  const clickRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // 1. SETUP AUDIO
    ambienceRef.current = new Audio('/audio/ambience.mp3');
    ambienceRef.current.loop = true;
    ambienceRef.current.volume = 0.5;

    hoverRef.current = new Audio('/audio/hover.mp3');
    hoverRef.current.volume = 0.2;

    clickRef.current = new Audio('/audio/click.mp3');
    clickRef.current.volume = 0.6;

    console.log("🔊 Global Audio System Active");

    // ------------------------------------------------------------
    // GLOBAL EVENT LISTENERS (The "God Mode" Logic)
    // ------------------------------------------------------------
    
    const handleGlobalClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Check if we clicked a button, link, or something clickable
      const interactive = target.closest('button, a, input[type="submit"], [role="button"]');
      
      if (interactive) {
        // Play sound if not muted
        if (!isMuted && clickRef.current) {
           clickRef.current.currentTime = 0;
           clickRef.current.play().catch(() => {});
        }
      }
    };

    const handleGlobalHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const interactive = target.closest('button, a, input[type="submit"], [role="button"]');

      // Only play if we are ENTERING the element (not moving around inside it)
      if (interactive) {
         const related = e.relatedTarget as HTMLElement;
         // If we came from outside the button, play sound
         if (!interactive.contains(related)) {
            if (!isMuted && hoverRef.current) {
               hoverRef.current.currentTime = 0;
               hoverRef.current.play().catch(() => {});
            }
         }
      }
    };

    // ATTACH LISTENERS
    window.addEventListener('click', handleGlobalClick);
    window.addEventListener('mouseover', handleGlobalHover);

    return () => {
      ambienceRef.current?.pause();
      window.removeEventListener('click', handleGlobalClick);
      window.removeEventListener('mouseover', handleGlobalHover);
    };
  }, [isMuted]); // Re-bind if mute state changes to ensure logic captures it

  // MUTE LOGIC
  useEffect(() => {
    if (ambienceRef.current) ambienceRef.current.muted = isMuted;
    if (hoverRef.current) hoverRef.current.muted = isMuted;
    if (clickRef.current) clickRef.current.muted = isMuted;
  }, [isMuted]);

  const startAmbience = () => {
    if (!hasInteracted && ambienceRef.current) {
      ambienceRef.current.play().catch(e => console.log("Autoplay blocked", e));
      setHasInteracted(true);
    }
  };

  // Expose manual functions just in case, but Global Listener handles most
  const playHover = () => { if (!isMuted && hoverRef.current) hoverRef.current.play().catch(() => {}); };
  const playClick = () => { if (!isMuted && clickRef.current) clickRef.current.play().catch(() => {}); };
  const toggleMute = () => setIsMuted(!isMuted);

  return (
    <AudioContext.Provider value={{ playHover, playClick, startAmbience, isMuted, toggleMute }}>
      {children}
      <button 
        onClick={(e) => { e.stopPropagation(); toggleMute(); }} // Stop prop to prevent double click sound on mute button itself
        className="fixed bottom-8 right-8 z-[100] p-3 rounded-full bg-black/50 border border-white/10 text-white/50 hover:text-white hover:bg-white/10 transition-all backdrop-blur-md"
      >
        {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
      </button>
    </AudioContext.Provider>
  );
}