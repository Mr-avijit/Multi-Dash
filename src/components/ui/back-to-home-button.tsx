import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import { Home } from 'lucide-react';

interface BackToHomeButtonProps {
    className?: string;
    /** If true, always renders regardless of URL params */
    alwaysShow?: boolean;
}

export function BackToHomeButton({ className = '', alwaysShow = false }: BackToHomeButtonProps) {
    const navigate = useNavigate();
    const location = useLocation();

    // Render if alwaysShow OR if URL has a 'view' parameter
    if (!alwaysShow && !location.search.includes('view=')) {
        return null;
    }

    return (
        <motion.button
            id="back-to-home-btn"
            onClick={() => navigate('/')}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            whileHover={{ scale: 1.12 }}
            whileTap={{ scale: 0.92 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            title="Back to Home"
            aria-label="Back to Home"
            className={`
        fixed top-4 left-4 z-[110]
        w-10 h-10
        flex items-center justify-center
        bg-white dark:bg-neutral-900
        border border-slate-200 dark:border-neutral-700
        shadow-md
        hover:shadow-lg hover:border-indigo-300 dark:hover:border-indigo-600
        text-slate-500 dark:text-slate-400
        hover:text-indigo-600 dark:hover:text-indigo-400
        rounded-full
        transition-all duration-200
        cursor-pointer
        ${className}
      `}
        >
            <Home size={18} strokeWidth={2} />
        </motion.button>
    );
}
