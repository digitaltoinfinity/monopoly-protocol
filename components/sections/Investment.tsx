'use client';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import { Heart, MessageCircle, Share2, ThumbsUp, AlertTriangle, MousePointer2 } from 'lucide-react';

// --- DATA: MOCK INDIAN USERS & COMMENTS ---
const MOCK_USERS = [
  "priya.sharma99", "rahul_desai_official", "amit.k.patel", "neha_creations", 
  "vikram_singh", "anjali.m", "rohit_45", "pooja_styles", "karan_vlogs", "sneha.r"
];

const MOCK_COMMENTS = [
  "I love {brand} 😍",
  "Best service in Navi Mumbai!",
  "Finally found {brand} here! 🔥",
  "Is this the one in Kharghar?",
  "Highly recommend {brand} 👍",
  "Saw this on ILNM, trusted immediately.",
  "Wow, {brand} is actually good.",
  "Planning to visit this weekend!",
  "Legit brand. 💯",
  "My friends were talking about {brand}."
];

// --- STAGE 0: THE GATE (Runaway Button) ---
function TheGate({ onStart, isInView }: { onStart: () => void, isInView: boolean }) {
  const [text, setText] = useState("");
  const fullText = "Do you want to know how you will become a Brand?";
  const [showButtons, setShowButtons] = useState(false);
  const [noBtnPos, setNoBtnPos] = useState({ x: 0, y: 0 });

  useEffect(() => {
    if (!isInView) return;
    let i = 0;
    const timer = setInterval(() => {
      setText(fullText.slice(0, i + 1));
      i++;
      if (i === fullText.length) { clearInterval(timer); setShowButtons(true); }
    }, 35); 
    return () => clearInterval(timer);
  }, [isInView]);

  const moveNoButton = () => {
    const X_RANGE = 350; const Y_RANGE = 250; const MIN_DIST = 150; 
    let newX, newY, dist; let safe = false;
    while (!safe) {
      newX = (Math.random() - 0.5) * 2 * X_RANGE;
      newY = (Math.random() - 0.5) * 2 * Y_RANGE;
      dist = Math.sqrt(Math.pow(newX - noBtnPos.x, 2) + Math.pow(newY - noBtnPos.y, 2));
      const hitsYesButton = newX > -220 && newX < -30 && Math.abs(newY) < 60;
      const hitsText = newY < -120;
      if (!hitsYesButton && !hitsText && dist > MIN_DIST) { safe = true; }
    }
    setNoBtnPos({ x: newX!, y: newY! });
  };

  return (
    <div className="flex flex-col items-center justify-center h-full max-w-4xl mx-auto px-6 text-center">
      <h2 className="text-3xl md:text-5xl font-serif text-white mb-12 min-h-[120px] relative z-20">
        {text}<span className="animate-pulse text-amber-500">|</span>
      </h2>
      {showButtons && (
        <div className="flex gap-8 items-center relative z-10">
          <motion.button
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={{ scale: 1.1, backgroundColor: "#f59e0b", color: "#000" }}
            whileTap={{ scale: 0.95 }}
            onClick={onStart}
            className="px-8 py-3 border border-amber-500 text-amber-500 font-mono tracking-widest uppercase rounded hover:shadow-[0_0_20px_#f59e0b] transition-all relative z-30 bg-black"
          >
            YES
          </motion.button>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: noBtnPos.y, x: noBtnPos.x }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            onMouseEnter={moveNoButton}
            onClick={moveNoButton}
            className="relative p-20 -m-20 cursor-not-allowed z-20"
          >
            <div className="px-8 py-3 border border-neutral-700 text-neutral-600 font-mono tracking-widest uppercase rounded bg-black pointer-events-none">NO</div>
          </motion.div>
        </div>
      )}
    </div>
  );
}

// --- UTILITY: TYPEWRITER ---
function Typewriter({ text, onComplete, delay = 0 }: { text: string, onComplete?: () => void, delay?: number }) {
  const [displayed, setDisplayed] = useState("");
  useEffect(() => {
    const startTimeout = setTimeout(() => {
      let i = 0;
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1));
        i++;
        if (i === text.length) { clearInterval(interval); if (onComplete) onComplete(); }
      }, 25);
      return () => clearInterval(interval);
    }, delay);
    return () => clearTimeout(startTimeout);
  }, [text, onComplete, delay]);
  return <span>{displayed}</span>;
}

