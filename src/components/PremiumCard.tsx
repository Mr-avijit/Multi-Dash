import React from 'react';
import { motion } from 'motion/react';

interface PremiumCardProps {
  number: string;
  className?: string;
}

export function PremiumCard({ number, className = '' }: PremiumCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -5, scale: 1.02 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      className={`
        relative overflow-hidden
        bg-white rounded-3xl 
        shadow-[0_10px_40px_-10px_rgba(0,0,0,0.05)] 
        hover:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.1)]
        border border-slate-50
        p-8 flex items-center justify-center
        group cursor-pointer
        ${className}
      `}
    >
      {/* Decorative Gradient Blob */}
      <div className="absolute -top-20 -right-20 w-64 h-64 bg-gradient-to-br from-blue-50 to-purple-50 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
      
      {/* Serial Number */}
      <div className="relative z-10 flex flex-col items-center">
        <span className="text-8xl font-light tracking-tighter text-slate-200 group-hover:text-slate-800 transition-colors duration-500 select-none font-mono">
          {number}
        </span>
        <div className="h-1 w-12 bg-slate-100 group-hover:bg-blue-500 mt-4 rounded-full transition-all duration-500 group-hover:w-24" />
      </div>

      {/* Subtle Corner Accent */}
      <div className="absolute bottom-6 right-6 opacity-0 group-hover:opacity-100 transition-all duration-500 translate-y-2 group-hover:translate-y-0">
        <div className="w-2 h-2 bg-blue-500 rounded-full" />
      </div>
    </motion.div>
  );
}
