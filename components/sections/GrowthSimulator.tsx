'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, Terminal, RefreshCw, Activity } from 'lucide-react';
import { useState } from 'react';

// INTERFACE UPDATE: Added onBrandUpdate prop
interface GrowthProps {
  onBrandUpdate?: (name: string) => void;
}

export default function GrowthSimulator({ onBrandUpdate }: GrowthProps) {
  const [businessName, setBusinessName] = useState("");
  const [stage, setStage] = useState<'input' | 'simulating' | 'result'>('input');
  
  const handleStart = (name: string) => {
    // 1. Sanitize Input
    const finalName = name.trim() || "YOUR BRAND";
    setBusinessName(finalName);
    
    // 2. Send Data to Parent (page.tsx)
    if (onBrandUpdate) {
        onBrandUpdate(finalName);
    }

    setStage('simulating');
    setTimeout(() => {
      setStage('result');
    }, 1800); 
  };

  return (
    <section className="relative h-screen w-full bg-black flex flex-col items-center justify-center overflow-hidden">
      
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_at_center,black_30%,transparent_100%)] pointer-events-none transform scale-110 opacity-40 will-change-transform" />

      {/* Ambient Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60vw] h-[60vw] bg-indigo-900/10 rounded-full blur-[80px] pointer-events-none" />

      <div className="relative z-10 w-full max-w-6xl px-6">
        <AnimatePresence mode="wait">
          
          {/* --- STAGE 1: INPUT CONSOLE --- */}
          {stage === 'input' && (
            <motion.div
              key="input"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center text-center"
            >
              <div className="mb-8 p-6 bg-white/5 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(255,255,255,0.05)] backdrop-blur-sm">
                <Terminal className="text-amber-500" size={40} />
              </div>
              
              <h2 className="text-5xl md:text-7xl font-serif text-white mb-6 tracking-tight">
                Project Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-600">Dominance</span>
              </h2>
              
              <p className="text-neutral-400 mb-12 max-w-lg text-lg leading-relaxed">
                Initialize the simulation to visualize your market trajectory versus the industry standard.
              </p>

              <div className="relative w-full max-w-md group">
                <div className="absolute -inset-0.5 bg-gradient-to-r from-amber-500 to-indigo-500 rounded-xl blur opacity-30 group-hover:opacity-70 transition duration-500" />
                <div className="relative flex items-center bg-black border border-white/10 rounded-xl p-2">
                  <input
                    type="text"
                    placeholder="ENTER ENTITY NAME..."
                    className="w-full bg-transparent text-white px-6 py-4 outline-none font-mono text-lg placeholder:text-neutral-700 uppercase tracking-widest"
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleStart(businessName)}
                  />
                  <button 
                    onClick={() => handleStart(businessName)}
                    className="p-4 bg-white text-black rounded-lg hover:bg-amber-400 hover:scale-105 transition-all duration-300"
                  >
                    <ArrowRight size={24} />
                  </button>
                </div>
              </div>

              <button 
                onClick={() => handleStart("YOUR BRAND")}
                className="mt-8 text-xs text-neutral-600 hover:text-amber-500 transition-colors uppercase tracking-[0.2em]"
              >
                [ Run Simulation Without Name ]
              </button>
            </motion.div>
          )}

          {/* --- STAGE 2: CALCULATION --- */}
          {stage === 'simulating' && (
            <motion.div
              key="simulating"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="flex flex-col items-center justify-center space-y-8"
            >
              <div className="relative w-24 h-24">
                 <div className="absolute inset-0 border-t-4 border-amber-500 rounded-full animate-spin" />
                 <div className="absolute inset-2 border-r-4 border-indigo-500 rounded-full animate-spin [animation-direction:reverse]" />
                 <div className="absolute inset-0 flex items-center justify-center">
                    <Activity className="text-white/50 animate-pulse" />
                 </div>
              </div>
              <div className="font-mono text-amber-500 text-sm tracking-[0.3em] animate-pulse">
                CALCULATING MARKET VELOCITY...
              </div>
            </motion.div>
          )}

          {/* --- STAGE 3: THE HOLOGRAPHIC GRAPH --- */}
          {stage === 'result' && (
            <GraphResult businessName={businessName} onReset={() => { setBusinessName(""); setStage('input'); }} />
          )}

        </AnimatePresence>
      </div>
    </section>
  );
}

