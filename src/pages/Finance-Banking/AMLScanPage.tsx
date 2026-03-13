import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Shield, ChevronLeft, ChevronRight, Activity, AlertTriangle,
    CheckCircle2, Clock, XCircle, AlertCircle, User, Banknote,
    Globe, FileText, Download, RefreshCw, Lock, Zap, Eye,
    ArrowUpRight, Search, Database, Cpu, GitBranch,
    Fingerprint, Radio, BarChart2
} from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

/* ── Types ── */
type ScanPhase = 'config' | 'running' | 'complete';
type FindingSeverity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';

interface ScanModule {
    id: string;
    name: string;
    desc: string;
    icon: React.ReactNode;
    duration: number; // estimated seconds
    status: 'pending' | 'running' | 'done' | 'warning' | 'error';
    progress: number;
    findings: number;
    color: string;
}

interface ScanFinding {
    id: string;
    severity: FindingSeverity;
    module: string;
    customer: string;
    accNo: string;
    amount: number;
    rule: string;
    detail: string;
    riskScore: number;
}

/* ── Static findings (revealed after scan) ── */
const FINDINGS: ScanFinding[] = [
    { id: 'F01', severity: 'Critical', module: 'Structuring Detector', customer: 'Anil Kapoor', accNo: 'SB1029384', amount: 4850000, rule: 'Cash Structuring Pattern', detail: '22 deposits below ₹2L threshold across 5 branches in 48h', riskScore: 97 },
    { id: 'F02', severity: 'Critical', module: 'Sanctions Screener', customer: 'Unknown Entity', accNo: 'CR4892310', amount: 1200000, rule: 'OFAC SDN Partial Match', detail: 'Cross-border wire to UAE — name match score 87%', riskScore: 99 },
    { id: 'F03', severity: 'High', module: 'Velocity Engine', customer: 'Global Traders Pvt', accNo: 'CR5920183', amount: 2950000, rule: 'Velocity Anomaly 14x', detail: '38 transactions in 72h — 14x peer group baseline', riskScore: 88 },
    { id: 'F04', severity: 'High', module: 'Network Graph', customer: 'Rajan Mehta', accNo: 'SB3829401', amount: 1850000, rule: '3-Hop Fund Layering', detail: 'Shell company chain detected — 3 intermediate entities', riskScore: 86 },
    { id: 'F05', severity: 'High', module: 'Geo Risk Model', customer: 'Apex Industries', accNo: 'CR5920183', amount: 12000000, rule: 'FATF Grey-List Jurisdiction', detail: 'SWIFT to Dubai — no documented business purpose', riskScore: 94 },
    { id: 'F06', severity: 'Medium', module: 'Behaviour Analytics', customer: 'Sunita Sharma', accNo: 'SB9201012', amount: 750000, rule: 'Dormant Account Reactivation', detail: '18-month dormant — sudden high-value inflow + same-day outflow', riskScore: 72 },
    { id: 'F07', severity: 'Medium', module: 'Network Graph', customer: 'Neha Enterprises', accNo: 'CR8291034', amount: 3200000, rule: 'Round-Trip Funds', detail: 'Funds returned to originator within 48h via 2 entities', riskScore: 68 },
    { id: 'F08', severity: 'Medium', module: 'PEP Screener', customer: 'Vikram Tiwari', accNo: 'SB2938401', amount: 2200000, rule: 'PEP Relationship Detected', detail: 'Indirect PEP exposure via corporate network', riskScore: 65 },
    { id: 'F09', severity: 'Low', module: 'Behaviour Analytics', customer: 'Kavita Singh', accNo: 'SB7193820', amount: 490000, rule: 'PEP Transaction', detail: 'Within expected range — EDD previously completed', riskScore: 44 },
    { id: 'F10', severity: 'Info', module: 'Data Quality', customer: '—', accNo: '—', amount: 0, rule: 'Incomplete KYC Records', detail: '12 accounts have missing address proof beyond renewal date', riskScore: 0 },
];

