'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { ShieldCheck, Lock, Terminal } from 'lucide-react';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [text, setText] = useState("INITIALIZING...");
  const [showButton, setShowButton] = useState(false);

  // LOGS SEQUENCE
  const logs = [
    "ESTABLISHING SECURE CONNECTION...",
    "ENCRYPTING TRAFFIC: AES-256",
    "ACCESSING NAVI MUMBAI DATABASE...",
    "FILTERING LOW-INTENT TRAFFIC...",
    "LOADING ASSETS...",
    "PROTOCOL: MONOPOLY >> READY"
  ];

  useEffect(() => {
    // 1. Progress Bar Simulation
    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          clearInterval(timer);
          return 100;
        }
        // Randomize speed for realism
        const jump = Math.random() * 15;
        return Math.min(prev + jump, 100);
      });
    }, 150);

    return () => clearInterval(timer);
  }, []);

  // 2. Text Log Logic
  useEffect(() => {
    if (progress < 20) setText(logs[0]);
    else if (progress < 40) setText(logs[1]);
    else if (progress < 60) setText(logs[2]);
    else if (progress < 80) setText(logs[3]);
    else if (progress < 95) setText(logs[4]);
    else setText(logs[5]);

    if (progress === 100) {
      setTimeout(() => setShowButton(true), 500);
    }
  }, [progress]);

  const handleEnter = () => {
    onComplete(); // Triggers the fade out in parent
  };

  return (
    <motion.div
      className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center font-mono text-xs md:text-sm cursor-wait"
      exit={{ y: "-100%", transition: { duration: 0.8, ease: "easeInOut" } }}
    >
      {/* BACKGROUND NOISE */}
      <div className="absolute inset-0 bg-[url('/noise.png')] opacity-10 pointer-events-none" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(20,20,20,0)_0%,rgba(0,0,0,1)_90%)]" />

      <div className="relative z-10 w-full max-w-md px-6 flex flex-col gap-8">
        
        {/* TOP STATUS */}
        <div className="flex justify-between text-neutral-500 uppercase tracking-widest text-[10px]">
           <div className="flex items-center gap-2">
              <Lock size={12} />
              <span>Secure Server</span>
           </div>
           <div>v2.4.0</div>
        </div>

        {/* CENTER VISUAL */}
        <div className="h-32 flex items-center justify-center relative">
           <AnimatePresence mode="wait">
             {!showButton ? (
               <motion.div 
                 key="loader"
                 initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0, scale: 0.5 }}
                 className="relative w-24 h-24 flex items-center justify-center"
               >
                  <div className="absolute inset-0 border-4 border-neutral-800 rounded-full" />
                  <div 
                    className="absolute inset-0 border-4 border-t-amber-500 border-r-transparent border-b-transparent border-l-transparent rounded-full animate-spin" 
                  />
                  <span className="text-amber-500 font-bold text-xl">{Math.floor(progress)}%</span>
               </motion.div>
             ) : (
               <motion.button
                 key="button"
                 initial={{ scale: 0.8, opacity: 0 }}
                 animate={{ scale: 1, opacity: 1 }}
                 whileHover={{ scale: 1.05 }}
                 whileTap={{ scale: 0.95 }}
                 onClick={handleEnter}
                 className="group relative px-8 py-3 bg-white text-black font-bold tracking-widest uppercase text-sm cursor-pointer overflow-hidden"
               >
                  <span className="relative z-10 flex items-center gap-2">
                    Enter Protocol <ShieldCheck size={16} />
                  </span>
                  <div className="absolute inset-0 bg-amber-500 transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300" />
               </motion.button>
             )}
           </AnimatePresence>
        </div>

        {/* LOG OUTPUT */}
        <div className="h-12 border-l-2 border-amber-500/50 pl-4 flex flex-col justify-center">
           <motion.div 
             key={text}
             initial={{ opacity: 0, x: -10 }}
             animate={{ opacity: 1, x: 0 }}
             className="text-amber-500/80"
           >
             {">"} {text}
           </motion.div>
        </div>

        {/* FOOTER */}
        <div className="text-center text-neutral-600 text-[10px]">
           DIGITAL TO INFINITY &copy; 2025
        </div>

      </div>
    </motion.div>
  );
}