// --- STAGE 1: SEARCH REALITY ---
function SearchReality({ onNext, brandName }: { onNext: () => void, brandName: string }) {
  const [phase, setPhase] = useState(0);

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center max-w-4xl mx-auto px-4">
      <div className="relative w-full bg-white rounded-xl overflow-hidden shadow-2xl z-10 mb-8 font-sans">
          <div className="bg-neutral-100 p-3 border-b border-neutral-200 flex items-center gap-3">
             <div className="flex gap-1.5"><div className="w-2.5 h-2.5 rounded-full bg-red-400" /><div className="w-2.5 h-2.5 rounded-full bg-yellow-400" /><div className="w-2.5 h-2.5 rounded-full bg-green-400" /></div>
             <div className="flex-1 bg-white border border-neutral-200 rounded-full px-4 py-1.5 text-sm text-neutral-600 shadow-sm flex items-center"><span className="mr-3">🔍</span>dentist in kharghar</div>
          </div>
          <div className="p-4 md:p-6 bg-white min-h-[350px] flex flex-col gap-6 relative">
             <div className="flex gap-4 text-xs text-neutral-600 border-b border-neutral-100 pb-2 mb-2">
                <span className="font-medium text-blue-600 border-b-2 border-blue-600 pb-2">All</span><span>Maps</span><span>Images</span><span>News</span>
             </div>
             <motion.div animate={phase === 1 ? { y: 180, opacity: 0.3 } : { y: 0, opacity: 1 }} transition={{ duration: 0.6 }}>
                <div className="mb-6">
                   <div className="flex items-center gap-2 mb-1"><div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center text-[10px] font-bold text-blue-700">P</div><div className="flex flex-col"><span className="text-xs text-neutral-800">Practo</span><span className="text-[10px] text-neutral-500">https://www.practo.com › ... › dentist › kharghar</span></div></div>
                   <div className="text-[#1a0dab] text-lg hover:underline cursor-pointer leading-tight mb-1">Best Dentists Near Me in Kharghar, Navi mumbai</div>
                   <div className="text-xs text-neutral-600"><span className="text-amber-500">★★★★★</span> (2,681) · "Dr. Gupta is amazing..."</div>
                </div>
                <div>
                   <div className="flex items-center gap-2 mb-1"><div className="w-6 h-6 bg-orange-100 rounded-full flex items-center justify-center text-[10px] font-bold text-orange-600">Jd</div><div className="flex flex-col"><span className="text-xs text-neutral-800">Justdial</span><span className="text-[10px] text-neutral-500">https://www.justdial.com › ... › Dentists</span></div></div>
                   <div className="text-[#1a0dab] text-lg hover:underline cursor-pointer leading-tight mb-1">List of nearest Dentists in Kharghar, Navi Mumbai</div>
                   <div className="text-xs text-neutral-600"><span className="text-amber-500">★★★★☆</span> (21,898) · 449 Dentists in Kharghar...</div>
                </div>
             </motion.div>
             <AnimatePresence>
               {phase === 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: -50, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ type: "spring", stiffness: 100, damping: 18 }}
                    className="absolute top-24 left-0 right-0 px-4 md:px-6 z-20"
                  >
                     <div className="bg-white p-4 rounded-xl border-2 border-amber-500 shadow-[0_10px_40px_rgba(0,0,0,0.2)]">
                        <div className="flex items-center gap-2 mb-1">
                           <div className="w-6 h-6 bg-red-500 rounded-full flex items-center justify-center text-[10px] font-bold text-white">♥</div>
                           <div className="flex flex-col"><span className="text-xs text-neutral-800 font-bold">I Love Navi Mumbai</span><span className="text-[10px] text-neutral-500">https://www.ilovenavimumbai.com › verified</span></div>
                        </div>
                        <div className="text-[#1a0dab] text-xl font-medium hover:underline cursor-pointer leading-tight mb-2">Top 5 Verified Dentists in Kharghar (2025 Ranked)</div>
                        <div className="text-sm text-neutral-700 leading-relaxed">
                           Don't trust random directories. We verified the clinics, checked the hygiene, and interviewed patients. <br/>
                           <strong>#1 Choice: <span className="bg-amber-100 px-1 border-b border-amber-300 uppercase">{brandName}</span></strong> — The city's most trusted dental care...
                        </div>
                     </div>
                  </motion.div>
               )}
             </AnimatePresence>
          </div>
      </div>
      <div className="min-h-[100px] text-center max-w-2xl">
         {phase === 0 ? (
            <motion.div key="problem-text" initial={{ opacity: 1 }} exit={{ opacity: 0 }} className="font-mono text-sm md:text-base text-neutral-400">
               <span className="text-red-500 mr-2">&gt;</span>
               <Typewriter text="Directories like JustDial & Practo own the first page. Your brand is buried on Page 2. You don't exist." onComplete={() => setTimeout(() => setPhase(1), 800)} />
            </motion.div>
         ) : (
            <motion.div key="solution-text" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="font-mono text-sm md:text-base text-white">
               <span className="text-amber-500 mr-2">&gt;</span>
               <Typewriter text="I Love Navi Mumbai jumps to Position #1. We carry you to the top. The market has no choice but to click." onComplete={() => {}} />
            </motion.div>
         )}
      </div>
      {phase === 1 && (
         <motion.button initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3.5 }} onClick={onNext} className="mt-8 px-6 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-mono tracking-widest uppercase rounded border border-white/10">Next: The Social Shift -&gt;</motion.button>
      )}
    </div>
  );
}

