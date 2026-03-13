import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    Coins,
    Settings2,
    Network,
    CheckCircle2,
    ChevronRight,
    ArrowRight,
    ShieldAlert,
    Zap,
    Activity,
    ArrowLeft,
    Search,
    SlidersHorizontal,
    Server
} from 'lucide-react';
import { cn } from '@/lib/utils';

const STEPS = [
    { id: 'assets', label: 'Select Assets', icon: Coins },
    { id: 'rules', label: 'Trading Rules', icon: Settings2 },
    { id: 'liquidity', label: 'Liquidity & Network', icon: Network },
    { id: 'review', label: 'Review & Deploy', icon: CheckCircle2 }
];

const MOCK_ASSETS = [
    { symbol: 'BTC', name: 'Bitcoin', type: 'Crypto', network: 'Bitcoin' },
    { symbol: 'ETH', name: 'Ethereum', type: 'Crypto', network: 'ERC20' },
    { symbol: 'USDT', name: 'Tether', type: 'Stablecoin', network: 'Multi' },
    { symbol: 'USDC', name: 'USD Coin', type: 'Stablecoin', network: 'Multi' },
    { symbol: 'SOL', name: 'Solana', type: 'Crypto', network: 'SPL' },
    { symbol: 'XRP', name: 'Ripple', type: 'Crypto', network: 'Ripple' },
];

