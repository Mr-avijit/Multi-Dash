import { useCallback, useRef, useState, HTMLAttributes } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

interface RippleButtonProps extends HTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  className?: string;
  disabled?: boolean;
}

export function RippleButton({ children, className = "", disabled, ...props }: RippleButtonProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripple, setRipple] = useState<{x: number, y: number, size: number, key: number, isLeaving?: boolean} | null>(null);
  const [isHovered, setIsHovered] = useState(false);

  const createRipple = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    if (isHovered || !buttonRef.current || disabled) return;
    setIsHovered(true);

    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setRipple({ x, y, size, key: Date.now() });
  }, [isHovered, disabled]);

  const removeRipple = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    if (event.target !== event.currentTarget || disabled) return;
    setIsHovered(false);
    
    if (!buttonRef.current) return;
    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height) * 2;
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setRipple({ x, y, size, key: Date.now(), isLeaving: true });
  }, [disabled]);

  const handleMouseMove = useCallback((event: React.MouseEvent<HTMLButtonElement>) => {
    if (!buttonRef.current || !isHovered || !ripple || disabled) return;

    const button = buttonRef.current;
    const rect = button.getBoundingClientRect();
    const x = event.clientX - rect.left;
    const y = event.clientY - rect.top;

    setRipple(prev => prev ? { ...prev, x, y } : null);
  }, [isHovered, ripple, disabled]);

  return (
    <button
      ref={buttonRef}
      className={cn(
        "relative flex items-center justify-center overflow-hidden rounded-xl shadow-sm border px-8 py-3 text-sm font-bold transition-colors duration-[600ms]",
        disabled ? "opacity-50 cursor-not-allowed bg-slate-100 dark:bg-neutral-800 border-slate-200 dark:border-neutral-700 text-slate-400 dark:text-slate-500 shadow-none" : "border-blue-200 bg-blue-50 text-blue-600 dark:border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400 hover:text-white dark:hover:text-slate-900 border-dashed",
        className
      )}
      onMouseEnter={(e) => {
        if (e.target === e.currentTarget) {
          createRipple(e);
        }
      }}
      onMouseLeave={(e) => {
        if (e.target === e.currentTarget) {
          removeRipple(e);
        }
      }}
      onMouseMove={handleMouseMove}
      disabled={disabled}
      {...props}
    >
      <span className="relative z-[2] flex items-center">{children}</span>
      
      <AnimatePresence>
        {ripple && (
          <motion.span
            key={ripple.key}
            className="absolute rounded-full bg-blue-600 dark:bg-blue-400 pointer-events-none z-[1]"
            style={{
              width: ripple.size,
              height: ripple.size,
              left: ripple.x,
              top: ripple.y,
              x: '-50%',
              y: '-50%',
            }}
            initial={{ scale: 0, opacity: 1 }}
            animate={{ 
              scale: ripple.isLeaving ? 0 : 1,
              x: '-50%',
              y: '-50%',
            }}
            exit={{ scale: 0, opacity: 1 }}
            transition={{ 
              duration: 0.6, 
              ease: "easeOut",
            }}
            onAnimationComplete={() => {
              if (ripple.isLeaving) {
                setRipple(null);
              }
            }}
          />
        )}
      </AnimatePresence>
    </button>
  );
}
