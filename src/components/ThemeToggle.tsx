import { motion, AnimatePresence } from 'motion/react';
import { Icon } from '@iconify/react';

interface ThemeToggleProps {
  isDarkMode?: boolean;
  toggleTheme?: () => void;
  className?: string;
}

export function ThemeToggle({ isDarkMode, toggleTheme, className }: ThemeToggleProps) {
  return (
    <button
      onClick={toggleTheme}
      className={`relative p-2.5 rounded-xl border border-slate-200/60 dark:border-neutral-800/60 hover:border-slate-300 dark:hover:border-neutral-700 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md transition-all duration-300 group overflow-hidden ${className ?? ''} shadow-sm hover:shadow-md active:scale-95`}
      aria-label="Toggle theme"
    >
      <div className="relative w-5 h-5 flex items-center justify-center">
        <AnimatePresence mode="wait" initial={false}>
          {!isDarkMode ? (
            <motion.div
              key="sun"
              initial={{ rotate: -90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: 90, scale: 0, opacity: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                mass: 1
              }}
              className="absolute text-amber-500"
            >
              <Icon icon="solar:sun-2-bold-duotone" className="size-5" />
              {/* Subtle Sun Rays Animation */}
              <motion.div
                animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
                transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-amber-400/20 blur-lg rounded-full -z-10"
              />
            </motion.div>
          ) : (
            <motion.div
              key="moon"
              initial={{ rotate: 90, scale: 0, opacity: 0 }}
              animate={{ rotate: 0, scale: 1, opacity: 1 }}
              exit={{ rotate: -90, scale: 0, opacity: 0 }}
              transition={{ 
                type: "spring", 
                stiffness: 200, 
                damping: 15,
                mass: 1
              }}
              className="absolute text-blue-400"
            >
              <Icon icon="solar:moon-bold-duotone" className="size-5" />
              {/* Subtle Moon Glow Animation */}
              <motion.div
                animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute inset-0 bg-blue-500/20 blur-lg rounded-full -z-10"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative inner highlight */}
      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/5 to-white/10 dark:via-white/2 dark:to-white/5 pointer-events-none" />
    </button>
  );
}