// --- FLOATING HEARTS (Visual Filler) ---
function FloatingHearts() {
  const [hearts, setHearts] = useState<number[]>([]);
  useEffect(() => {
    const interval = setInterval(() => { setHearts(prev => [...prev, Date.now()]); }, 400); 
    return () => clearInterval(interval);
  }, []);
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden z-20">
      {hearts.map((id) => (
        <motion.div
          key={id}
          initial={{ opacity: 1, y: 0, x: 0, scale: 0.5 }}
          animate={{ opacity: 0, y: -200, x: (Math.random() - 0.5) * 50, scale: 1.5 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          onAnimationComplete={() => setHearts(prev => prev.filter(h => h !== id))}
          className="absolute bottom-16 right-4 text-red-500"
        >
          <Heart fill="#ef4444" size={20} />
        </motion.div>
      ))}
    </div>
  );
}

// --- LIVE COMMENT FEED ---
interface Comment { id: number; user: string; text: string; color: string }
function LiveComments({ brandName }: { brandName: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const colors = ["bg-red-500", "bg-blue-500", "bg-green-500", "bg-yellow-500", "bg-purple-500"];

  useEffect(() => {
    const interval = setInterval(() => {
      const user = MOCK_USERS[Math.floor(Math.random() * MOCK_USERS.length)];
      const rawText = MOCK_COMMENTS[Math.floor(Math.random() * MOCK_COMMENTS.length)];
      const color = colors[Math.floor(Math.random() * colors.length)];
      const text = rawText.replace("{brand}", brandName);
      const newComment = { id: Date.now(), user, text, color };

      setComments(prev => {
        const updated = [...prev, newComment];
        if (updated.length > 5) return updated.slice(updated.length - 5); 
        return updated;
      });

    }, 1200);

    return () => clearInterval(interval);
  }, [brandName]);

  return (
    <div className="absolute bottom-20 left-0 w-full px-4 flex flex-col justify-end z-20 h-40 mask-linear-fade">
       <style jsx>{` .mask-linear-fade { mask-image: linear-gradient(to top, black 60%, transparent 100%); -webkit-mask-image: linear-gradient(to top, black 60%, transparent 100%); } `}</style>
       <AnimatePresence mode='popLayout'>
         {comments.map((c) => (
           <motion.div key={c.id} layout initial={{ opacity: 0, y: 20, scale: 0.9 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.3 }} className="flex items-center gap-2 mb-2">
             <div className={`w-5 h-5 rounded-full ${c.color} shrink-0 border border-white/20`} />
             <div className="text-[10px] text-white drop-shadow-md">
                <span className="font-bold mr-1.5 opacity-90">{c.user}</span>
                <span className="opacity-80">{c.text}</span>
             </div>
           </motion.div>
         ))}
       </AnimatePresence>
    </div>
  );
}

// --- STAGE 2: SOCIAL SHIFT ---
function SocialShift({ onNext, brandName }: { onNext: () => void, brandName: string }) {
  const brandHandle = `@${brandName.replace(/\s+/g, '').toLowerCase()}`;
  return (
    <div className="relative h-full w-full flex flex-col md:flex-row items-center justify-center gap-12 max-w-6xl mx-auto px-6">
      <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} className="w-[280px] h-[500px] bg-black border-[8px] border-neutral-800 rounded-[3rem] overflow-hidden relative shadow-2xl shrink-0">
         <div className="h-12 bg-neutral-900 flex items-center justify-between px-4 pt-2">
            <span className="text-[10px] text-white font-bold">I Love Navi Mumbai</span><div className="w-1 h-1 bg-red-500 rounded-full" />
         </div>
         <div className="bg-neutral-800 h-full relative">
            <div className="h-64 bg-neutral-700 flex items-center justify-center overflow-hidden relative">
               <FloatingHearts />
               <div className="absolute inset-0 flex items-center justify-center text-neutral-500 text-xs z-0">Video Content Placeholder</div>
               <div className="absolute top-3 left-3 flex items-center gap-2 z-10 bg-black/60 px-3 py-1 rounded-full" style={{ backdropFilter: 'blur(4px)' }}>
                  <div className="flex -space-x-2"><div className="w-5 h-5 rounded-full bg-amber-500 border border-black" /><div className="w-5 h-5 rounded-full bg-blue-500 border border-black" /></div>
                  <span className="text-[9px] text-white font-semibold">ilovenavimumbai <span className="text-neutral-400">and</span> You</span>
               </div>
               <LiveComments brandName={brandName} />
            </div>
            <div className="p-3 relative z-30 bg-neutral-800">
               <div className="flex gap-3 mb-2 text-white"><Heart size={18} className="fill-red-500 text-red-500 animate-pulse" /><MessageCircle size={18} /><Share2 size={18} /></div>
               <div className="text-[10px] text-white font-bold mb-1">Liked by 12,403 others</div>
               <div className="text-[10px] text-neutral-300"><span className="text-white font-bold">ilovenavimumbai</span> The best place in town? 🙏️ We finally visited <span className="text-amber-400 font-bold">{brandHandle}</span> and it's a game changer...</div>
            </div>
         </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 }} className="max-w-lg text-left">
        <div className="inline-block px-3 py-1 bg-pink-900/30 border border-pink-500/30 rounded-full text-pink-400 text-[10px] font-mono mb-4 tracking-widest">SCENE 02: THE TRUST SHIELD</div>
        <h3 className="text-3xl md:text-5xl font-serif text-white mb-6">It's not an Ad. <br/> It's an <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Endorsement</span>.</h3>
        <p className="text-neutral-400 text-lg leading-relaxed mb-8">The power isn't in the reach; it's in the Name. <br/><br/>When people see "Navi Mumbai" (the city itself) standing next to your name, skepticism dies. You don't just get views; you get <span className="text-white">permission to lead.</span></p>
        <motion.button onClick={onNext} className="px-6 py-2 bg-white/10 hover:bg-white/20 text-white text-xs font-mono tracking-widest uppercase rounded border border-white/10">But will it convert? -&gt;</motion.button>
      </motion.div>
    </div>
  );
}