/* ── Scan modules ── */
const MODULES: ScanModule[] = [
    { id: 'M01', name: 'Transaction Ingestion', desc: 'Loading 48h transaction ledger from core banking', icon: <Database size={14} />, duration: 4, status: 'pending', progress: 0, findings: 0, color: '#0ea5e9' },
    { id: 'M02', name: 'Sanctions Screener', desc: 'OFAC, UN, MEA, EU, RBI watchlist matching', icon: <Globe size={14} />, duration: 6, status: 'pending', progress: 0, findings: 1, color: '#ef4444' },
    { id: 'M03', name: 'Structuring Detector', desc: 'CTR avoidance patterns — sub-threshold clustering', icon: <BarChart2 size={14} />, duration: 5, status: 'pending', progress: 0, findings: 1, color: '#f97316' },
    { id: 'M04', name: 'Velocity Engine', desc: 'Transaction velocity vs peer group baselines', icon: <Activity size={14} />, duration: 5, status: 'pending', progress: 0, findings: 1, color: '#7c3aed' },
    { id: 'M05', name: 'Network Graph', desc: 'Fund flow graph — layering and round-trip detection', icon: <GitBranch size={14} />, duration: 8, status: 'pending', progress: 0, findings: 2, color: '#d97706' },
    { id: 'M06', name: 'Behaviour Analytics', desc: 'Dormancy reactivation + anomalous behavioural patterns', icon: <Cpu size={14} />, duration: 6, status: 'pending', progress: 0, findings: 2, color: '#059669' },
    { id: 'M07', name: 'Geo Risk Model', desc: 'FATF grey-list / blacklist jurisdiction exposure', icon: <Globe size={14} />, duration: 4, status: 'pending', progress: 0, findings: 1, color: '#dc2626' },
    { id: 'M08', name: 'PEP Screener', desc: 'Politically Exposed Person relationship mapping', icon: <User size={14} />, duration: 4, status: 'pending', progress: 0, findings: 2, color: '#7c3aed' },
    { id: 'M09', name: 'Data Quality Audit', desc: 'KYC completeness, expired docs, missing fields', icon: <FileText size={14} />, duration: 3, status: 'pending', progress: 0, findings: 1, color: '#64748b' },
    { id: 'M10', name: 'ML Risk Scoring', desc: 'Ensemble model: gradient boost + neural net', icon: <Zap size={14} />, duration: 7, status: 'pending', progress: 0, findings: 8, color: '#e11d48' },
];

