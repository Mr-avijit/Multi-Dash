import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DashboardLoaderProps {
    /** Name shown inside the loading screen, e.g. "Finance & Banking" */
    name: string;
    /** Hex or HSL string used to tint the loader. e.g. "140 70% 40%" */
    themeColor?: string;
    /** How long (ms) to show the loader before revealing content. Default 1400. */
    duration?: number;
    children: React.ReactNode;
}

/**
 * Wraps a dashboard page. Shows a branded full-screen loading animation on
 * first mount, then reveals children after `duration` ms.
 *
 * Data / menus are NOT stored here — this is purely a visual loading gate.
 */
export function DashboardLoader({
    name,
    themeColor = '215 70% 50%',
    duration = 1400,
    children,
}: DashboardLoaderProps) {
    const [ready, setReady] = useState(false);

    useEffect(() => {
        const t = setTimeout(() => setReady(true), duration);
        return () => clearTimeout(t);
    }, [duration]);

    return (
        <>
            <AnimatePresence>
                {!ready && (
                    <motion.div
                        key="dashboard-loader"
                        initial={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.04 }}
                        transition={{ duration: 0.45, ease: [0.4, 0, 0.2, 1] }}
                        className="fixed inset-0 z-[9998] flex flex-col items-center justify-center"
                        style={{
                            background: `linear-gradient(135deg, hsl(${themeColor} / 0.92) 0%, hsl(${themeColor} / 0.7) 100%)`,
                            backdropFilter: 'blur(16px)',
                        }}
                    >
                        {/* Outer pulsing rings */}
                        <div className="relative flex items-center justify-center mb-8">
                            {[1.8, 1.45, 1.1].map((scale, i) => (
                                <motion.div
                                    key={i}
                                    className="absolute rounded-full bg-white"
                                    style={{ width: 56, height: 56 }}
                                    animate={{ scale: [scale, scale + 0.25, scale], opacity: [0.15, 0.05, 0.15] }}
                                    transition={{ duration: 2, repeat: Infinity, delay: i * 0.22, ease: 'easeInOut' }}
                                />
                            ))}

                            {/* Spinning arc */}
                            <motion.div
                                animate={{ rotate: 360 }}
                                transition={{ duration: 1.1, repeat: Infinity, ease: 'linear' }}
                                className="w-14 h-14 rounded-full"
                                style={{
                                    border: '3px solid rgba(255,255,255,0.2)',
                                    borderTopColor: 'white',
                                }}
                            />

                            {/* Center dot */}
                            <motion.div
                                animate={{ scale: [0.85, 1.1, 0.85] }}
                                transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
                                className="absolute w-5 h-5 rounded-full bg-white/80"
                            />
                        </div>

                        {/* Text */}
                        <motion.h2
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.15 }}
                            className="text-white font-bold text-2xl tracking-wide drop-shadow-lg"
                        >
                            {name}
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 6 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.25 }}
                            className="text-white/65 text-sm mt-1.5 font-medium tracking-wide"
                        >
                            Loading dashboard…
                        </motion.p>

                        {/* Progress bar */}
                        <div className="mt-10 w-48 h-1 rounded-full bg-white/20 overflow-hidden">
                            <motion.div
                                className="h-full rounded-full bg-white"
                                initial={{ width: '0%' }}
                                animate={{ width: '100%' }}
                                transition={{ duration: duration / 1000, ease: [0.4, 0, 0.6, 1] }}
                            />
                        </div>

                        {/* Dots row */}
                        <div className="mt-4 flex gap-1.5">
                            {[0, 0.18, 0.36].map((delay, i) => (
                                <motion.div
                                    key={i}
                                    className="w-1.5 h-1.5 rounded-full bg-white/50"
                                    animate={{ opacity: [0.3, 1, 0.3], scale: [0.8, 1.2, 0.8] }}
                                    transition={{ duration: 0.9, repeat: Infinity, delay }}
                                />
                            ))}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Actual page content — pre-render in background, revealed after loader */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: ready ? 1 : 0 }}
                transition={{ duration: 0.4 }}
            >
                {children}
            </motion.div>
        </>
    );
}