export function AddTradingPair() {
    const [currentStep, setCurrentStep] = useState(0);
    const [direction, setDirection] = useState(1);
    const [isDeploying, setIsDeploying] = useState(false);
    const [deploySuccess, setDeploySuccess] = useState(false);

    // Form State
    const [baseAsset, setBaseAsset] = useState<{ symbol: string, name: string, network: string } | null>(null);
    const [quoteAsset, setQuoteAsset] = useState<{ symbol: string, name: string, network: string } | null>(null);
    const [fees, setFees] = useState({ maker: '0.1', taker: '0.15' });
    const [limits, setLimits] = useState({ minOrder: '10', maxOrder: '1000000', tickSize: '0.01' });

    const nextStep = () => {
        if (currentStep < STEPS.length - 1) {
            setDirection(1);
            setCurrentStep(prev => prev + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 0) {
            setDirection(-1);
            setCurrentStep(prev => prev - 1);
        }
    };

    const handleDeploy = () => {
        setIsDeploying(true);
        // Simulate deployment
        setTimeout(() => {
            setIsDeploying(false);
            setDeploySuccess(true);
        }, 2500);
    };

    // Variants for soft, smooth transitions
    const stepVariants: any = {
        enter: (dir: number) => ({
            x: dir > 0 ? 30 : -30,
            opacity: 0,
            scale: 0.98,
            filter: 'blur(8px)',
        }),
        center: {
            x: 0,
            opacity: 1,
            scale: 1,
            filter: 'blur(0px)',
        },
        exit: (dir: number) => ({
            x: dir > 0 ? -30 : 30,
            opacity: 0,
            scale: 0.98,
            filter: 'blur(8px)',
        })
    };

    const containerVariants: any = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: { staggerChildren: 0.1 }
        }
    };

    const itemVariants: any = {
        hidden: { opacity: 0, y: 15 },
        show: { opacity: 1, y: 0, transition: { type: "spring" as const, stiffness: 300, damping: 24 } }
    };


    return (
        <div className="w-full max-w-7xl mx-auto h-[calc(100vh-6rem)] relative flex flex-col pt-4">

            {/* HEADER SECTION - Premium feel with soft glow */}
            <div className="flex items-center justify-between mb-8 shrink-0 relative z-10">
                <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white flex items-center gap-3 tracking-tight">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-[0_0_20px_rgba(59,130,246,0.3)]">
                            <Zap className="w-5 h-5 text-white" />
                        </div>
                        Deploy Trading Pair
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 mt-2 text-sm font-medium">
                        Configure, validate, and launch a new spot market securely.
                    </p>
                </motion.div>

                {/* Progress Tracker - Premium pills */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5, delay: 0.1 }}
                    className="hidden md:flex items-center space-x-1.5 bg-white dark:bg-neutral-900 p-1.5 rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-100 dark:border-white/5"
                >
                    {STEPS.map((step, idx) => {
                        const Icon = step.icon;
                        const isActive = currentStep === idx;
                        const isPast = currentStep > idx;

                        return (
                            <React.Fragment key={step.id}>
                                <div className={cn(
                                    "flex items-center space-x-2 px-4 py-2 rounded-xl transition-all duration-500",
                                    isActive ? "bg-blue-50 dark:bg-blue-500/10 text-blue-600 dark:text-blue-400 shadow-sm" :
                                        isPast ? "text-slate-600 dark:text-slate-300" : "text-slate-400 dark:text-slate-600"
                                )}>
                                    <Icon className={cn("w-4 h-4 transition-transform duration-300", isActive && "scale-110")} />
                                    <span className={cn("text-sm font-semibold", isActive ? "" : "font-medium")}>{step.label}</span>
                                </div>
                                {idx < STEPS.length - 1 && (
                                    <div className="w-3 h-[2px] rounded-full bg-slate-100 dark:bg-white/5" />
                                )}
                            </React.Fragment>
                        );
                    })}
                </motion.div>
            </div>

            {deploySuccess ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9, y: 20 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    transition={{ type: "spring", damping: 20, stiffness: 100 }}
                    className="flex-1 flex flex-col items-center justify-center bg-white dark:bg-neutral-900 rounded-3xl border border-slate-100 dark:border-white/5 shadow-[0_20px_40px_-15px_rgba(0,0,0,0.05)] relative overflow-hidden"
                >
                    {/* Soft background glow */}
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-green-500/10 blur-[100px] rounded-full point-events-none" />

                    <motion.div
                        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", damping: 15, delay: 0.2 }}
                        className="w-24 h-24 rounded-2xl bg-gradient-to-br from-green-400 to-emerald-600 flex items-center justify-center mb-6 shadow-[0_0_30px_rgba(34,197,94,0.3)] relative z-10"
                    >
                        <CheckCircle2 className="w-12 h-12 text-white" />
                    </motion.div>

                    <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-3 tracking-tight relative z-10">Market Live</h2>
                    <p className="text-slate-500 dark:text-slate-400 mb-10 max-w-md text-center text-lg relative z-10">
                        The <span className="font-bold text-slate-800 dark:text-slate-200">{baseAsset?.symbol}/{quoteAsset?.symbol}</span> trading pair is now actively syncing with the matching engine.
                    </p>

                    <div className="flex gap-4 relative z-10">
                        <button
                            onClick={() => {
                                setDeploySuccess(false);
                                setCurrentStep(0);
                                setBaseAsset(null);
                                setQuoteAsset(null);
                            }}
                            className="px-6 py-3 rounded-xl border border-slate-200 dark:border-white/10 hover:bg-slate-50 dark:hover:bg-white/5 text-slate-700 dark:text-white transition-all font-semibold shadow-sm"
                        >
                            Deploy Another
                        </button>
                        <button className="px-6 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white transition-all font-semibold shadow-[0_10px_20px_-10px_rgba(59,130,246,0.5)]">
                            View Final Orderbook
                        </button>
                    </div>
                </motion.div>
            ) : (
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0 relative z-10">

                    {/* Main Wizard Area */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5 }}
                        className="lg:col-span-2 flex flex-col bg-white dark:bg-neutral-900 rounded-3xl border border-slate-100 dark:border-white/5 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.2)] overflow-hidden"
                    >

                        {/* Step Content */}
                        <div className="flex-1 overflow-y-auto p-8 lg:p-12 relative">
                            <AnimatePresence custom={direction} mode="wait">
                                <motion.div
                                    key={currentStep}
                                    custom={direction}
                                    variants={stepVariants}
                                    initial="enter"
                                    animate="center"
                                    exit="exit"
                                    transition={{ type: 'spring', stiffness: 260, damping: 28 }}
                                    className="w-full h-full"
                                >

                                    {/* STEP 1: ASSETS */}
                                    {currentStep === 0 && (
                                        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8">
                                            <motion.div variants={itemVariants}>
                                                <h2 className="text-2xl font-bold dark:text-white text-slate-900 mb-2">Select Trading Assets</h2>
                                                <p className="text-slate-500 dark:text-slate-400">Choose the underlying currencies to form the trading pair combination.</p>
                                            </motion.div>

                                            <div className="grid md:grid-cols-2 gap-10">
                                                {/* Base Asset */}
                                                <motion.div variants={itemVariants} className="space-y-4">
                                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-full bg-blue-100 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center text-xs">1</div>
                                                        Base Asset
                                                    </label>
                                                    <div className="relative group">
                                                        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-500" />
                                                        <input
                                                            type="text"
                                                            placeholder="Search token..."
                                                            className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white transition-all placeholder:text-slate-400 shadow-sm"
                                                        />
                                                    </div>

                                                    <div className="h-[280px] overflow-y-auto pr-2 space-y-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-200 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-700 [&::-webkit-scrollbar-thumb]:rounded-full">
                                                        {MOCK_ASSETS.map(asset => (
                                                            <button
                                                                key={`base-${asset.symbol}`}
                                                                onClick={() => setBaseAsset(asset)}
                                                                className={cn(
                                                                    "w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300",
                                                                    baseAsset?.symbol === asset.symbol
                                                                        ? "bg-white dark:bg-neutral-800 border-2 border-blue-500 shadow-[0_4px_15px_-3px_rgba(59,130,246,0.15)]"
                                                                        : "bg-slate-50/50 dark:bg-neutral-950/50 border-2 border-transparent hover:bg-slate-100 dark:hover:bg-neutral-800"
                                                                )}
                                                            >
                                                                <div className="flex items-center gap-4">
                                                                    <div className={cn(
                                                                        "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-inner transition-colors",
                                                                        baseAsset?.symbol === asset.symbol ? "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400" : "bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300"
                                                                    )}>
                                                                        {asset.symbol.substring(0, 2)}
                                                                    </div>
                                                                    <div className="text-left">
                                                                        <div className="font-bold text-sm dark:text-white text-slate-900">{asset.symbol}</div>
                                                                        <div className="text-xs text-slate-500 font-medium">{asset.name}</div>
                                                                    </div>
                                                                </div>
                                                                {baseAsset?.symbol === asset.symbol && (
                                                                    <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                                        <CheckCircle2 className="w-5 h-5 text-blue-500" />
                                                                    </motion.div>
                                                                )}
                                                            </button>
                                                        ))}
                                                    </div>
                                                </motion.div>

                                                {/* Quote Asset */}
                                                <motion.div variants={itemVariants} className="space-y-4">
                                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 flex items-center gap-2">
                                                        <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-400 flex items-center justify-center text-xs">2</div>
                                                        Quote Asset
                                                    </label>
                                                    <div className="relative group">
                                                        <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-blue-500" />
                                                        <input
                                                            type="text"
                                                            placeholder="Search token..."
                                                            className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-white/10 rounded-xl py-3 pl-11 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white transition-all placeholder:text-slate-400 shadow-sm"
                                                        />
                                                    </div>

                                                    <div className="h-[280px] overflow-y-auto pr-2 space-y-2 [&::-webkit-scrollbar]:w-1.5 [&::-webkit-scrollbar-thumb]:bg-slate-200 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-700 [&::-webkit-scrollbar-thumb]:rounded-full">
                                                        {MOCK_ASSETS.map(asset => {
                                                            const isDisabled = baseAsset?.symbol === asset.symbol;
                                                            return (
                                                                <button
                                                                    key={`quote-${asset.symbol}`}
                                                                    onClick={() => setQuoteAsset(asset)}
                                                                    disabled={isDisabled}
                                                                    className={cn(
                                                                        "w-full flex items-center justify-between p-4 rounded-2xl transition-all duration-300",
                                                                        quoteAsset?.symbol === asset.symbol
                                                                            ? "bg-white dark:bg-neutral-800 border-2 border-blue-500 shadow-[0_4px_15px_-3px_rgba(59,130,246,0.15)]"
                                                                            : "bg-slate-50/50 dark:bg-neutral-950/50 border-2 border-transparent hover:bg-slate-100 dark:hover:bg-neutral-800",
                                                                        isDisabled && "opacity-40 grayscale pointer-events-none"
                                                                    )}
                                                                >
                                                                    <div className="flex items-center gap-4">
                                                                        <div className={cn(
                                                                            "w-10 h-10 rounded-full flex items-center justify-center font-bold text-sm shadow-inner transition-colors",
                                                                            quoteAsset?.symbol === asset.symbol ? "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400" : "bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300"
                                                                        )}>
                                                                            {asset.symbol.substring(0, 2)}
                                                                        </div>
                                                                        <div className="text-left">
                                                                            <div className="font-bold text-sm dark:text-white text-slate-900">{asset.symbol}</div>
                                                                            <div className="text-xs text-slate-500 font-medium">{asset.name}</div>
                                                                        </div>
                                                                    </div>
                                                                    {quoteAsset?.symbol === asset.symbol && (
                                                                        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }}>
                                                                            <CheckCircle2 className="w-5 h-5 text-blue-500" />
                                                                        </motion.div>
                                                                    )}
                                                                </button>
                                                            )
                                                        })}
                                                    </div>
                                                </motion.div>

                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 2: RULES */}
                                    {currentStep === 1 && (
                                        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-10">
                                            <motion.div variants={itemVariants}>
                                                <h2 className="text-xl font-bold dark:text-white text-slate-900 mb-1">Trading Rules Engine</h2>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">Establish structural boundaries for the orderbook.</p>
                                            </motion.div>

                                            <div className="grid md:grid-cols-2 gap-10">
                                                {/* Fees Card */}
                                                <motion.div variants={itemVariants} className="bg-slate-50/50 dark:bg-neutral-950/50 p-6 rounded-3xl border border-slate-100 dark:border-white/5 space-y-6">
                                                    <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/5 pb-4">
                                                        <div className="w-8 h-8 rounded-full bg-indigo-100 dark:bg-indigo-500/20 flex items-center justify-center">
                                                            <Activity className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
                                                        </div>
                                                        <h3 className="text-sm font-bold tracking-wide dark:text-white text-slate-800">Fee Architecture</h3>
                                                    </div>

                                                    <div className="space-y-5">
                                                        <div className="group">
                                                            <label className="text-sm font-medium text-slate-600 dark:text-slate-400 flex justify-between mb-2">
                                                                <span>Maker Fee</span>
                                                                <span className="font-bold text-indigo-600 dark:text-indigo-400">{fees.maker}%</span>
                                                            </label>
                                                            <div className="relative">
                                                                <input
                                                                    type="text"
                                                                    value={fees.maker}
                                                                    onChange={e => setFees({ ...fees, maker: e.target.value })}
                                                                    className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white font-mono shadow-sm transition-all"
                                                                />
                                                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs">%</span>
                                                            </div>
                                                        </div>
                                                        <div className="group">
                                                            <label className="text-sm font-medium text-slate-600 dark:text-slate-400 flex justify-between mb-2">
                                                                <span>Taker Fee</span>
                                                                <span className="font-bold text-indigo-600 dark:text-indigo-400">{fees.taker}%</span>
                                                            </label>
                                                            <div className="relative">
                                                                <input
                                                                    type="text"
                                                                    value={fees.taker}
                                                                    onChange={e => setFees({ ...fees, taker: e.target.value })}
                                                                    className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:text-white font-mono shadow-sm transition-all"
                                                                />
                                                                <span className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs">%</span>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </motion.div>

                                                {/* Limits Card */}
                                                <motion.div variants={itemVariants} className="bg-slate-50/50 dark:bg-neutral-950/50 p-6 rounded-3xl border border-slate-100 dark:border-white/5 space-y-6">
                                                    <div className="flex items-center gap-3 border-b border-slate-200 dark:border-white/5 pb-4">
                                                        <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-500/20 flex items-center justify-center">
                                                            <SlidersHorizontal className="w-4 h-4 text-blue-600 dark:text-blue-400" />
                                                        </div>
                                                        <h3 className="text-sm font-bold tracking-wide dark:text-white text-slate-800">Order Boundaries</h3>
                                                    </div>

                                                    <div className="space-y-5">
                                                        <div>
                                                            <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Minimum Size ({baseAsset?.symbol || 'BASE'})</label>
                                                            <input
                                                                type="text"
                                                                value={limits.minOrder}
                                                                onChange={e => setLimits({ ...limits, minOrder: e.target.value })}
                                                                className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white font-mono shadow-sm transition-all"
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Maximum Size ({baseAsset?.symbol || 'BASE'})</label>
                                                            <input
                                                                type="text"
                                                                value={limits.maxOrder}
                                                                onChange={e => setLimits({ ...limits, maxOrder: e.target.value })}
                                                                className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white font-mono shadow-sm transition-all"
                                                            />
                                                        </div>
                                                        <div>
                                                            <label className="text-sm font-medium text-slate-600 dark:text-slate-400 mb-2 block">Price Precision (Tick)</label>
                                                            <input
                                                                type="text"
                                                                value={limits.tickSize}
                                                                onChange={e => setLimits({ ...limits, tickSize: e.target.value })}
                                                                className="w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white font-mono shadow-sm transition-all"
                                                            />
                                                        </div>
                                                    </div>
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 3: LIQUIDITY */}
                                    {currentStep === 2 && (
                                        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8 max-w-2xl">
                                            <motion.div variants={itemVariants}>
                                                <h2 className="text-xl font-bold dark:text-white text-slate-900 mb-1">Network & Protocols</h2>
                                                <p className="text-sm text-slate-500 dark:text-slate-400">Initialize market maker daemons to construct the initial book depth.</p>
                                            </motion.div>

                                            <div className="space-y-6">
                                                <motion.div variants={itemVariants} className="p-4 bg-gradient-to-r from-amber-50 to-orange-50 dark:from-orange-500/10 dark:to-amber-500/5 border border-orange-200 dark:border-orange-500/20 rounded-2xl flex gap-4 text-sm shadow-sm">
                                                    <div className="w-10 h-10 rounded-full bg-white dark:bg-orange-500/20 flex items-center justify-center shrink-0 shadow-sm">
                                                        <ShieldAlert className="w-5 h-5 text-orange-500" />
                                                    </div>
                                                    <div>
                                                        <h4 className="font-bold text-orange-800 dark:text-orange-400 mb-1">Cold Start Warning</h4>
                                                        <p className="text-orange-700/80 dark:text-orange-400/80 leading-relaxed">
                                                            Newly deployed markets possess zero resting liquidity. Enabling an internal AMM hook guarantees continuous pricing functionality post-launch.
                                                        </p>
                                                    </div>
                                                </motion.div>

                                                <motion.div variants={itemVariants} className="space-y-4">
                                                    <label className="flex items-start gap-5 p-5 border border-slate-200 dark:border-white/10 rounded-2xl hover:border-blue-300 dark:hover:border-blue-500/50 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md bg-white dark:bg-neutral-900 group">
                                                        <div className="relative mt-1">
                                                            <input type="checkbox" className="peer sr-only" defaultChecked />
                                                            <div className="w-6 h-6 rounded-md border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
                                                                <CheckCircle2 className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100" />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Attach Basic AMM</div>
                                                            <div className="text-sm text-slate-500 mt-1 leading-relaxed">Injects algorithmic liquidity referencing global oracle feeds with a ±1.5% spread buffer.</div>
                                                        </div>
                                                    </label>

                                                    <label className="flex items-start gap-5 p-5 border border-slate-200 dark:border-white/10 rounded-2xl hover:border-blue-300 dark:hover:border-blue-500/50 cursor-pointer transition-all duration-300 shadow-sm hover:shadow-md bg-white dark:bg-neutral-900 group">
                                                        <div className="relative mt-1">
                                                            <input type="checkbox" className="peer sr-only" />
                                                            <div className="w-6 h-6 rounded-md border-2 border-slate-300 dark:border-slate-600 peer-checked:bg-blue-500 peer-checked:border-blue-500 transition-all flex items-center justify-center">
                                                                <CheckCircle2 className="w-4 h-4 text-white opacity-0 peer-checked:opacity-100" />
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <div className="font-bold text-slate-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">High-Frequency Arbitrage Node</div>
                                                            <div className="text-sm text-slate-500 mt-1 leading-relaxed">Directly hedges exposure against tier-1 centralized exchanges via secured WebSocket. Requires Vault keys.</div>
                                                        </div>
                                                    </label>
                                                </motion.div>

                                                <motion.div variants={itemVariants} className="pt-4 border-t border-slate-100 dark:border-white/5">
                                                    <label className="text-sm font-bold text-slate-700 dark:text-slate-300 mb-2 block">Direct RPC Node (Optional)</label>
                                                    <input
                                                        type="text"
                                                        placeholder="wss://mainnet.infura.io/ws/v3/..."
                                                        className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-white/10 rounded-xl py-3 px-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 dark:text-white font-mono placeholder:text-slate-400 shadow-sm transition-all"
                                                    />
                                                </motion.div>
                                            </div>
                                        </motion.div>
                                    )}

                                    {/* STEP 4: REVIEW */}
                                    {currentStep === 3 && (
                                        <motion.div variants={containerVariants} initial="hidden" animate="show" className="space-y-8 flex flex-col items-center justify-center h-full text-center">
                                            <motion.div variants={itemVariants} className="relative">
                                                <div className="w-24 h-24 rounded-3xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-500/10 dark:to-indigo-500/10 flex items-center justify-center mx-auto mb-6 shadow-inner border border-blue-100 dark:border-blue-500/20">
                                                    <Server className="w-10 h-10 text-blue-600 dark:text-blue-400" />
                                                </div>
                                                {baseAsset && quoteAsset && (
                                                    <motion.div
                                                        initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.5, type: "spring" }}
                                                        className="absolute -bottom-2 -right-2 bg-green-500 text-white rounded-full p-2 shadow-lg border-2 border-white dark:border-neutral-900"
                                                    >
                                                        <CheckCircle2 className="w-5 h-5" />
                                                    </motion.div>
                                                )}
                                            </motion.div>

                                            <motion.div variants={itemVariants}>
                                                <h2 className="text-3xl font-bold dark:text-white text-slate-900 mb-3 tracking-tight">System Validated</h2>
                                                <p className="text-base text-slate-500 dark:text-slate-400 max-w-md mx-auto leading-relaxed">
                                                    All dependencies for the <span className="font-bold text-slate-900 dark:text-white">{baseAsset?.symbol}/{quoteAsset?.symbol}</span> pairing have resolved successfully. Cross-check the runtime flags before execution.
                                                </p>
                                            </motion.div>

                                            <motion.div variants={itemVariants} className="flex flex-wrap justify-center gap-4 mt-4">
                                                <div className="bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-white/10 px-4 py-2 rounded-xl flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                                    <span className="text-sm font-medium dark:text-slate-300">Memory Allocation OK</span>
                                                </div>
                                                <div className="bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-white/10 px-4 py-2 rounded-xl flex items-center gap-2">
                                                    <div className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
                                                    <span className="text-sm font-medium dark:text-slate-300">Latency {"<"} 12ms</span>
                                                </div>
                                            </motion.div>

                                        </motion.div>
                                    )}

                                </motion.div>
                            </AnimatePresence>
                        </div>

                        {/* Bottom Navigation with glow */}
                        <div className="border-t border-slate-100 dark:border-white/5 p-6 bg-white/50 dark:bg-neutral-900/50 backdrop-blur-md flex justify-between items-center shrink-0 z-10 relative">
                            <button
                                onClick={prevStep}
                                disabled={currentStep === 0 || isDeploying}
                                className="flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-white/5 disabled:opacity-30 disabled:hover:bg-transparent transition-all"
                            >
                                <ArrowLeft className="w-4 h-4" /> Go Back
                            </button>

                            {currentStep < STEPS.length - 1 ? (
                                <button
                                    onClick={nextStep}
                                    disabled={currentStep === 0 && (!baseAsset || !quoteAsset)}
                                    className="flex items-center gap-2 px-8 py-2.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-neutral-900 hover:bg-slate-800 dark:hover:bg-slate-100 text-sm font-bold transition-all disabled:opacity-30 shadow-[0_4px_15px_rgba(0,0,0,0.1)] dark:shadow-[0_4px_15px_rgba(255,255,255,0.1)] hover:shadow-lg hover:-translate-y-0.5 active:translate-y-0"
                                >
                                    Continue <ArrowRight className="w-4 h-4" />
                                </button>
                            ) : (
                                <button
                                    onClick={handleDeploy}
                                    disabled={isDeploying || !baseAsset || !quoteAsset}
                                    className="flex items-center gap-2 px-10 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white text-sm font-bold transition-all disabled:opacity-50 shadow-[0_10px_25px_-5px_rgba(59,130,246,0.5)] hover:shadow-[0_15px_30px_-5px_rgba(59,130,246,0.6)] hover:-translate-y-0.5 active:translate-y-0 relative overflow-hidden"
                                >
                                    {isDeploying ? (
                                        <>
                                            <motion.div
                                                initial={{ x: '-100%' }} animate={{ x: '100%' }} transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
                                                className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"
                                            />
                                            Compiling Instance...
                                        </>
                                    ) : (
                                        <>Deploy Market <Zap className="w-4 h-4 fill-current" /></>
                                    )}
                                </button>
                            )}
                        </div>
                    </motion.div>

                    {/* Configuration Summary Side Panel - Glassmorphism touch */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }}
                        className="hidden lg:flex flex-col rounded-3xl border border-slate-200/60 dark:border-white/10 bg-gradient-to-b from-slate-50/80 to-slate-100/50 dark:from-neutral-900/80 dark:to-neutral-950/50 backdrop-blur-xl shadow-lg overflow-hidden relative"
                    >

                        {/* Subtle Texture Background */}
                        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none mix-blend-overlay" />

                        <div className="p-6 border-b border-slate-200/50 dark:border-white/10 relative z-10 flex items-center justify-between">
                            <div>
                                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 dark:text-slate-400 mb-1">Live YAML Config</h3>
                                <p className="text-sm font-mono dark:text-slate-300 font-semibold">
                                    {baseAsset?.symbol || '---'}_{quoteAsset?.symbol || '---'}.yml
                                </p>
                            </div>
                            <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center border border-green-500/20">
                                <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                            </div>
                        </div>

                        <div className="flex-1 p-6 relative z-10 font-mono text-sm space-y-6 overflow-y-auto">
                            {/* Animated code blocks */}
                            <AnimatePresence>
                                <div className="space-y-2 group">
                                    <div className="text-slate-400/80 text-xs font-semibold"># CORE_IDENTIFIER</div>
                                    <motion.div
                                        key={`${baseAsset?.symbol}-${quoteAsset?.symbol}`}
                                        initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                                        className="p-3 bg-white/50 dark:bg-black/30 rounded-xl border border-slate-200/50 dark:border-white/5"
                                    >
                                        <span className="text-pink-500 dark:text-pink-400">id</span>: <span className="text-blue-600 dark:text-blue-400 font-bold">{baseAsset?.symbol || 'TBD'}-{quoteAsset?.symbol || 'TBD'}</span>
                                    </motion.div>
                                </div>

                                <div className="space-y-2 group">
                                    <div className="text-slate-400/80 text-xs mt-4 font-semibold"># ASSET_DEFINITIONS</div>
                                    <div className="p-3 bg-white/50 dark:bg-black/30 rounded-xl border border-slate-200/50 dark:border-white/5 space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-pink-500 dark:text-pink-400">base_currency:</span>
                                            <span className="dark:text-white font-medium">{baseAsset ? `"${baseAsset.symbol}"` : 'null'}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-pink-500 dark:text-pink-400">quote_currency:</span>
                                            <span className="dark:text-white font-medium">{quoteAsset ? `"${quoteAsset.symbol}"` : 'null'}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="space-y-2 group">
                                    <div className="text-slate-400/80 text-xs mt-4 font-semibold"># FEES_&_LIMITS</div>
                                    <div className="p-3 bg-white/50 dark:bg-black/30 rounded-xl border border-slate-200/50 dark:border-white/5 space-y-2">
                                        <div className="flex justify-between">
                                            <span className="text-amber-600 dark:text-amber-400">maker_rate:</span>
                                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{fees.maker}</span>
                                        </div>
                                        <div className="flex justify-between">
                                            <span className="text-amber-600 dark:text-amber-400">taker_rate:</span>
                                            <span className="text-indigo-600 dark:text-indigo-400 font-bold">{fees.taker}</span>
                                        </div>
                                        <div className="flex justify-between mt-2 pt-2 border-t border-slate-200 dark:border-white/5">
                                            <span className="text-amber-600 dark:text-amber-400">tick_precision:</span>
                                            <span className="text-blue-600 dark:text-blue-400">{limits.tickSize}</span>
                                        </div>
                                    </div>
                                </div>
                            </AnimatePresence>
                        </div>
                    </motion.div>
                </div>
            )}
        </div>
    );
}
