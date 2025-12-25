'use client';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useState, useEffect, memo } from 'react';
import { Wifi, Crosshair, Scan, Target } from 'lucide-react';
import PremiumButton from '../ui/PremiumButton';

// --- OPTIMIZED VIDEO BACKGROUND ---
const VideoBackground = memo(function VideoBackground() {
  return (
    <div className="absolute inset-0 z-0 select-none pointer-events-none">
       <div className="absolute inset-0 bg-black z-[-1]" />
       <video 
          autoPlay loop muted playsInline 
          className="w-full h-full object-cover opacity-50"
          style={{ 
            transform: 'translate3d(0,0,0)',
            filter: 'grayscale(0.2) contrast(1.1)',
            willChange: 'transform'
          }}
        >
          <source src="/hero-city.mp4" type="video/mp4" />
        </video>
        <div className="absolute inset-0 bg-black/60" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,#000_100%)]" />
    </div>
  );
});

// --- COMPONENT: LIVE INTEL SCANNER ---
function IntelScanner() {
    const [target, setTarget] = useState({ name: "INITIALIZING...", status: "WAITING", color: "text-white/50" });
    
    const TARGETS = [
        { name: "APOLLO DENTAL", status: "VULNERABLE", color: "text-red-500" },
        { name: "URBAN CLAP", status: "DOMINANT", color: "text-amber-500" },
        { name: "LOCAL GYM", status: "NO ADS", color: "text-green-500" },
        { name: "KHARGHAR REALTY", status: "WEAK SIGNAL", color: "text-red-500" },
        { name: "DR. BATRA'S", status: "LOCKED", color: "text-neutral-500" },
    ];

    useEffect(() => {
        const interval = setInterval(() => {
            const random = TARGETS[Math.floor(Math.random() * TARGETS.length)];
            setTarget(random);
        }, 2500); // Change target every 2.5s
        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center gap-4 text-[10px] md:text-xs font-mono tracking-widest border-l border-white/20 pl-4">
            <div className="flex flex-col gap-1 w-32 md:w-40">
                <span className="text-white/40 uppercase">Target Detected</span>
                <AnimatePresence mode='wait'>
                    <motion.span 
                        key={target.name}
                        initial={{ opacity: 0, y: 5 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -5 }}
                        className="text-white font-bold truncate"
                    >
                        {target.name}
                    </motion.span>
                </AnimatePresence>
            </div>
            <div className="flex flex-col gap-1">
                <span className="text-white/40 uppercase">Status</span>
                <AnimatePresence mode='wait'>
                    <motion.span 
                        key={target.status}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`font-bold ${target.color}`}
                    >
                        [{target.status}]
                    </motion.span>
                </AnimatePresence>
            </div>
        </div>
    );
}

// --- ISOLATED CLOCK ---
const TimeDisplay = memo(function TimeDisplay() {
  const [time, setTime] = useState("");
  useEffect(() => {
    // Initial set
    setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return <span className="font-mono tabular-nums">{time}</span>;
});

// --- MAIN HERO COMPONENT ---
export default function Hero() {
  const { scrollY } = useScroll();
  
  const yText = useTransform(scrollY, [0, 400], [0, 120]); 
  const opacity = useTransform(scrollY, [0, 300], [1, 0]);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      
      <VideoBackground />

      {/* --- HUD INTERFACE (UPDATED) --- */}
      <div className="absolute inset-0 z-10 pointer-events-none px-6 md:px-12 pb-6 md:pb-12 pt-32 flex flex-col justify-between">
         
         {/* Top Data */}
         <div className="flex justify-between items-start">
            
            {/* LEFT: LOCATION + NEW SCANNER */}
            <div className="flex flex-col gap-6">
                <div className="text-[10px] md:text-xs font-mono text-white/40 tracking-widest uppercase flex flex-col gap-1">
                    <span className="text-amber-500 font-bold">Protocol: MONOPOLY</span>
                    <span>Loc: Navi Mumbai [19.0330° N, 73.0297° E]</span>
                </div>
                
                {/* NEW: LIVE SCANNER COMPONENT */}
                <div className="hidden md:block">
                    <IntelScanner />
                </div>
            </div>

            {/* RIGHT: RECORDING STATUS */}
            <div className="flex items-center gap-4 text-[10px] md:text-xs font-mono text-white/40 tracking-widest">
               <div className="flex items-center gap-2 text-red-500/80 animate-pulse">
                  <div className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>REC</span>
               </div>
               <span className="hidden md:inline"><TimeDisplay /></span>
            </div>
         </div>

         {/* Bottom Data */}
         <div className="flex justify-between items-end text-white/30">
            <Crosshair className="w-6 h-6 opacity-40" />
            <div className="flex items-center gap-4 font-mono text-[10px]">
               {/* Mobile Scanner Fallback */}
               <div className="md:hidden">
                   <span className="text-amber-500 animate-pulse">SCANNING...</span>
               </div>
               <div className="flex items-center gap-2">
                   <Wifi size={14} />
                   <span>Signal: Encrypted</span>
               </div>
            </div>
         </div>
      </div>

      {/* CENTERED CONTENT */}
      <motion.div 
        style={{ y: yText, opacity }}
        className="relative z-20 w-full max-w-7xl mx-auto px-4 flex flex-col items-center justify-center text-center pt-10"
      >
        {/* A. SYSTEM BADGE */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3, duration: 0.6 }}
          className="mb-8 md:mb-12 flex items-center gap-3 px-4 py-1.5 border border-white/10 rounded-full bg-black/60 backdrop-blur-md"
        >
          <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_#10b981]" />
          <span className="text-[10px] font-mono text-white/70 tracking-[0.2em] uppercase flex items-center gap-2">
            System Online <Scan size={10} className="text-white/40" />
          </span>
        </motion.div>

        {/* B. MAIN TITLE */}
        <div className="relative grid place-items-center mb-10 w-full">
            <motion.h1 
               initial={{ opacity: 0, scale: 0.9 }}
               animate={{ opacity: 1, scale: 1 }}
               transition={{ duration: 1.2, ease: "easeOut" }}
               className="col-start-1 row-start-1 text-[13vw] md:text-[160px] lg:text-[220px] font-serif font-bold leading-none tracking-tighter text-white/10 select-none whitespace-nowrap"
            >
               DOMINATE
            </motion.h1>

            <motion.h2 
               initial={{ opacity: 0, clipPath: "inset(0 100% 0 0)" }}
               animate={{ opacity: 1, clipPath: "inset(0 0% 0 0)" }}
               transition={{ delay: 0.2, duration: 1, ease: [0.22, 1, 0.36, 1] }}
               className="col-start-1 row-start-1 text-4xl md:text-7xl lg:text-9xl font-bold tracking-tight text-white z-10 translate-y-4 md:translate-y-8"
            >
               <span className="text-transparent bg-clip-text bg-gradient-to-b from-white via-white to-neutral-400">
                 THE MARKET
               </span>
            </motion.h2>
        </div>

        {/* C. DESCRIPTION */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8, duration: 0.8 }}
          className="text-sm md:text-xl text-neutral-400 font-sans tracking-wide max-w-xl mx-auto border-l-2 border-amber-500/50 pl-6 text-left mb-12"
        >
          The unfair advantage for elite brands. <br />
          <span className="text-white font-medium">We don't compete. We occupy.</span>
        </motion.p>

        {/* D. BUTTON */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1 }}
        >
          <PremiumButton>Initialize Protocol</PremiumButton>
        </motion.div>

      </motion.div>
      
      {/* Bottom Fade Gradient */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black via-black/60 to-transparent z-20 pointer-events-none" />
    </section>
  );
}