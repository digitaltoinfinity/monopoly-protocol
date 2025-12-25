'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ShieldCheck } from 'lucide-react';

export default function Header() {
    const { scrollY } = useScroll();
    const rotate = useTransform(scrollY, [0, 1000], [0, 360]);

    return (
        <header className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-6 py-4 border-b border-white/5 backdrop-blur-md bg-black/40">
            <div className="font-serif text-xl md:text-2xl font-bold tracking-tighter text-white">The Monopoly Protocol</div>
            <div className="flex items-center gap-2">
                <span className="hidden md:block text-xs uppercase tracking-widest text-white/50">Verified by I Love Navi Mumbai</span>
                <motion.div style={{ rotate }} className="relative text-amber-400">
                    <div className="w-10 h-10 border border-amber-500/30 rounded-full flex items-center justify-center bg-black/50 shadow-[0_0_15px_rgba(234,179,8,0.3)]">
                        <ShieldCheck size={18} />
                        {/* The Heartbeat Dot */}
                        <span className="absolute top-0 right-0 flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-500"></span>
                        </span>
                    </div>
                </motion.div>
            </div>
        </header>
    );
}