'use client';
import { motion } from 'framer-motion';
import React from 'react';

interface ButtonProps {
  children: React.ReactNode;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
  className?: string;
}

export default function PremiumButton({ children, onClick, className }: ButtonProps) {
  // NOTE: We removed the useAudio hook here because AudioManager 
  // now handles the sound globally for ALL buttons.
  
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative group px-10 py-5 
        bg-black/40 
        border border-white/10 
        overflow-hidden 
        rounded-sm
        transition-colors duration-300
        ${className || ''}
      `}
    >
      {/* 1. Shine Effect */}
      <div className="absolute inset-0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000 ease-in-out bg-gradient-to-r from-transparent via-white/10 to-transparent skew-x-12 pointer-events-none will-change-transform" />
      
      {/* 2. Amber Glow */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-amber-500/10 pointer-events-none" />
      
      {/* 3. Text Content */}
      <span className="relative z-10 font-sans font-bold tracking-[0.2em] text-xs uppercase text-white/80 group-hover:text-white transition-colors">
        {children}
      </span>
    </motion.button>
  );
}