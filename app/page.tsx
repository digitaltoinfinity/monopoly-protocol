'use client';
import dynamic from 'next/dynamic';
import { Suspense, useState, useEffect } from 'react';
import { AnimatePresence } from 'framer-motion';
import Header from '@/components/sections/Header';
import Hero from '@/components/sections/Hero';
import Preloader from '@/components/ui/Preloader';
import CustomCursor from '@/components/ui/CustomCursor';
import AudioManager, { useAudio } from '@/components/ui/AudioManager';

// --- DYNAMIC IMPORTS (Lazy Loading) ---
const Problem = dynamic(() => import('@/components/sections/Problem'), { 
  loading: () => <div className="h-screen bg-luxury-black" />,
  ssr: false 
});
const ThreeEngines = dynamic(() => import('@/components/sections/ThreeEngines'), { 
  loading: () => <div className="h-[300vh] bg-luxury-black" />,
  ssr: false 
});
const UnfairAdvantage = dynamic(() => import('@/components/sections/UnfairAdvantage'), { 
  loading: () => <div className="h-screen bg-black" />,
  ssr: false 
});
const GrowthSimulator = dynamic(() => import('@/components/sections/GrowthSimulator'), { 
  loading: () => <div className="h-screen bg-black" />,
  ssr: false 
});
const Investment = dynamic(() => import('@/components/sections/Investment'), { 
  loading: () => <div className="h-screen bg-black" />,
  ssr: false 
});

// --- INNER CONTENT (Needs access to AudioContext) ---
function MainContent() {
  const [brandName, setBrandName] = useState("YOUR BRAND");
  const [isLoading, setIsLoading] = useState(true);
  
  // GET AUDIO HOOK
  const audio = useAudio(); 

  // LOCK SCROLL DURING PRELOADER
  useEffect(() => {
    if (isLoading) document.body.style.overflow = 'hidden';
    else document.body.style.overflow = 'unset';
  }, [isLoading]);

  // HANDLE "ENTER PROTOCOL" CLICK
  const handleStart = () => {
    audio?.playClick();      // Mechanical Click Sound
    audio?.startAmbience();  // Start the Drone Loop
    setIsLoading(false);
  };

  return (
    <main className="bg-luxury-black min-h-screen text-white selection:bg-amber-500/30 selection:text-amber-200">
      
      {/* 1. GLOBAL UI ELEMENTS */}
      <CustomCursor />

      {/* 2. BOOT SEQUENCE */}
      <AnimatePresence mode="wait">
        {isLoading && (
          <Preloader onComplete={handleStart} />
        )}
      </AnimatePresence>

      {/* 3. MAIN SECTIONS */}
      <Header />
      <Hero />
      
      <Suspense fallback={<div className="h-screen bg-luxury-black" />}>
        <Problem />
      </Suspense>

      <Suspense fallback={<div className="h-[300vh] bg-luxury-black" />}>
        <ThreeEngines />
      </Suspense>

      <Suspense fallback={<div className="h-screen bg-black" />}>
        <UnfairAdvantage />
      </Suspense>

      <Suspense fallback={<div className="h-screen bg-black" />}>
        {/* Pass Setter to Simulator */}
        <GrowthSimulator onBrandUpdate={setBrandName} />
      </Suspense>
      
      <section className="min-h-screen flex items-center bg-neutral-950">
        <Suspense fallback={<div className="h-screen bg-neutral-950 flex items-center justify-center">
            <div className="w-12 h-12 border-t-2 border-amber-500 rounded-full animate-spin" />
        </div>}>
          {/* Pass Data to Investment */}
          <Investment brandName={brandName} />
        </Suspense>
      </section>

      <footer className="py-24 text-center border-t border-white/5 bg-neutral-950 flex flex-col justify-center min-h-[50vh]">
        <h2 className="font-serif text-3xl md:text-4xl mb-8">Are You The Market Leader?</h2>
        <div className="flex flex-wrap justify-center gap-4 font-mono text-sm">
          <span className="px-4 py-2 bg-green-900/20 text-green-400 border border-green-900/50 rounded-full">REAL ESTATE: OPEN</span>
          <span className="px-4 py-2 bg-red-900/20 text-red-400 border border-red-900/50 rounded-full">IVF: WAITLIST</span>
        </div>
        <p className="mt-12 text-neutral-600 text-xs uppercase tracking-widest">© 2024 Digital To Infinity. All Rights Reserved.</p>
      </footer>
    </main>
  );
}

// --- ROOT COMPONENT (Providers) ---
export default function Home() {
  return (
    <AudioManager>
      <MainContent />
    </AudioManager>
  );
}