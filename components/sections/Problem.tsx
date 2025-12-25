'use client';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { useLenis } from '@/components/sections/SmoothScroll';

export default function Problem() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { amount: 0.6, once: true }); 
  
  const [hasPlayed, setHasPlayed] = useState(false);
  const LOCK_DURATION = 4500; 
  
  const lenis = useLenis();

  useEffect(() => {
    if (isInView && !hasPlayed && lenis) {
      
      const target = containerRef.current;
      if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY;
          const offset = (window.innerHeight - target.clientHeight) / 2;

          lenis.scrollTo(top - offset, { 
            immediate: false, 
            duration: 1.2, 
            lock: true, 
            onComplete: () => {
               if (!hasPlayed) lenis.stop();
            }
          });
      }

      const timer = setTimeout(() => {
        lenis.start(); 
        setHasPlayed(true); 
      }, LOCK_DURATION);

      return () => {
        clearTimeout(timer);
        lenis.start(); 
      };
    }
  }, [isInView, hasPlayed, lenis]);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-luxury-black flex items-center justify-center overflow-hidden">
      
      {/* Progress Bar - Removed blur from exit animation */}
      <div className="fixed bottom-12 left-0 w-full flex justify-center z-[100] pointer-events-none">
        <AnimatePresence>
          {!hasPlayed && isInView && (
            <motion.div 
              key="progress-bar-container"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ 
                opacity: 0,
                y: 20,
                transition: { duration: 0.8, ease: "easeOut" } 
              }}
              className="relative w-64 h-1 bg-white/10 rounded-full overflow-hidden shadow-lg"
            >
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: LOCK_DURATION / 1000, ease: "linear" }}
                className="h-full bg-gradient-to-r from-amber-600 via-amber-400 to-amber-600 shadow-[0_0_15px_#f59e0b]"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* OPTIMIZED: Removed heavy blur effects, using simple gradient */}
      <div className="absolute inset-0 pointer-events-none">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[70vw] h-[70vw] bg-amber-900/5 rounded-full" style={{ filter: 'blur(60px)' }} />
         <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,0,0,0)_0%,#0a0a0a_90%)]" />
      </div>

      {isInView && (
        <div className="relative w-full max-w-6xl mx-auto px-6 text-center">
          
          {/* OPTIMIZED: Removed blur from animations */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ 
              opacity: [0, 1, 1, 0], 
              scale: [0.95, 1, 1, 0.9]
            }}
            transition={{ duration: 2.2, times: [0, 0.2, 0.8, 1], ease: "easeInOut" }}
            className="absolute inset-0 flex flex-col items-center justify-center z-10"
          >
            <h2 className="text-4xl md:text-6xl font-serif text-neutral-600 mb-6">
              The Standard Agency
            </h2>
            <div className="flex items-center gap-3 text-red-900/60 font-mono text-sm tracking-[0.3em] uppercase">
              <span className="w-2 h-2 bg-red-900 rounded-full animate-pulse" />
              Connection Weak
            </div>
          </motion.div>

          {/* OPTIMIZED: Removed blur from entrance */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ 
              opacity: 1, 
              scale: 1
            }}
            transition={{ delay: 2.2, duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-20 flex flex-col items-center justify-center"
          >
            {/* OPTIMIZED: Reduced backdrop blur */}
            <div className="relative p-12 md:p-20 border border-white/10 bg-neutral-900/40 rounded-2xl overflow-hidden group" style={{ backdropFilter: 'blur(8px)' }}>
              <div className="absolute -inset-[100%] bg-gradient-to-r from-transparent via-amber-500/10 to-transparent rotate-45 animate-shimmer pointer-events-none" />
              <div className="relative z-10">
                <motion.span 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 2.5, duration: 0.8 }}
                  className="inline-block py-1 px-3 border border-amber-500/30 rounded-full text-[10px] text-amber-500 tracking-widest uppercase mb-6 bg-black/50"
                >
                  Protocol Activated
                </motion.span>
                <h2 className="text-6xl md:text-9xl font-serif font-bold text-white mb-2 tracking-tighter leading-none">
                  <span className="block text-transparent bg-clip-text bg-gradient-to-b from-amber-100 via-amber-300 to-amber-600 drop-shadow-[0_0_30px_rgba(245,158,11,0.3)]">
                    TOTAL
                  </span>
                  <span className="block text-white mix-blend-overlay opacity-90 mt-[-5px] md:mt-[-15px]">
                    DOMINANCE
                  </span>
                </h2>
                <motion.p 
                   initial={{ opacity: 0 }}
                   animate={{ opacity: 1 }}
                   transition={{ delay: 3.2, duration: 1.5, ease: "easeOut" }}
                   className="text-lg md:text-2xl text-neutral-300 font-sans mt-8 max-w-lg mx-auto leading-relaxed"
                >
                  Most agencies sell you Ads. <br/>
                  <span className="text-white border-b border-amber-500 pb-1 shadow-[0_10px_20px_rgba(245,158,11,0.1)]">
                    We sell you the City.
                  </span>
                </motion.p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
}