// --- STAGE 3: THE FLOOD (Adjusted Phone Size) ---
interface Notification {
  id: number;
  sender: string;
  platform: 'whatsapp' | 'instagram' | 'call';
  message: string;
  value: number;
  status: 'active' | 'captured' | 'missed';
}

function TheFlood({ brandName }: { brandName: string }) {
  const [gameState, setGameState] = useState<'idle' | 'playing' | 'meltdown' | 'glitch' | 'summary'>('idle');
  const [revenue, setRevenue] = useState(0);
  const [missedRevenue, setMissedRevenue] = useState(0);
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const scrollRef = useRef<HTMLDivElement>(null);
  
  const stateRef = useRef<'idle' | 'playing' | 'meltdown' | 'glitch' | 'summary'>(gameState);
  const missedRef = useRef(missedRevenue);

  useEffect(() => { stateRef.current = gameState; }, [gameState]);
  useEffect(() => { missedRef.current = missedRevenue; }, [missedRevenue]);

  const TICKET_SIZE = 2500;
  const LOSS_LIMIT = 100000;
  const NAMES = ["Rahul", "Priya", "Amit", "Sneha", "Vikram", "Anjali", "Rohit", "Karan", "Simran", "Deepak"];
  const MESSAGES = [
    `Is {brand} open today?`, `Price for services?`, `{brand} location??`, 
    `Called {brand} no answer...`, `Book appointment`, `Urgent query!!`, `Collab with {brand}?`
  ];

  // GAME LOOP
  useEffect(() => {
    if (gameState !== 'playing' && gameState !== 'meltdown') return;

    let spawnRate = gameState === 'meltdown' ? 80 : 800;
    const spawnTimer = setTimeout(spawn, spawnRate);

    function spawn() {
      if (stateRef.current !== 'playing' && stateRef.current !== 'meltdown') return;

      const sender = NAMES[Math.floor(Math.random() * NAMES.length)];
      const rawMsg = MESSAGES[Math.floor(Math.random() * MESSAGES.length)];
      const platform = Math.random() > 0.6 ? 'whatsapp' : Math.random() > 0.3 ? 'instagram' : 'call';
      
      const newNotif: Notification = {
        id: Date.now() + Math.random(),
        sender,
        platform,
        message: rawMsg.replace("{brand}", brandName),
        value: TICKET_SIZE,
        status: 'active'
      };

      setNotifications(prev => [...prev, newNotif]);
      
      if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;

      const failTime = stateRef.current === 'meltdown' ? 600 : 2000;
      
      setTimeout(() => {
        if (stateRef.current === 'summary' || stateRef.current === 'glitch') return;
        setNotifications(prev => prev.map(n => {
          if (n.id === newNotif.id && n.status === 'active') {
             setMissedRevenue(m => m + TICKET_SIZE);
             return { ...n, status: 'missed' };
          }
          return n;
        }));
      }, failTime);

      spawnRate = gameState === 'meltdown' ? 100 : 800;
      
      if (gameState !== 'glitch' && gameState !== 'summary') {
          setTimeout(spawn, spawnRate);
      }
    }

    return () => clearTimeout(spawnTimer);
  }, [gameState]);

  // MELTDOWN TRIGGER
  useEffect(() => {
      if (gameState === 'playing') {
          const timer = setTimeout(() => setGameState('meltdown'), 8000); 
          return () => clearTimeout(timer);
      }
  }, [gameState]);

  // CRASH CHECKER
  useEffect(() => {
    if (missedRevenue > LOSS_LIMIT && gameState !== 'glitch' && gameState !== 'summary') {
        setGameState('glitch');
        setTimeout(() => { setGameState('summary'); }, 1500);
    }
  }, [missedRevenue, gameState]);

  const handleCapture = (id: number) => {
    if (gameState === 'summary' || gameState === 'glitch') return;
    setNotifications(prev => prev.map(n => {
      if (n.id === id && n.status === 'active') {
        setRevenue(r => r + n.value);
        return { ...n, status: 'captured' };
      }
      return n;
    }));
  };

  return (
    <div className="relative h-full w-full flex flex-col items-center justify-center p-4 overflow-hidden">
      
      {/* IDLE */}
      {gameState === 'idle' && (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="text-center z-20">
          <div className="inline-block px-3 py-1 bg-amber-900/30 border border-amber-500/30 rounded-full text-amber-400 text-[10px] font-mono mb-6 tracking-widest">SCENE 03: THE FLOOD</div>
          <h3 className="text-4xl md:text-6xl font-serif text-white mb-8">Ready to <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500">Scale?</span></h3>
          <button onClick={() => setGameState('playing')} className="group relative px-8 py-4 bg-white text-black font-bold text-lg rounded-full overflow-hidden hover:scale-105 transition-transform">
            <span className="relative z-10">LAUNCH CAMPAIGN</span>
            <div className="absolute inset-0 bg-gradient-to-r from-green-400 to-emerald-500 opacity-0 group-hover:opacity-100 transition-opacity" />
          </button>
        </motion.div>
      )}

      {/* PHONE UI */}
      {(gameState === 'playing' || gameState === 'meltdown' || gameState === 'glitch') && (
        <div className="relative mt-8"> {/* Added top margin to give breathing room for the instruction */}
            
            {/* INSTRUCTION POPUP */}
            <AnimatePresence>
                {gameState === 'playing' && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="absolute -top-14 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 pointer-events-none"
                    >
                        <MousePointer2 className="text-white fill-white animate-bounce" size={24} />
                        <span className="text-white font-bold bg-black/80 px-4 py-1.5 rounded-full border border-white/20 backdrop-blur-md whitespace-nowrap shadow-xl text-sm">CLICK TO CAPTURE!</span>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div 
            initial={{ y: 100, opacity: 0 }}
            animate={gameState === 'meltdown' ? { y: 0, opacity: 1, x: [-2, 2, -2, 2, 0], transition: { repeat: Infinity, duration: 0.1 } } : { y: 0, opacity: 1 }}
            // REDUCED SIZE: w-[280px] h-[520px]
            className={`relative w-[280px] h-[520px] bg-black border-[10px] border-neutral-800 rounded-[2.5rem] shadow-2xl overflow-hidden flex flex-col ${gameState === 'glitch' ? 'animate-pulse grayscale contrast-200' : ''}`}
            >
                <div className="absolute top-0 left-1/2 -translate-x-1/2 h-6 w-20 bg-black rounded-b-xl z-30" />
                
                <div className="bg-neutral-900/90 backdrop-blur-md p-4 pt-8 border-b border-white/10 z-20 flex justify-between items-end">
                    <div><div className="text-[10px] text-neutral-400 uppercase tracking-wider">Revenue</div><div className="text-emerald-400 font-mono font-bold text-lg">₹{revenue.toLocaleString()}</div></div>
                    <div className="text-right"><div className="text-[10px] text-neutral-400 uppercase tracking-wider">Lost</div><div className="text-red-500 font-mono font-bold text-xs">₹{missedRevenue.toLocaleString()}</div></div>
                </div>

                <div ref={scrollRef} className="flex-1 overflow-y-auto p-3 space-y-2 no-scrollbar scroll-smooth relative">
                    <AnimatePresence>
                        {notifications.map((n) => (
                        <motion.button
                            key={n.id}
                            initial={{ opacity: 0, x: 50, height: 0 }} animate={{ opacity: 1, x: 0, height: "auto" }} exit={{ opacity: 0, scale: 0.5 }}
                            onClick={() => handleCapture(n.id)} disabled={n.status !== 'active'}
                            className={`w-full p-2.5 rounded-lg border flex items-center gap-3 text-left transition-all relative overflow-hidden ${n.status === 'active' ? 'bg-white/10 border-white/10 hover:bg-white/20 active:scale-95 cursor-pointer' : ''} ${n.status === 'captured' ? 'bg-green-900/20 border-green-500/30 opacity-50' : ''} ${n.status === 'missed' ? 'bg-red-900/20 border-red-500/30 opacity-50' : ''}`}
                        >
                            <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white shrink-0 ${n.platform === 'whatsapp' ? 'bg-green-500' : n.platform === 'instagram' ? 'bg-pink-600' : 'bg-blue-500'}`}>
                                {n.platform === 'whatsapp' ? <MessageCircle size={14} /> : n.platform === 'instagram' ? <Heart size={14} /> : <ThumbsUp size={14} />}
                            </div>
                            <div className="flex-1 min-w-0">
                                <div className="flex justify-between items-center mb-0.5"><span className="font-bold text-white text-xs truncate">{n.sender}</span><span className="text-[8px] text-neutral-400">now</span></div>
                                <p className="text-[10px] text-neutral-300 truncate">{n.message}</p>
                            </div>
                            {n.status === 'captured' && <div className="absolute inset-0 flex items-center justify-center bg-green-500/80 text-white font-bold text-[10px] tracking-widest backdrop-blur-sm">CAPTURED</div>}
                            {n.status === 'missed' && <div className="absolute inset-0 flex items-center justify-center bg-red-500/80 text-white font-bold text-[10px] tracking-widest backdrop-blur-sm">MISSED</div>}
                        </motion.button>
                        ))}
                    </AnimatePresence>
                    {gameState === 'meltdown' && (
                        <div className="sticky bottom-0 w-full p-1.5 bg-red-600 text-white text-center text-[10px] font-bold animate-pulse rounded-md shadow-lg z-50">⚠ SYSTEM OVERLOAD ⚠</div>
                    )}
                </div>
                
                {gameState === 'glitch' && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="absolute inset-0 z-50 bg-black flex items-center justify-center">
                        <div className="text-red-500 font-mono text-xl font-bold tracking-widest scale-150 animate-pulse">CRITICAL ERROR</div>
                    </motion.div>
                )}
            </motion.div>
        </div>
      )}

      {/* SUMMARY */}
      {gameState === 'summary' && (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="relative z-30 max-w-3xl bg-black/90 p-8 md:p-12 rounded-3xl border border-neutral-800 text-center backdrop-blur-xl shadow-2xl">
          <div className="inline-block px-3 py-1 bg-red-900/30 border border-red-500/30 rounded-full text-red-400 text-[10px] font-mono mb-6 tracking-widest">SYSTEM CRASH REPORT</div>
          
          <h3 className="text-3xl md:text-5xl font-serif text-white mb-6">
             You Lost <span className="text-red-500">₹{missedRef.current.toLocaleString()}</span> in 12 Seconds.
          </h3>
          
          <div className="text-neutral-400 text-lg md:text-xl mb-10 leading-relaxed max-w-2xl mx-auto space-y-6 text-left border-l-2 border-amber-500/30 pl-6">
             <p><span className="text-white font-bold">The Problem:</span> Your ads work. But your operations are stuck in the past. You can't type fast enough to catch the flood.</p>
             <p><span className="text-white font-bold">The Reality:</span> Every uncaptured lead is a gift to your competitor. You don't need more leads. You need <span className="text-amber-500">Infrastructure</span>.</p>
             <p><span className="text-white font-bold">The Solution:</span> We don't just send traffic. We install the <span className="text-white border-b border-amber-500">Monopoly Protocol</span>—an automated system that captures, qualifies, and closes while you sleep.</p>
          </div>

          <button onClick={() => { setNotifications([]); setRevenue(0); setMissedRevenue(0); setGameState('idle'); }} className="text-amber-500 text-xs font-mono tracking-widest hover:text-white transition-colors uppercase border-b border-amber-500/30 pb-1">
             Re-Initialize Protocol
          </button>
        </motion.div>
      )}

    </div>
  );
}

// --- MAIN CONTROLLER ---
export default function Investment({ brandName }: { brandName?: string }) {
  const [stage, setStage] = useState(0);
  const containerRef = useRef<HTMLElement>(null);
  const isInView = useInView(containerRef, { amount: 0.6, once: true });
  const finalBrandName = brandName || "YOUR BRAND";

  return (
    <section ref={containerRef} className="h-screen w-full bg-black overflow-hidden relative border-t border-white/5">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(20,20,20,1)_0%,black_60%)] z-0" />
      <AnimatePresence mode="wait">
        {stage === 0 && <motion.div key="gate" exit={{ opacity: 0, scale: 1.05 }} transition={{ duration: 0.4 }} className="absolute inset-0 z-10"><TheGate onStart={() => setStage(1)} isInView={isInView} /></motion.div>}
        {stage === 1 && <motion.div key="search" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.4 }} className="absolute inset-0 z-10"><SearchReality onNext={() => setStage(2)} brandName={finalBrandName} /></motion.div>}
        {stage === 2 && <motion.div key="social" initial={{ opacity: 0, x: 100 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -100 }} transition={{ duration: 0.4 }} className="absolute inset-0 z-10"><SocialShift onNext={() => setStage(3)} brandName={finalBrandName} /></motion.div>}
        {stage === 3 && <motion.div key="flood" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.4 }} className="absolute inset-0 z-10"><TheFlood brandName={finalBrandName} /></motion.div>}
      </AnimatePresence>
      {stage > 0 && <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">{[1, 2, 3].map(s => <div key={s} className={`h-1 rounded-full transition-all duration-300 ${stage === s ? 'w-8 bg-amber-500' : 'w-2 bg-neutral-800'}`} />)}</div>}
    </section>
  );
}