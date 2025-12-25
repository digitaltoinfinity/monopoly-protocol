'use client';
import { useEffect, useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';

export default function CustomCursor() {
  const [isHovering, setIsHovering] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  // 1. Mouse Position
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // 2. SNAPPY PHYSICS (Reduced Lag)
  // High stiffness + Low mass = Stays very close to the cursor
  const springConfig = { damping: 30, stiffness: 800, mass: 0.1 };
  const smoothX = useSpring(mouseX, springConfig);
  const smoothY = useSpring(mouseY, springConfig);

  useEffect(() => {
    const moveCursor = (e: MouseEvent) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      if (!isVisible) setIsVisible(true);
    };

    const handleHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      // Detect interactive elements
      const isClickable = 
        target.tagName === 'BUTTON' || 
        target.tagName === 'A' || 
        target.tagName === 'INPUT' ||
        target.closest('button') || 
        target.closest('a') ||
        target.style.cursor === 'pointer';

      setIsHovering(!!isClickable);
    };

    window.addEventListener('mousemove', moveCursor);
    window.addEventListener('mouseover', handleHover);

    // NOTE: We REMOVED the logic that hides the default cursor.
    // The system cursor will remain visible for precision.

    return () => {
      window.removeEventListener('mousemove', moveCursor);
      window.removeEventListener('mouseover', handleHover);
    };
  }, [mouseX, mouseY, isVisible]);

  if (!isVisible) return null;

  return (
    <>
      {/* 1. THE FLASHLIGHT (Background Glow) */}
      <motion.div 
        className="fixed top-0 left-0 pointer-events-none z-[40] mix-blend-screen"
        style={{ 
          x: smoothX, 
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%" 
        }}
      >
        <div className="w-[500px] h-[500px] bg-[radial-gradient(circle,rgba(245,158,11,0.06)_0%,rgba(0,0,0,0)_50%)]" />
      </motion.div>

      {/* 2. THE SCANNER BRACKETS (HUD Overlay) */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[50]"
        style={{ 
          x: smoothX, 
          y: smoothY,
          translateX: "-50%",
          translateY: "-50%" 
        }}
      >
        <motion.div
          animate={{
            scale: isHovering ? 1.4 : 1, // Expands when hovering a button
            rotate: isHovering ? 0 : 0,  // Stays stable
            opacity: isHovering ? 1 : 0.5 // Dims slightly when not hovering
          }}
          transition={{ duration: 0.15 }} // Fast transition
          className="w-12 h-12 border border-white/20 relative flex items-center justify-center rounded-lg"
        >
           {/* Tactical Corners */}
           <div className="absolute top-0 left-0 w-2 h-2 border-t-2 border-l-2 border-amber-500/80 rounded-tl-sm" />
           <div className="absolute top-0 right-0 w-2 h-2 border-t-2 border-r-2 border-amber-500/80 rounded-tr-sm" />
           <div className="absolute bottom-0 left-0 w-2 h-2 border-b-2 border-l-2 border-amber-500/80 rounded-bl-sm" />
           <div className="absolute bottom-0 right-0 w-2 h-2 border-b-2 border-r-2 border-amber-500/80 rounded-br-sm" />

           {/* Center Crosshair (Subtle guide for the system cursor) */}
           {!isHovering && (
             <div className="w-1 h-1 bg-white/50 rounded-full" />
           )}
        </motion.div>
      </motion.div>
    </>
  );
}