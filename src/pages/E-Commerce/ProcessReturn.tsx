import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Box, CheckCircle2, ScanBarcode, AlertCircle, RefreshCcw, User, FileText, ClipboardCheck, ArrowRight, ShieldCheck, Tag } from 'lucide-react';
import { Button } from '@/components/ui/button-1';
import { cn } from '@/lib/utils';
import { MultiLoader } from '@/components/ui/loader-2';
import { InteractiveHoverButton } from '@/components/ui/interactive-hover-button';
import { RippleButton } from '@/components/ui/ripple-button';

interface ProcessReturnProps {
    returnRequest: any;
    onBack: () => void;
}

export function ProcessReturn({ returnRequest, onBack }: ProcessReturnProps) {
    const [scanState, setScanState] = useState<'idle' | 'scanning' | 'success'>('idle');
    const [barcode, setBarcode] = useState('');
    const [checklist, setChecklist] = useState({
        visual: false,
        accessories: false,
        functional: false
    });

    const isChecklistComplete = checklist.visual && checklist.accessories && checklist.functional;

    const handleScan = (e: React.FormEvent) => {
        e.preventDefault();
        if (!barcode.trim()) return;

        setScanState('scanning');

        setTimeout(() => {
            setScanState('success');
        }, 1200);
    };

    const toggleCheck = (key: keyof typeof checklist) => {
        setChecklist(prev => ({ ...prev, [key]: !prev[key] }));
    };

    const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
    const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1, transition: { type: "spring" as const, stiffness: 100, damping: 15 } } };

    return (
        <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6"
        >
            {/* Top Navigation */}
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-2">
                <div className="flex items-center gap-4">
                    <Button
                        variant="outline"
                        size="sm"
                        onClick={onBack}
                        className="border-slate-200 dark:border-neutral-800 hover:bg-slate-100 dark:hover:bg-neutral-800 transition-colors h-10 px-4 rounded-xl"
                    >
                        <ArrowLeft size={16} className="mr-2" /> Back to Queue
                    </Button>
                    <div>
                        <h1 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight flex items-center gap-3">
                            RMA Intake Pipeline
                            <span className="px-3 py-1 bg-amber-50 text-amber-600 dark:bg-amber-500/10 dark:text-amber-400 text-xs tracking-widest uppercase font-bold rounded-lg border border-amber-200 dark:border-amber-500/20">
                                In Progress
                            </span>
                        </h1>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mt-1 flex items-center gap-2">
                            <span className="font-mono text-slate-900 dark:text-slate-300">{returnRequest.rma}</span> • Station ID: WH-7A
                        </p>
                    </div>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="ghost" className="text-slate-500 hover:text-rose-600 hover:bg-rose-50 dark:hover:bg-rose-500/10">
                        Flag Issue
                    </Button>
                    <RippleButton
                        disabled={!isChecklistComplete || scanState !== 'success'}
                        className="px-6 h-10 py-0 rounded-xl"
                    >
                        Finalize Restock <ArrowRight size={16} className="ml-2" />
                    </RippleButton>
                </div>
            </motion.div>

            <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">

                {/* Column 1: Order Manifest */}
                <motion.div variants={itemVariants} className="xl:col-span-1 space-y-6">
                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden flex flex-col">
                        <div className="p-5 border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/20 flex items-center gap-2">
                            <FileText className="text-blue-500" size={18} />
                            <h3 className="text-base font-bold text-slate-900 dark:text-white">Order Manifest</h3>
                        </div>
                        <div className="p-6 space-y-6 flex-1">
                            <div className="space-y-1">
                                <p className="text-sm font-semibold text-slate-500 uppercase tracking-wider">Item Details</p>
                                <p className="text-lg font-bold text-slate-900 dark:text-white">{returnRequest.item}</p>
                                <p className="text-sm text-slate-500 flex items-center gap-1.5 mt-1"><Tag size={14} /> SKU: NK-AMPRO-09</p>
                            </div>

                            <div className="space-y-4 pt-4 border-t border-slate-100 dark:border-neutral-800">
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-slate-500">Original Order</span>
                                    <span className="text-sm font-bold text-slate-900 dark:text-white font-mono">{returnRequest.order}</span>
                                </div>
                                <div className="flex justify-between items-center">
                                    <span className="text-sm font-medium text-slate-500">Customer</span>
                                    <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center gap-1.5"><User size={14} className="text-slate-400" /> {returnRequest.customer}</span>
                                </div>
                                <div className="flex justify-between items-start">
                                    <span className="text-sm font-medium text-slate-500">Return Reason</span>
                                    <span className="text-sm font-bold text-rose-600 dark:text-rose-400 bg-rose-50 dark:bg-rose-500/10 px-2.5 py-1 rounded-lg border border-rose-100 dark:border-rose-500/20 text-right">
                                        {returnRequest.reason}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>

                {/* Column 2 & 3: Diagnostic & Processing */}
                <motion.div variants={itemVariants} className="xl:col-span-2 space-y-6">

                    {/* Step 1: Optical Scan */}
                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden relative">
                        {scanState === 'success' && <div className="absolute top-0 left-0 w-1 h-full bg-emerald-500"></div>}
                        <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex items-center gap-3">
                            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm", scanState === 'success' ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" : "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400")}>
                                1
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Optical Verification</h3>
                        </div>

                        <div className="p-6">
                            {scanState === 'idle' && (
                                <form onSubmit={handleScan} className="flex gap-4 items-end">
                                    <div className="flex-1 space-y-2">
                                        <label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Scan UPC / Serial Barcode</label>
                                        <div className="relative">
                                            <ScanBarcode className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                                            <input
                                                type="text"
                                                autoFocus
                                                value={barcode}
                                                onChange={e => setBarcode(e.target.value)}
                                                className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-xl pl-12 pr-4 py-3 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all font-mono placeholder:font-sans placeholder:text-slate-400"
                                                placeholder="Awaiting scanner input..."
                                            />
                                        </div>
                                    </div>
                                    <InteractiveHoverButton type="submit" text="Verify" className="hidden sm:flex" />
                                </form>
                            )}

                            {scanState === 'scanning' && (
                                <div className="flex flex-col items-center justify-center py-4 gap-4">
                                    <MultiLoader className="scale-75 origin-center" />
                                    <p className="font-semibold text-sm text-blue-600 dark:text-blue-400 animate-pulse">Running Optical Match Algorithm...</p>
                                </div>
                            )}

                            {scanState === 'success' && (
                                <motion.div initial={{ scale: 0.95, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="flex items-center justify-between bg-emerald-50 dark:bg-emerald-500/10 border border-emerald-200 dark:border-emerald-500/20 p-4 rounded-xl">
                                    <div className="flex items-center gap-4">
                                        <div className="bg-emerald-100 dark:bg-emerald-500/20 p-3 rounded-full text-emerald-600 dark:text-emerald-400">
                                            <CheckCircle2 size={24} />
                                        </div>
                                        <div>
                                            <h4 className="font-bold text-emerald-800 dark:text-emerald-300">Identity Verified</h4>
                                            <p className="text-sm text-emerald-600 dark:text-emerald-400/80 font-mono mt-0.5">UID: {barcode.toUpperCase()}</p>
                                        </div>
                                    </div>
                                    <Button onClick={() => { setScanState('idle'); setBarcode(''); }} variant="ghost" size="sm" className="text-emerald-700 hover:bg-emerald-100 dark:text-emerald-400 dark:hover:bg-emerald-500/20">
                                        Reset
                                    </Button>
                                </motion.div>
                            )}
                        </div>
                    </div>

                    {/* Step 2: Quality Inspection */}
                    <div className={cn("bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-100 dark:border-neutral-800 rounded-[1.5rem] shadow-xl shadow-slate-200/40 dark:shadow-none overflow-hidden transition-all duration-300", scanState !== 'success' && "opacity-50 pointer-events-none filter grayscale-[50%]")}>
                        <div className="p-5 border-b border-slate-100 dark:border-neutral-800 flex items-center gap-3">
                            <div className={cn("w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm", isChecklistComplete ? "bg-emerald-100 text-emerald-600 dark:bg-emerald-500/20 dark:text-emerald-400" : "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400")}>
                                2
                            </div>
                            <h3 className="text-lg font-bold text-slate-900 dark:text-white flex flex-1 items-center justify-between">
                                Complete Inspection Protocol
                                {isChecklistComplete && <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 tracking-wider uppercase bg-emerald-50 dark:bg-emerald-500/10 px-3 py-1 rounded-lg border border-emerald-200 dark:border-emerald-500/20 flex items-center gap-1"><ShieldCheck size={14} /> Passed</span>}
                            </h3>
                        </div>

                        <div className="p-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
                            {[
                                { id: 'visual', label: 'Visual Audit', desc: 'No unrecorded damage marks', icon: Box },
                                { id: 'accessories', label: 'Accessories', desc: 'All original parts present', icon: ClipboardCheck },
                                { id: 'functional', label: 'Fraud Match', desc: 'Serial & weight aligns', icon: ShieldCheck }
                            ].map((check) => {
                                const isChecked = checklist[check.id as keyof typeof checklist];
                                const Icon = check.icon;
                                return (
                                    <div
                                        key={check.id}
                                        onClick={() => toggleCheck(check.id as keyof typeof checklist)}
                                        className={cn(
                                            "flex flex-col p-5 rounded-2xl border-2 cursor-pointer transition-all active:scale-95 group relative",
                                            isChecked
                                                ? "bg-slate-900 dark:bg-white border-slate-900 dark:border-white shadow-lg shadow-slate-900/10 dark:shadow-white/10"
                                                : "bg-white dark:bg-neutral-950 border-slate-200 dark:border-neutral-800 hover:border-slate-300 dark:hover:border-neutral-700"
                                        )}
                                    >
                                        <div className="flex justify-between items-start mb-4">
                                            <div className={cn("p-2 rounded-xl transition-colors", isChecked ? "bg-white/10 dark:bg-black/10 text-white dark:text-slate-900" : "bg-slate-100 dark:bg-neutral-900 text-slate-500")}>
                                                <Icon size={20} />
                                            </div>
                                            <div className={cn("w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors", isChecked ? "bg-emerald-500 border-emerald-500 text-white" : "border-slate-300 dark:border-neutral-700")}>
                                                {isChecked && <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>}
                                            </div>
                                        </div>
                                        <h4 className={cn("font-bold text-sm mb-1 transition-colors", isChecked ? "text-white dark:text-slate-900" : "text-slate-900 dark:text-white")}>
                                            {check.label}
                                        </h4>
                                        <p className={cn("text-xs transition-colors", isChecked ? "text-slate-300 dark:text-slate-600" : "text-slate-500")}>
                                            {check.desc}
                                        </p>
                                    </div>
                                )
                            })}
                        </div>
                    </div>

                </motion.div>
            </div>
        </motion.div>
    );
}
