import React, { useEffect, useRef } from 'react';
import { Search, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface SearchPopupProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SearchPopup({ isOpen, onClose }: SearchPopupProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
      }, 100);
    }
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60]"
            onClick={onClose}
          />
          <motion.div
            initial={{ opacity: 0, y: -20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, scale: 0.95 }}
            className="fixed top-24 left-4 right-4 md:left-1/2 md:-translate-x-1/2 md:w-[600px] bg-white dark:bg-neutral-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-neutral-800 z-[70] overflow-hidden"
          >
            <div className="flex items-center p-4 gap-3 border-b border-slate-100 dark:border-neutral-800">
              <Search className="text-slate-400 w-5 h-5" />
              <input
                ref={inputRef}
                type="text"
                placeholder="Search anything..."
                className="flex-1 bg-transparent border-none outline-none text-lg text-slate-800 dark:text-slate-200 placeholder:text-slate-400"
              />
              <button 
                onClick={onClose}
                className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-full transition-colors"
              >
                <X className="text-slate-500 w-5 h-5" />
              </button>
            </div>
            <div className="p-4">
              <div className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Recent Searches</div>
              <div className="flex flex-col gap-2">
                {['Analytics', 'User Reports', 'Settings', 'Billing'].map((item) => (
                  <button key={item} className="flex items-center gap-3 p-2 hover:bg-slate-50 dark:hover:bg-neutral-800 rounded-lg text-left transition-colors group">
                    <div className="w-8 h-8 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                      <Search className="w-4 h-4" />
                    </div>
                    <span className="text-slate-600 dark:text-slate-300">{item}</span>
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
