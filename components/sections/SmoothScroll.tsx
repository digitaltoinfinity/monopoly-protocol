'use client';
import { createContext, useContext, useEffect, useState, useRef } from 'react';
import Lenis from 'lenis';

// 1. Context
const LenisContext = createContext<Lenis | null>(null);

// 2. Hook
export const useLenis = () => useContext(LenisContext);

export default function SmoothScroll({ children }: { children: React.ReactNode }) {
  const [lenis, setLenis] = useState<Lenis | null>(null);
  const isScrolling = useRef(false); // Debounce flag

  useEffect(() => {
    // A. Initialize Lenis
    const newLenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // Exponential ease
      smoothWheel: true,
      touchMultiplier: 0, // Disable native touch scrolling to handle it manually (optional, usually safer to leave native for touch)
    });

    setLenis(newLenis);

    // B. The "One Scroll = One Section" Logic
    const handleWheel = (e: WheelEvent) => {
      // 1. If Lenis is stopped (by Problem.tsx), IGNORE input completely.
      //    We also check 'isScrolling' to prevent double-firing during animation.
      if (newLenis.isStopped || isScrolling.current) {
        e.preventDefault();
        return;
      }

      // 2. Detect Direction
      // e.deltaY > 0 means Scrolling DOWN
      // e.deltaY < 0 means Scrolling UP
      const direction = Math.sign(e.deltaY);
      
      // 3. Small threshold to ignore tiny trackpad jitters
      if (Math.abs(e.deltaY) < 10) return;

      e.preventDefault(); // Stop default browser scroll
      
      isScrolling.current = true;

      // 4. Calculate Target "Page"
      // We assume the page is built in 100vh increments (which your design is).
      const vh = window.innerHeight;
      const currentScroll = newLenis.scroll;
      
      // Find which "page" we are currently nearest to
      const currentPage = Math.round(currentScroll / vh);
      
      // Target is simply Next or Prev Page
      const targetPage = currentPage + direction;
      const targetScroll = targetPage * vh;

      // 5. Execute Controlled Scroll
      // We clamp targetScroll to not go below 0
      if (targetScroll >= 0) {
        newLenis.scrollTo(targetScroll, {
          duration: 1.5,
          lock: true, // Force lock during animation so user can't interrupt
          onComplete: () => {
             // 6. Release Lock after animation finishes
             isScrolling.current = false;
          }
        });
      } else {
        isScrolling.current = false;
      }
    };

    // C. Add Event Listeners
    // 'passive: false' is REQUIRED to use e.preventDefault()
    window.addEventListener('wheel', handleWheel, { passive: false });
    
    function raf(time: number) {
      newLenis.raf(time);
      requestAnimationFrame(raf);
    }
    requestAnimationFrame(raf);

    return () => {
      window.removeEventListener('wheel', handleWheel);
      newLenis.destroy();
    };
  }, []);

  return (
    <LenisContext.Provider value={lenis}>
      {children}
    </LenisContext.Provider>
  );
}