const SEVERITY_CFG: Record<FindingSeverity, { badge: string; dot: string; row: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', row: 'hover:bg-red-50/20' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', row: 'hover:bg-orange-50/20' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', row: 'hover:bg-amber-50/20' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', row: 'hover:bg-sky-50/20' },
    Info: { badge: 'bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-400 ring-1 ring-slate-200', dot: 'bg-slate-400', row: 'hover:bg-slate-50/20' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : n === 0 ? '—' : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

interface Props { onClose: () => void; }

export default function AMLScanPage({ onClose }: Props) {
    const [phase, setPhase] = useState<ScanPhase>('config');
    const [modules, setModules] = useState<ScanModule[]>(MODULES.map(m => ({ ...m })));
    const [currentModuleIdx, setCurrentModuleIdx] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const [logLines, setLogLines] = useState<string[]>([]);
    const [scanProfile, setScanProfile] = useState('Full Compliance Scan');
    const [dateRange, setDateRange] = useState('Last 48 hours');
    const [includeModules, setIncludeModules] = useState<Set<string>>(new Set(MODULES.map(m => m.id)));
    const [alertThreshold, setAlertThreshold] = useState('Medium');
    const [scanComplete, setScanComplete] = useState(false);
    const [activityData, setActivityData] = useState<{ t: string; alerts: number }[]>([]);
    const logRef = useRef<HTMLDivElement>(null);

    // Timer when running
    useEffect(() => {
        if (phase !== 'running') return;
        const t = setInterval(() => setElapsed(e => e + 1), 1000);
        return () => clearInterval(t);
    }, [phase]);

    // Auto-scroll log
    useEffect(() => {
        if (logRef.current) logRef.current.scrollTop = logRef.current.scrollHeight;
    }, [logLines]);

    // Simulate scan engine
    useEffect(() => {
        if (phase !== 'running') return;
        let idx = 0;
        let cancelled = false;

        const addLog = (msg: string) => {
            if (cancelled) return;
            const ts = new Date().toLocaleTimeString('en-IN', { hour12: false });
            setLogLines(l => [...l.slice(-80), `[${ts}] ${msg}`]);
        };

        const runModule = (mIdx: number): Promise<void> => new Promise(resolve => {
            if (cancelled) { resolve(); return; }
            setCurrentModuleIdx(mIdx);
            const m = MODULES[mIdx];

            // Set running
            setModules(prev => prev.map((mod, i) => i === mIdx ? { ...mod, status: 'running', progress: 0 } : mod));
            addLog(`▶ Starting: ${m.name} — ${m.desc}`);

            // Add activity point
            setActivityData(a => [...a, { t: `${mIdx * 2}s`, alerts: 0 }]);

            // Progress ticks
            const totalMs = m.duration * 800;
            const tickMs = 120;
            const ticks = totalMs / tickMs;
            let tick = 0;

            const logs = [
                `  ↳ Connecting to ${m.id === 'M01' ? 'core banking ledger' : m.id === 'M02' ? 'OFAC/UN/MEA API' : 'AML engine'}...`,
                `  ↳ Loading dataset: ${Math.floor(Math.random() * 80000 + 20000).toLocaleString()} records`,
                `  ↳ Applying ${m.name} rules...`,
                `  ↳ Cross-referencing customer profiles...`,
                `  ↳ Computing risk vectors...`,
                `  ↳ ${m.findings} finding${m.findings !== 1 ? 's' : ''} flagged — severity classification in progress`,
            ];
            let logIdx = 0;

            const interval = setInterval(() => {
                if (cancelled) { clearInterval(interval); resolve(); return; }
                tick++;
                const progress = Math.min(100, Math.round((tick / ticks) * 100));
                setModules(prev => prev.map((mod, i) => i === mIdx ? { ...mod, progress } : mod));

                if (tick % Math.floor(ticks / logs.length) === 0 && logIdx < logs.length) {
                    addLog(logs[logIdx++]);
                }

                if (progress >= 100) {
                    clearInterval(interval);
                    const status = m.findings > 0 ? 'warning' : 'done';
                    setModules(prev => prev.map((mod, i) => i === mIdx ? { ...mod, status, progress: 100 } : mod));
                    setActivityData(a => [...a, { t: `${mIdx * 2 + 1}s`, alerts: m.findings }]);
                    addLog(`  ✓ ${m.name} complete — ${m.findings} finding${m.findings !== 1 ? 's' : ''} detected`);
                    setTimeout(resolve, 200);
                }
            }, tickMs);
        });

        (async () => {
            addLog('══════════════════════════════════════════');
            addLog(`AML SCAN ENGINE v4.2 — ${scanProfile.toUpperCase()}`);
            addLog(`Scope: ${dateRange} · Threshold: ${alertThreshold}`);
            addLog('══════════════════════════════════════════');
            addLog('');

            for (let i = 0; i < MODULES.length; i++) {
                if (cancelled) break;
                if (!includeModules.has(MODULES[i].id)) {
                    setModules(prev => prev.map((m, mi) => mi === i ? { ...m, status: 'done', progress: 100, findings: 0 } : m));
                    addLog(`⏭ Skipped: ${MODULES[i].name} (excluded from profile)`);
                    continue;
                }
                await runModule(i);
            }

            if (!cancelled) {
                addLog('');
                addLog('══════════════════════════════════════════');
                addLog('SCAN COMPLETE — Generating compliance report...');
                addLog(`Total findings: ${FINDINGS.length} | Critical: 2 | High: 3 | Medium: 3`);
                addLog('Report ready for MLRO review.');
                addLog('══════════════════════════════════════════');
                setScanComplete(true);
                setPhase('complete');
            }
        })();

        return () => { cancelled = true; };
    }, [phase]);

    const totalFindings = FINDINGS.length;
    const criticalCount = FINDINGS.filter(f => f.severity === 'Critical').length;
    const highCount = FINDINGS.filter(f => f.severity === 'High').length;
    const doneCount = modules.filter(m => m.status === 'done' || m.status === 'warning').length;
    const overallProgress = Math.round((doneCount / modules.length) * 100);

    // ── CONFIG PHASE ──
    if (phase === 'config') return (
        <div className="space-y-6 pb-12">
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onClose} className="hover:text-emerald-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> AML Monitor
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-800 dark:text-white">Full AML Scan</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200/60 dark:shadow-none"
                            style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                            <Lock size={18} />
                        </div>
                        AML Scan Engine — Configuration
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Configure scan parameters before initiating the full compliance sweep</p>
                </div>
                <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 self-start transition-all">
                    <XCircle size={13} /> Cancel
                </button>
            </motion.div>

            {/* Scan Profile Cards */}
            <motion.div {...fd(0.06)}>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3">Scan Profile</p>
                <div className="grid sm:grid-cols-3 gap-3">
                    {[
                        { p: 'Full Compliance Scan', icon: '🛡️', desc: 'All 10 modules · 100% account coverage · ~2 min', recommended: true },
                        { p: 'High-Risk Accounts Only', icon: '⚡', desc: 'Score ≥ 70 · Faster scan · ~45 sec', recommended: false },
                        { p: 'Sanctions-Only Sweep', icon: '🌐', desc: 'OFAC/UN/MEA screening only · ~20 sec', recommended: false },
                    ].map(({ p, icon, desc, recommended }) => (
                        <button key={p} type="button" onClick={() => setScanProfile(p)}
                            className={cn('p-4 rounded-xl border text-left transition-all relative', scanProfile === p ? 'border-emerald-400 ring-2 ring-emerald-400/30 bg-emerald-50 dark:bg-emerald-900/10' : 'border-slate-200 dark:border-neutral-700 hover:border-emerald-300 bg-white dark:bg-neutral-900/60')}>
                            {recommended && <span className="absolute top-2.5 right-2.5 text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-emerald-500 text-white">RECOMMENDED</span>}
                            <p className="text-2xl mb-2">{icon}</p>
                            <p className={cn('text-xs font-bold', scanProfile === p ? 'text-emerald-700 dark:text-emerald-400' : 'text-slate-800 dark:text-white')}>{p}</p>
                            <p className="text-[10px] text-slate-400 mt-1">{desc}</p>
                        </button>
                    ))}
                </div>
            </motion.div>

            {/* Scan Parameters */}
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Scan Parameters</p>
                <div className="grid sm:grid-cols-3 gap-4">
                    <div>
                        <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">Date Range</label>
                        <select value={dateRange} onChange={e => setDateRange(e.target.value)}
                            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/40">
                            {['Last 24 hours', 'Last 48 hours', 'Last 7 days', 'Last 30 days', 'Custom Range'].map(o => <option key={o}>{o}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">Alert Threshold</label>
                        <select value={alertThreshold} onChange={e => setAlertThreshold(e.target.value)}
                            className="w-full text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/40">
                            {['All (include Info)', 'Low and above', 'Medium', 'High and above', 'Critical only'].map(o => <option key={o}>{o}</option>)}
                        </select>
                    </div>
                    <div>
                        <label className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider block mb-1.5">Ruleset Version</label>
                        <select className="w-full text-sm px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-emerald-400/40">
                            <option>v4.2 (RBI 2023 — Current)</option>
                            <option>v4.1 (FATF 2022)</option>
                        </select>
                    </div>
                </div>
            </motion.div>

            {/* Module Selection */}
            <motion.div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <p className="text-sm font-bold text-slate-800 dark:text-white">Scan Modules</p>
                    <div className="flex gap-2">
                        <button onClick={() => setIncludeModules(new Set(MODULES.map(m => m.id)))} className="text-[11px] font-semibold text-emerald-600 hover:text-emerald-700 transition-colors">Select All</button>
                        <span className="text-slate-300">|</span>
                        <button onClick={() => setIncludeModules(new Set())} className="text-[11px] font-semibold text-slate-400 hover:text-slate-600 transition-colors">Deselect All</button>
                    </div>
                </div>
                <div className="grid sm:grid-cols-2 gap-2">
                    {MODULES.map(m => (
                        <label key={m.id} className={cn('flex items-start gap-3 p-3 rounded-xl border cursor-pointer transition-all', includeModules.has(m.id) ? 'border-emerald-200 dark:border-emerald-900/40 bg-emerald-50/50 dark:bg-emerald-900/10' : 'border-slate-100 dark:border-neutral-800 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            <button type="button" onClick={() => setIncludeModules(prev => {
                                const s = new Set(prev);
                                if (s.has(m.id)) s.delete(m.id); else s.add(m.id);
                                return s;
                            })}
                                className={cn('w-4 h-4 mt-0.5 rounded border-2 flex items-center justify-center flex-shrink-0 transition-all', includeModules.has(m.id) ? 'bg-emerald-500 border-emerald-500' : 'border-slate-300 dark:border-neutral-600')}>
                                {includeModules.has(m.id) && (
                                    <svg viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth={3} strokeLinecap="round" strokeLinejoin="round" className="w-2.5 h-2.5">
                                        <polyline points="20 6 9 17 4 12" />
                                    </svg>
                                )}
                            </button>
                            <div className="flex items-center gap-2 min-w-0">
                                <div className="w-7 h-7 rounded-lg flex items-center justify-center text-white flex-shrink-0"
                                    style={{ background: m.color + '33' }}>
                                    <span style={{ color: m.color }}>{m.icon}</span>
                                </div>
                                <div className="min-w-0">
                                    <p className="text-[11px] font-bold text-slate-700 dark:text-slate-300 truncate">{m.name}</p>
                                    <p className="text-[10px] text-slate-400 truncate">{m.desc}</p>
                                </div>
                            </div>
                        </label>
                    ))}
                </div>
            </motion.div>

            {/* Regulatory Notice */}
            <motion.div {...fd(0.18)} className="flex gap-3 p-4 rounded-xl border border-amber-200 dark:border-amber-900/30 bg-amber-50 dark:bg-amber-900/10">
                <AlertTriangle size={16} className="text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="text-xs text-amber-700 dark:text-amber-400">
                    <p className="font-bold mb-0.5">Regulatory Compliance Notice</p>
                    This scan is performed under RBI AML Master Direction 2023 and PMLA 2002 obligations. All findings are logged in the immutable compliance audit trail. Scan execution cannot be undone.
                </div>
            </motion.div>

            {/* Launch Button */}
            <motion.div {...fd(0.2)} className="flex items-center justify-between gap-4">
                <div className="text-xs text-slate-400">
                    <span className="font-bold text-slate-600 dark:text-slate-300">{includeModules.size}</span> modules selected ·
                    Estimated time: <span className="font-bold text-slate-600 dark:text-slate-300">
                        ~{Math.round(MODULES.filter(m => includeModules.has(m.id)).reduce((s, m) => s + m.duration, 0) * 0.8 / 60)} min
                    </span>
                </div>
                <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                    disabled={includeModules.size === 0}
                    onClick={() => {
                        setModules(MODULES.map(m => ({ ...m })));
                        setLogLines([]);
                        setElapsed(0);
                        setScanComplete(false);
                        setActivityData([]);
                        setPhase('running');
                    }}
                    className="flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-bold text-white shadow-lg shadow-emerald-200 dark:shadow-none disabled:opacity-40 transition-all"
                    style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                    <Lock size={16} /> Initiate Full AML Scan
                </motion.button>
            </motion.div>
        </div>
    );

    // ── RUNNING / COMPLETE PHASE ──
    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onClose} className="hover:text-emerald-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> AML Monitor
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-800 dark:text-white">
                            {phase === 'complete' ? 'Scan Complete' : 'Scan In Progress'}
                        </span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg flex-shrink-0')}
                            style={{ background: phase === 'complete' ? 'linear-gradient(135deg,#059669,#16a34a)' : 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                            {phase === 'complete' ? <CheckCircle2 size={18} /> : <Activity size={18} />}
                        </div>
                        AML Scan Engine — {phase === 'complete' ? 'Results' : 'Running'}
                        {phase === 'running' && (
                            <span className="flex items-center gap-1.5 text-xs font-normal text-emerald-600 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-1 rounded-full">
                                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                                LIVE
                            </span>
                        )}
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {scanProfile} · {dateRange} · Elapsed: <span className="font-mono font-bold">{String(Math.floor(elapsed / 60)).padStart(2, '0')}:{String(elapsed % 60).padStart(2, '0')}</span>
                    </p>
                </div>
                <div className="flex gap-2">
                    {phase === 'complete' && (
                        <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white hover:opacity-90 transition-all"
                            style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                            <Download size={13} /> Export Report
                        </button>
                    )}
                    <button onClick={onClose} className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        {phase === 'complete' ? 'Back to Monitor' : <><XCircle size={13} /> Cancel</>}
                    </button>
                </div>
            </motion.div>

            {/* Overall progress bar */}
            <motion.div {...fd(0.04)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center justify-between mb-3">
                    <p className="text-sm font-bold text-slate-800 dark:text-white">
                        {phase === 'complete' ? '✅ Scan Complete' : `⏳ Scanning: ${modules[currentModuleIdx]?.name ?? '...'}`}
                    </p>
                    <span className="text-sm font-black" style={{ color: phase === 'complete' ? '#059669' : '#7c3aed' }}>{overallProgress}%</span>
                </div>
                <div className="w-full h-3 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div className="h-full rounded-full"
                        initial={{ width: 0 }} animate={{ width: `${overallProgress}%` }}
                        transition={{ duration: 0.5 }}
                        style={{ background: phase === 'complete' ? 'linear-gradient(90deg,#059669,#16a34a)' : 'linear-gradient(90deg,#7c3aed,#4f46e5)' }} />
                </div>
                <div className="flex items-center justify-between mt-2 text-[10px] text-slate-400">
                    <span>{doneCount} / {modules.length} modules complete</span>
                    <span>{phase === 'complete' ? `${totalFindings} findings` : 'Processing...'}</span>
                </div>
            </motion.div>

            <div className="grid lg:grid-cols-3 gap-5">
                {/* Module Tiles */}
                <div className="lg:col-span-2 space-y-2">
                    <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">Module Status</p>
                    {modules.map((m, i) => (
                        <motion.div key={m.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.03 }}
                            className={cn('flex items-center gap-3 p-3 rounded-xl border transition-all', m.status === 'running' ? 'border-violet-200 dark:border-violet-900/40 bg-violet-50/30 dark:bg-violet-900/10' : m.status === 'warning' ? 'border-orange-100 dark:border-orange-900/30 bg-orange-50/20 dark:bg-orange-900/5' : m.status === 'done' ? 'border-emerald-100 dark:border-emerald-900/30 bg-emerald-50/20 dark:bg-emerald-900/5' : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60')}>
                            {/* Status icon */}
                            <div className={cn('w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0 text-white')}>
                                {m.status === 'running' ? (
                                    <div className="w-7 h-7 rounded-lg bg-violet-600 flex items-center justify-center animate-pulse">
                                        <Activity size={13} className="text-white" />
                                    </div>
                                ) : m.status === 'done' ? (
                                    <div className="w-7 h-7 rounded-lg bg-emerald-500 flex items-center justify-center">
                                        <CheckCircle2 size={13} />
                                    </div>
                                ) : m.status === 'warning' ? (
                                    <div className="w-7 h-7 rounded-lg bg-orange-500 flex items-center justify-center">
                                        <AlertTriangle size={13} />
                                    </div>
                                ) : (
                                    <div className="w-7 h-7 rounded-lg border-2 border-slate-200 dark:border-neutral-700 flex items-center justify-center" style={{ color: m.color }}>
                                        {m.icon}
                                    </div>
                                )}
                            </div>

                            <div className="flex-1 min-w-0">
                                <div className="flex items-center justify-between gap-2 mb-1">
                                    <p className={cn('text-[11px] font-bold truncate', m.status === 'running' ? 'text-violet-700 dark:text-violet-400' : m.status === 'done' || m.status === 'warning' ? 'text-slate-700 dark:text-slate-300' : 'text-slate-400')}>{m.name}</p>
                                    <div className="flex items-center gap-1.5 flex-shrink-0">
                                        {(m.status === 'done' || m.status === 'warning') && m.findings > 0 && (
                                            <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-orange-100 text-orange-700">{m.findings} found</span>
                                        )}
                                        <span className={cn('text-[10px] font-bold', m.status === 'running' ? 'text-violet-600' : m.status === 'done' || m.status === 'warning' ? 'text-emerald-600' : 'text-slate-300')}>{m.progress}%</span>
                                    </div>
                                </div>
                                <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full transition-all duration-200"
                                        style={{ width: `${m.progress}%`, background: m.status === 'running' ? '#7c3aed' : m.status === 'warning' ? '#f97316' : m.status === 'done' ? '#059669' : '#e2e8f0' }} />
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>

                {/* Right panel — Log + Activity */}
                <div className="space-y-4">
                    {/* Activity mini-chart */}
                    {activityData.length > 1 && (
                        <div className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                            <p className="text-[11px] font-bold text-slate-500 uppercase tracking-wider mb-2">Real-time Findings</p>
                            <div className="h-[80px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={activityData} margin={{ top: 5, right: 5, left: -28, bottom: 0 }}>
                                        <defs>
                                            <linearGradient id="gScan" x1="0" y1="0" x2="0" y2="1">
                                                <stop offset="5%" stopColor="#7c3aed" stopOpacity={0.3} />
                                                <stop offset="95%" stopColor="#7c3aed" stopOpacity={0} />
                                            </linearGradient>
                                        </defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="t" tick={{ fontSize: 8, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 8, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <Tooltip formatter={(v: any) => [v, 'Findings']} />
                                        <Area isAnimationActive={false} dataKey="alerts" stroke="#7c3aed" strokeWidth={2} fill="url(#gScan)" />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    )}

                    {/* Live Log */}
                    <div className="bg-slate-900 dark:bg-black rounded-xl border border-slate-800 shadow-sm overflow-hidden">
                        <div className="flex items-center gap-2 px-3 py-2 border-b border-slate-800">
                            <div className="flex gap-1">
                                <div className="w-2.5 h-2.5 rounded-full bg-red-500" />
                                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500" />
                                <div className="w-2.5 h-2.5 rounded-full bg-green-500" />
                            </div>
                            <p className="text-[10px] font-mono text-slate-400 ml-1">aml-engine.log</p>
                            {phase === 'running' && <span className="ml-auto flex items-center gap-1 text-[9px] font-bold text-emerald-400"><span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />LIVE</span>}
                        </div>
                        <div ref={logRef} className="h-[240px] overflow-y-auto p-3 space-y-0.5 font-mono text-[10px]">
                            {logLines.map((line, i) => (
                                <p key={i} className={cn('leading-relaxed', line.includes('✓') ? 'text-emerald-400' : line.includes('▶') ? 'text-violet-400' : line.includes('══') ? 'text-slate-500' : line.includes('SCAN COMPLETE') ? 'text-emerald-400 font-bold' : 'text-slate-300')}>
                                    {line}
                                </p>
                            ))}
                            {phase === 'running' && <p className="text-emerald-400 animate-pulse">█</p>}
                        </div>
                    </div>
                </div>
            </div>

            {/* ── Findings Table (only after complete) ── */}
            <AnimatePresence>
                {phase === 'complete' && (
                    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}
                        className="space-y-4">

                        {/* Summary KPIs */}
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
                            {[
                                { l: 'Total Findings', v: totalFindings, color: 'text-slate-800 dark:text-white', bg: 'from-slate-700 to-slate-900' },
                                { l: 'Critical', v: criticalCount, color: 'text-red-600', bg: 'from-red-500 to-rose-700' },
                                { l: 'High', v: highCount, color: 'text-orange-600', bg: 'from-orange-400 to-amber-600' },
                                { l: 'Medium', v: FINDINGS.filter(f => f.severity === 'Medium').length, color: 'text-amber-500', bg: 'from-amber-400 to-orange-500' },
                                { l: 'Accounts Scanned', v: '12,847', color: 'text-emerald-600', bg: 'from-emerald-500 to-teal-600' },
                            ].map((k, i) => (
                                <motion.div key={k.l} initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: i * 0.06 }}
                                    className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                                    <div className={cn('w-6 h-6 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-2 shadow-sm', k.bg)}>
                                        <Shield size={11} />
                                    </div>
                                    <p className={cn('text-xl font-black', k.color)}>{k.v}</p>
                                    <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                                </motion.div>
                            ))}
                        </div>

                        {/* Findings Table */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                            <div className="flex items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                                <Shield size={16} className="text-emerald-500" />
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Scan Findings</p>
                                <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-50 text-red-600 font-bold">{totalFindings} issues detected</span>
                                <span className="ml-auto text-[10px] text-slate-400">Double-click to open case</span>
                            </div>
                            <div className="overflow-x-auto">
                                <table className="w-full text-left min-w-[900px]">
                                    <thead>
                                        <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                            {['#', 'Severity', 'Module', 'Customer / Account', 'Amount', 'Rule', 'Detail', 'Risk Score'].map(h => (
                                                <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 uppercase tracking-wider whitespace-nowrap">{h}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {FINDINGS.map((f, i) => {
                                            const sc = SEVERITY_CFG[f.severity];
                                            return (
                                                <motion.tr key={f.id} initial={{ opacity: 0, y: 6 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}
                                                    className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer transition-colors', sc.row)}>
                                                    <td className="py-3 pl-4 pr-2">
                                                        <div className={cn('w-2 h-2 rounded-full', sc.dot)} />
                                                    </td>
                                                    <td className="py-3 pl-4 pr-2">
                                                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', sc.badge)}>{f.severity}</span>
                                                    </td>
                                                    <td className="py-3 pl-4 pr-2">
                                                        <span className="text-[11px] text-slate-500 dark:text-slate-400">{f.module}</span>
                                                    </td>
                                                    <td className="py-3 pl-4 pr-2">
                                                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{f.customer}</p>
                                                        <p className="text-[10px] font-mono text-slate-400">{f.accNo}</p>
                                                    </td>
                                                    <td className="py-3 pl-4 pr-2">
                                                        <span className="text-[11px] font-black text-red-600">{fmt(f.amount)}</span>
                                                    </td>
                                                    <td className="py-3 pl-4 pr-2">
                                                        <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{f.rule}</span>
                                                    </td>
                                                    <td className="py-3 pl-4 pr-2 max-w-xs">
                                                        <p className="text-[10px] text-slate-500 line-clamp-2">{f.detail}</p>
                                                    </td>
                                                    <td className="py-3 pl-4 pr-4">
                                                        {f.riskScore > 0 ? (
                                                            <div className="flex items-center gap-1.5">
                                                                <div className="w-10 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                                    <div className="h-full rounded-full" style={{ width: `${f.riskScore}%`, background: f.riskScore >= 90 ? '#ef4444' : f.riskScore >= 70 ? '#f97316' : '#f59e0b' }} />
                                                                </div>
                                                                <span className={cn('text-[10px] font-black', f.riskScore >= 90 ? 'text-red-600' : f.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500')}>{f.riskScore}</span>
                                                            </div>
                                                        ) : <span className="text-[10px] text-slate-400">—</span>}
                                                    </td>
                                                </motion.tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap gap-3">
                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white hover:opacity-90 transition-all"
                                style={{ background: 'linear-gradient(135deg,#ef4444,#dc2626)' }}>
                                <AlertTriangle size={13} /> Create SARs for Critical ({criticalCount})
                            </button>
                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold text-white hover:opacity-90 transition-all"
                                style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                                <ArrowUpRight size={13} /> Escalate All High ({highCount})
                            </button>
                            <button className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                                <Download size={13} /> Export Full Report (PDF)
                            </button>
                            <button onClick={() => {
                                setPhase('config');
                                setModules(MODULES.map(m => ({ ...m })));
                                setElapsed(0);
                                setLogLines([]);
                                setScanComplete(false);
                            }} className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all">
                                <RefreshCw size={13} /> Run New Scan
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
}
