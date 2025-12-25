'use client';
import { motion, useInView, AnimatePresence, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShieldCheck, Crosshair, Database } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useLenis } from '@/components/sections/SmoothScroll';

// --- UTILITY: DECRYPTING TEXT (OPTIMIZED) ---
const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%^&*()";

// 1. FASTER SPEED DEFAULT (30ms)
function DecryptText({ text, trigger, speed = 70 }: { text: string, trigger: boolean, speed?: number }) {
  const [displayText, setDisplayText] = useState(text);
  
  useEffect(() => {
    if (!trigger) return;
    
    let iterations = 0;
    const interval = setInterval(() => {
      setDisplayText(prev => 
        text.split("").map((letter, index) => {
          if (index < iterations) return text[index];
          return letters[Math.floor(Math.random() * letters.length)];
        }).join("")
      );
      
      if (iterations >= text.length) {
        clearInterval(interval);
      }
      
      // 2. FASTER RESOLVE RATE (Reveal every 2 frames instead of 3)
      iterations += 1 / 2; 
    }, speed);
    
    return () => clearInterval(interval);
  }, [trigger, text, speed]);

  // 3. CONSTANT STYLING (Removed conditional amber/mono classes)
  // Now it stays White & Sans-Serif (inherited from H3) the entire time.
  return <span>{displayText}</span>;
}

// --- INTERACTIVE TACTICAL CARD ---
function TacticalCard({ children, colorHex }: { children: React.ReactNode, colorHex: string }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const mouseX = useSpring(x, { stiffness: 150, damping: 15 });
  const mouseY = useSpring(y, { stiffness: 150, damping: 15 });
  
  const rotateX = useTransform(mouseY, [-0.5, 0.5], ["5deg", "-5deg"]);
  const rotateY = useTransform(mouseX, [-0.5, 0.5], ["-5deg", "5deg"]);

  const rectRef = useRef<DOMRect | null>(null);

  function onMouseEnter(e: React.MouseEvent) {
    rectRef.current = e.currentTarget.getBoundingClientRect();
  }

  function onMouseMove(e: React.MouseEvent) {
    if (!rectRef.current) return;
    const width = rectRef.current.width;
    const height = rectRef.current.height;
    const mouseX = e.clientX - rectRef.current.left;
    const mouseY = e.clientY - rectRef.current.top;
    
    x.set((mouseX / width) - 0.5);
    y.set((mouseY / height) - 0.5);
  }

  function onMouseLeave() {
    x.set(0);
    y.set(0);
    rectRef.current = null;
  }

  return (
    <motion.div
      onMouseEnter={onMouseEnter}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      whileHover={{ scale: 1.02, zIndex: 10 }}
      className="relative h-[320px] w-full perspective-1000 group will-change-transform"
    >
      <motion.div 
        className="absolute inset-0 rounded-xl blur-2xl opacity-0 group-hover:opacity-40 transition-opacity duration-500 -z-10"
        style={{ backgroundColor: colorHex }} 
      />
      <div className="relative h-full w-full bg-black rounded-xl overflow-hidden transform-style-3d border border-white/5 group-hover:border-white/20 transition-colors">
        {children}
      </div>
    </motion.div>
  );
}