// --- SUB-COMPONENT: THE CHART (Preserved Visuals) ---
function GraphResult({ businessName, onReset }: { businessName: string, onReset: () => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: "circOut" }}
      className="w-full"
    >
      <div className="flex flex-col md:flex-row justify-between items-end mb-4 md:mb-8 border-b border-white/10 pb-6">
        <div>
          <div className="flex items-center gap-2 mb-2">
             <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
             <div className="text-xs font-mono text-green-500 uppercase tracking-widest">Live Projection</div>
          </div>
          <h2 className="text-3xl md:text-5xl font-serif text-white uppercase tracking-tight">
            {businessName}
          </h2>
        </div>
        
        <div className="flex items-center gap-6 mt-4 md:mt-0">
           <div className="text-right hidden md:block">
              <div className="text-[10px] text-neutral-500 uppercase tracking-widest mb-1">Sector Analysis</div>
              <div className="text-white font-mono text-sm">EXPONENTIAL</div>
           </div>
           <button onClick={onReset} className="group flex items-center gap-2 px-4 py-2 bg-white/5 border border-white/10 rounded-full hover:bg-white/10 transition-colors">
            <span className="text-xs text-neutral-400 group-hover:text-white transition-colors uppercase tracking-wider">Reset</span>
            <RefreshCw size={14} className="text-neutral-400 group-hover:text-white transition-colors" />
          </button>
        </div>
      </div>

      <div className="relative h-[50vh] min-h-[400px] w-full bg-gradient-to-b from-neutral-900/20 to-black border border-white/5 rounded-2xl p-4 md:p-8 overflow-hidden">
        
        {/* Y-AXIS ZONES */}
        <div className="absolute left-6 top-8 bottom-8 flex flex-col justify-between text-[10px] font-mono text-neutral-700 pointer-events-none select-none z-10">
           <span className="text-amber-500 font-bold tracking-widest">MONOPOLY</span>
           <span className="text-indigo-400 tracking-widest">DOMINATING</span>
           <span className="tracking-widest">COMPETING</span>
           <span className="tracking-widest">SURVIVAL</span>
        </div>

        {/* BACKGROUND GRID LINES */}
        <div className="absolute inset-0 flex flex-col justify-between p-8 pl-24 opacity-10 pointer-events-none">
           <div className="w-full h-px bg-white border-t border-dashed border-white" />
           <div className="w-full h-px bg-white border-t border-dashed border-white" />
           <div className="w-full h-px bg-white border-t border-dashed border-white" />
           <div className="w-full h-px bg-white border-t border-dashed border-white" />
        </div>

        {/* SVG CURVES */}
        <svg className="absolute inset-0 w-full h-full pl-20 pr-8 py-8 overflow-visible" preserveAspectRatio="none">
           <defs>
             <linearGradient id="gradMonopoly" x1="0" y1="0" x2="0" y2="1">
               <stop offset="0%" stopColor="#f59e0b" stopOpacity="0.4" />
               <stop offset="100%" stopColor="#f59e0b" stopOpacity="0" />
             </linearGradient>
             <linearGradient id="gradBrand" x1="0" y1="0" x2="0" y2="1">
               <stop offset="0%" stopColor="#6366f1" stopOpacity="0.3" />
               <stop offset="100%" stopColor="#6366f1" stopOpacity="0" />
             </linearGradient>
           </defs>

           <motion.path 
             d="M 0 350 L 800 250"
             fill="none"
             stroke="#404040" 
             strokeWidth="2"
             strokeDasharray="5,5" 
             initial={{ pathLength: 0, opacity: 0 }}
             animate={{ pathLength: 1, opacity: 1 }}
             transition={{ duration: 1.5, ease: "linear" }}
           />
           
           <motion.path 
             d="M 0 350 C 300 340, 500 200, 800 50"
             fill="none"
             stroke="#6366f1" 
             strokeWidth="3"
             initial={{ pathLength: 0 }}
             animate={{ pathLength: 1 }}
             transition={{ duration: 2, ease: "easeInOut" }}
           />
           <motion.path 
             d="M 0 350 C 300 340, 500 200, 800 50 L 800 400 L 0 400 Z"
             fill="url(#gradBrand)"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 0.5, duration: 1 }}
           />

           <motion.path 
             d="M 0 350 C 400 350, 600 300, 800 0" 
             fill="none"
             stroke="#f59e0b" 
             strokeWidth="5"
             style={{ filter: "drop-shadow(0 0 8px rgba(245, 158, 11, 0.6))" }}
             initial={{ pathLength: 0 }}
             animate={{ pathLength: 1 }}
             transition={{ duration: 2, delay: 0.5, ease: "easeInOut" }}
           />
           <motion.path 
             d="M 0 350 C 400 350, 600 300, 800 0 L 800 400 L 0 400 Z"
             fill="url(#gradMonopoly)"
             initial={{ opacity: 0 }}
             animate={{ opacity: 1 }}
             transition={{ delay: 1.0, duration: 1 }}
           />
        </svg>

        <motion.div 
           initial={{ opacity: 0 }}
           animate={{ opacity: 1 }}
           transition={{ delay: 1.5 }}
           className="absolute right-8 top-[65%] text-xs font-mono text-neutral-600 rotate-[-5deg]"
        >
           INDUSTRY AVG
        </motion.div>

        <motion.div 
           initial={{ opacity: 0, scale: 0 }}
           animate={{ opacity: 1, scale: 1 }}
           transition={{ delay: 2.2 }}
           className="absolute right-[15%] top-[10%] bg-amber-500 text-black text-xs font-bold px-3 py-1 rounded-full shadow-[0_0_20px_#f59e0b]"
        >
           YOU
        </motion.div>

        <motion.div 
          initial={{ height: 0, opacity: 0 }}
          animate={{ height: "55%", opacity: 1 }}
          transition={{ delay: 2.5, duration: 1 }}
          className="absolute right-[20%] bottom-[15%] w-px border-l border-dashed border-white/30 flex items-center justify-center"
        >
           <div className="absolute bg-neutral-900 border border-white/20 px-2 py-1 text-[10px] text-white whitespace-nowrap rounded backdrop-blur-md">
              THE UNFAIR ADVANTAGE
           </div>
        </motion.div>

      </div>
      
      <motion.p 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 3 }}
        className="mt-6 text-center text-neutral-600 font-mono text-[17px] uppercase tracking-widest"
      >
        * THIS IS HOW YOUR BUSINESS WILL GROW AS A BRAND WITH MONOPOLY PROTOCOL.
      </motion.p>
    </motion.div>
  );
}