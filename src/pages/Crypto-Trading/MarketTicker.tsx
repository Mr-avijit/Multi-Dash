import React from 'react';
import { motion } from 'motion/react';
import { TrendingUp, TrendingDown } from 'lucide-react';
import { cn } from '@/lib/utils';

const MARKET_DATA = [
    { symbol: 'BTC', price: '$64,230.50', change: '+2.4%', isUp: true, data: [40, 45, 42, 50, 48, 55, 60] },
    { symbol: 'ETH', price: '$3,420.20', change: '+1.8%', isUp: true, data: [30, 32, 35, 33, 38, 40, 42] },
    { symbol: 'SOL', price: '$145.80', change: '-0.5%', isUp: false, data: [60, 58, 55, 52, 54, 50, 48] },
    { symbol: 'BNB', price: '$580.40', change: '+0.8%', isUp: true, data: [40, 42, 41, 44, 43, 46, 45] },
    { symbol: 'XRP', price: '$0.52', change: '-1.2%', isUp: false, data: [50, 48, 49, 45, 44, 42, 40] },
    { symbol: 'ADA', price: '$0.45', change: '+3.1%', isUp: true, data: [20, 25, 22, 30, 28, 35, 38] },
    { symbol: 'AVAX', price: '$35.20', change: '-2.4%', isUp: false, data: [70, 65, 68, 60, 58, 55, 50] },
    { symbol: 'DOGE', price: '$0.15', change: '+5.5%', isUp: true, data: [10, 15, 12, 18, 20, 25, 28] },
    { symbol: 'DOT', price: '$7.80', change: '-0.8%', isUp: false, data: [45, 44, 46, 42, 40, 38, 35] },
    { symbol: 'LINK', price: '$18.50', change: '+1.4%', isUp: true, data: [35, 38, 36, 40, 42, 45, 48] },
];

const generateSparkline = (data: number[], isUp: boolean) => {
    const min = Math.min(...data);
    const max = Math.max(...data);
    const range = max - min || 1;
    const width = 48;
    const height = 16;

    const points = data.map((val, i) => {
        const x = (i / (data.length - 1)) * width;
        const y = height - ((val - min) / range) * height;
        return `${x},${y}`;
    }).join(' ');

    const color = isUp ? '#10b981' : '#ef4444';

    return (
        <svg width={width} height={height} className="overflow-visible ml-1 shrink-0">
            <polyline
                points={points}
                fill="none"
                stroke={color}
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    );
};

export function MarketTicker() {
    // Duplicate data to create a seamless infinite loop
    const tickerItems = [...MARKET_DATA, ...MARKET_DATA, ...MARKET_DATA, ...MARKET_DATA];

    return (
        <div className="w-full bg-white dark:bg-[#0a0a0a] border-b border-slate-200 dark:border-neutral-800/80 py-2.5 overflow-hidden flex items-center z-50 shrink-0 shadow-sm relative">
            {/* Premium Edge Fades */}
            <div className="absolute left-0 top-0 bottom-0 w-12 bg-gradient-to-r from-white to-transparent dark:from-[#0a0a0a] z-10 pointer-events-none" />
            <div className="absolute right-0 top-0 bottom-0 w-12 bg-gradient-to-l from-white to-transparent dark:from-[#0a0a0a] z-10 pointer-events-none" />

            <motion.div
                className="flex whitespace-nowrap w-max"
                animate={{ x: ["0%", "-50%"] }}
                transition={{
                    repeat: Infinity,
                    ease: "linear",
                    duration: 120, // Much slower and smoother animation
                }}
            >
                {tickerItems.map((item, index) => (
                    <div
                        key={`${item.symbol}-${index}`}
                        className="flex items-center gap-2 sm:gap-3 px-4 sm:px-6 border-r border-slate-100 dark:border-neutral-800/80 hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors cursor-pointer group"
                    >
                        <span className="font-extrabold text-slate-800 dark:text-slate-200 text-xs sm:text-sm tracking-wide">{item.symbol}</span>
                        <span className="text-slate-600 dark:text-slate-400 font-medium text-xs sm:text-sm">{item.price}</span>
                        <span className={cn(
                            "flex items-center text-[10px] sm:text-xs font-bold px-1.5 sm:px-2 py-0.5 rounded-full",
                            item.isUp ? "text-green-700 bg-green-50 dark:bg-green-500/10 dark:text-green-400" : "text-red-700 bg-red-50 dark:bg-red-500/10 dark:text-red-400"
                        )}>
                            {item.change}
                        </span>
                        <div className="hidden sm:block opacity-80 group-hover:opacity-100 transition-opacity">
                            {generateSparkline(item.data, item.isUp)}
                        </div>
                    </div>
                ))}
            </motion.div>
        </div>
    );
}