// --- MAIN COMPONENT ---
export default function UnfairAdvantage() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // PREFERENCE LOCKED: 0.95
  const isInView = useInView(containerRef, { amount: 0.95, once: true });
  
  const [stage, setStage] = useState(0); 
  const [showProgressBar, setShowProgressBar] = useState(false);
  const hasStarted = useRef(false);
  const lenis = useLenis();

  // TIMING
  const CARD_1_DELAY = 500;
  const CARD_2_DELAY = 3500; 
  const CARD_3_DELAY = 6500; 
  const UNLOCK_DELAY = 9000; 

  useEffect(() => {
    if (isInView && !hasStarted.current && lenis) {
      hasStarted.current = true;
      setShowProgressBar(true);
      
      const target = containerRef.current;
      if (target) {
          const top = target.getBoundingClientRect().top + window.scrollY;
          const offset = (window.innerHeight - target.clientHeight) / 2;
          lenis.scrollTo(top - offset, { immediate: false, duration: 1.2, lock: true });
      }

      const t1 = setTimeout(() => setStage(1), CARD_1_DELAY);
      const t2 = setTimeout(() => setStage(2), CARD_2_DELAY);
      const t3 = setTimeout(() => setStage(3), CARD_3_DELAY);
      
      const t4 = setTimeout(() => {
        lenis.start(); 
        setShowProgressBar(false);
      }, UNLOCK_DELAY);

      return () => {
        clearTimeout(t1); clearTimeout(t2); clearTimeout(t3); clearTimeout(t4);
        lenis.start();
      };
    }
  }, [isInView, lenis]);

  return (
    <section ref={containerRef} className="relative h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px] [mask-image:radial-gradient(ellipse_at_center,black,transparent)] pointer-events-none will-change-transform" />

      {/* Progress Bar */}
      <AnimatePresence>
        {showProgressBar && (
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            className="absolute bottom-12 left-1/2 -translate-x-1/2 w-48 h-1 bg-white/10 rounded-full overflow-hidden"
          >
             <motion.div 
               initial={{ width: 0 }}
               animate={{ width: "100%" }}
               transition={{ duration: UNLOCK_DELAY / 1000, ease: "linear" }}
               className="h-full bg-amber-500 shadow-[0_0_10px_#f59e0b]"
             />
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10 w-full max-w-7xl px-6">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          className="text-center mb-16"
        >
          <span className="inline-block py-1 px-3 border border-neutral-800 rounded-full text-[10px] text-neutral-400 tracking-widest uppercase mb-4 bg-neutral-900/50 backdrop-blur-md">
             Intelligence Grid
          </span>
          <h2 className="text-4xl md:text-5xl font-serif text-white">
            Unfair <span className="text-neutral-600">Advantage</span>
          </h2>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8 min-h-[320px]">
          {/* CARD 1 */}
          <TacticalCard colorHex="#3b82f6"> 
             {stage >= 1 && (
               <motion.div
                 initial={{ height: 0, opacity: 0 }}
                 animate={{ height: "100%", opacity: 1 }}
                 transition={{ duration: 0.8, ease: "easeInOut" }}
                 className="absolute inset-0 bg-neutral-900/40"
               >
                 <motion.div 
                   initial={{ top: 0 }}
                   animate={{ top: "100%" }}
                   transition={{ duration: 2.0, ease: "linear" }}
                   className="absolute left-0 w-full h-[2px] bg-amber-500 shadow-[0_0_20px_#f59e0b] z-20"
                 />
                 <div className="p-8 h-full flex flex-col justify-between relative z-10">
                    <div className="w-12 h-12 bg-blue-900/20 rounded-lg flex items-center justify-center text-blue-400 mb-6 border border-blue-500/30">
                       <Database size={24} />
                    </div>
                    <div>
                      {/* INHERITS WHITE/BOLD FROM PARENT */}
                      <h3 className="text-xl font-bold text-white mb-3">
                        <DecryptText text="God-Mode Data" trigger={true} />
                      </h3>
                      <p className="text-neutral-400 text-sm leading-relaxed">
                        We own the pixel data. You retarget everyone who visits your competitors.
                      </p>
                    </div>
                 </div>
               </motion.div>
             )}
          </TacticalCard>

          {/* CARD 2 */}
          <TacticalCard colorHex="#ef4444"> 
             {stage >= 2 && (
               <motion.div
                 initial={{ scale: 1.5, opacity: 0, rotate: 5 }}
                 animate={{ scale: 1, opacity: 1, rotate: 0 }}
                 transition={{ duration: 0.7, type: "spring", stiffness: 100 }}
                 className="absolute inset-0 bg-neutral-900/40"
               >
                 <div className="absolute inset-0 pointer-events-none opacity-20">
                    <div className="absolute top-1/2 left-0 w-full h-px bg-red-500" />
                    <div className="absolute left-1/2 top-0 h-full w-px bg-red-500" />
                 </div>
                 <div className="p-8 h-full flex flex-col justify-between relative z-10">
                    <div className="w-12 h-12 bg-red-900/20 rounded-lg flex items-center justify-center text-red-400 mb-6 border border-red-500/30">
                       <Crosshair size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        <DecryptText text="Competitor Lockout" trigger={true} />
                      </h3>
                      <p className="text-neutral-400 text-sm leading-relaxed">
                        Exclusivity Protocol. We only work with ONE leader per niche.
                      </p>
                    </div>
                 </div>
               </motion.div>
             )}
          </TacticalCard>

          {/* CARD 3 */}
          <TacticalCard colorHex="#10b981">
             {stage >= 3 && (
               <motion.div
                 initial={{ filter: "blur(20px)", opacity: 0, scale: 0.9 }}
                 animate={{ filter: "blur(0px)", opacity: 1, scale: 1 }}
                 transition={{ duration: 1.0, ease: "circOut" }}
                 className="absolute inset-0 bg-neutral-900/40"
               >
                 <motion.div 
                    initial={{ opacity: 1 }}
                    animate={{ opacity: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="absolute inset-0 bg-white z-50 pointer-events-none mix-blend-overlay"
                 />
                 <div className="p-8 h-full flex flex-col justify-between relative z-10">
                    <div className="w-12 h-12 bg-emerald-900/20 rounded-lg flex items-center justify-center text-emerald-400 mb-6 border border-emerald-500/30">
                       <ShieldCheck size={24} />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white mb-3">
                        <DecryptText text="Total Safety" trigger={true} />
                      </h3>
                      <p className="text-neutral-400 text-sm leading-relaxed">
                        You own the ad account. Zero hostages. We build the asset, you keep the keys.
                      </p>
                    </div>
                 </div>
               </motion.div>
             )}
          </TacticalCard>

        </div>
      </div>
    </section>
  );
}