import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Shield, ChevronRight, ChevronLeft, Download, Activity,
    Globe, User, Banknote, Clock, AlertTriangle, CheckCircle2,
    FileText, ArrowUpRight, XCircle, AlertCircle, Lock,
    Zap, Eye, Fingerprint, Send, MessageSquare, MapPin
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, RadarChart, Radar, PolarGrid,
    PolarAngleAxis, PolarRadiusAxis
} from 'recharts';

/* ── Types (inline — mirrors AMLMonitor) ── */
type AlertLevel = 'Critical' | 'High' | 'Medium' | 'Low';
type AlertStatus = 'Open' | 'Investigating' | 'Cleared' | 'Escalated';
export interface AMLAlert {
    id: string; ref: string; level: AlertLevel; status: AlertStatus;
    rule: string; customer: string; accNo: string; amount: number;
    location: string; detectedAt: string; assignedTo: string; riskScore: number;
    reason: string; txnCount: number;
}

interface Props {
    alert: AMLAlert;
    allAlerts: AMLAlert[];
    onBack: () => void;
    onSelect: (a: AMLAlert) => void;
}

/* ── Configs ── */
const LEVEL_CFG: Record<AlertLevel, { badge: string; dot: string; text: string; bg: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', text: 'text-red-600', bg: 'from-red-500 to-rose-700' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', text: 'text-orange-600', bg: 'from-orange-400 to-amber-600' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', text: 'text-amber-500', bg: 'from-amber-400 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', text: 'text-sky-600', bg: 'from-sky-400 to-blue-600' },
};
const STATUS_CFG: Record<AlertStatus, { badge: string; icon: React.ReactNode; label: string }> = {
    Open: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <AlertCircle size={11} />, label: 'Open' },
    Investigating: { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <Clock size={11} />, label: 'Investigating' },
    Cleared: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <CheckCircle2 size={11} />, label: 'Cleared' },
    Escalated: { badge: 'bg-violet-100 text-violet-700 dark:bg-violet-900/30 dark:text-violet-400', icon: <ArrowUpRight size={11} />, label: 'Escalated' },
};

const RULE_DESCRIPTIONS: Record<string, { desc: string; pmla: string; action: string }> = {
    'Structuring Pattern': { desc: 'Multiple transactions deliberately structured below reporting thresholds to avoid detection and CTR filing requirements.', pmla: 'PMLA 2002 — S.3 (Offence of Money Laundering) · FINTRAC Guideline 8', action: 'File CTR/SAR with FIU-IND. Investigate all related accounts. Consider account freeze.' },
    'Sanctions Match': { desc: 'Partial or full name/entity match against one or more international sanctions lists (OFAC, UN, MEA, EU).', pmla: 'UAPA 2019 · UN Security Council Resolutions · FATF Recommendation 6', action: 'Freeze account immediately. Report to MLRO within 24h. Notify RBI and FIU-IND.' },
    'Velocity Anomaly': { desc: 'Transaction velocity significantly exceeds the customer\'s historical baseline and peer group benchmarks.', pmla: 'PMLA S.12 · RBI AML Master Direction 2023 — Para 8', action: 'Request transaction justification from customer. Enhanced monitoring for 90 days.' },
    'Layering Detected': { desc: 'Funds moved across multiple accounts/entities to obscure origin — classic money laundering layering stage.', pmla: 'PMLA S.3 · Egmont Group — FIU Typologies 2024', action: 'Map full transaction network. Freeze involved accounts. File SAR with complete graph analysis.' },
    'High-Risk Geography': { desc: 'Transaction with FATF grey-listed or high-risk jurisdiction without documented business purpose.', pmla: 'FATF Recommendation 19 · RBI Circular — DNBS(PD) CC.No.394/03.10.001/2014-15', action: 'Verify legitimate business purpose. Enhanced CDD required. Consider CBWTR filing.' },
    'Dormant Reactivation': { desc: 'Long-dormant account suddenly reactivated with high-value inflows followed by rapid outflows.', pmla: 'PMLA S.12 · RBI KYC Master Direction 2016 — Para 38', action: 'Perform fresh KYC. Request source-of-funds declaration. Enhanced transaction monitoring.' },
    'Round-Trip Funds': { desc: 'Funds returned to originating account via intermediate entities — suggests placement and layering.', pmla: 'PMLA S.3 · RBI AML Master Direction 2023 — Para 9(iii)', action: 'Identify all intermediaries. File SAR. Monitor all involved accounts for 180 days.' },
    'PEP Transaction': { desc: 'Transaction involving a Politically Exposed Person requiring enhanced due diligence.', pmla: 'PMLA S.12A · RBI KYC MD 2016 — Para 7 · FATF Recommendation 12', action: 'Apply EDD. Obtain senior management approval. Document source of wealth and funds.' },
};

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

/* ── Risk trend mock (per alert index) ── */
const buildRiskTrend = (base: number) =>
    Array.from({ length: 7 }, (_, i) => ({ d: `Day ${i + 1}`, score: Math.max(20, Math.min(100, base + Math.round(Math.sin(i) * 12 - i * 1.5))) }));

const buildTxnVolume = (count: number) =>
    Array.from({ length: 7 }, (_, i) => ({ d: `D${i + 1}`, txns: Math.max(1, Math.round((count / 7) * (0.6 + Math.random() * 0.8))) }));

const RISK_DIMENSIONS = [
    { subject: 'Behavioural', key: 'b' },
    { subject: 'Geographic', key: 'g' },
    { subject: 'Velocity', key: 'v' },
    { subject: 'Network', key: 'n' },
    { subject: 'Historical', key: 'h' },
    { subject: 'Regulatory', key: 'r' },
];

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-lg px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.stroke ?? p.fill }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const TABS = ['Overview', 'Risk Analysis', 'Timeline', 'Evidence', 'Actions', 'Notes'];

export default function AMLAlertDetailView({ alert: a, allAlerts, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [savedNotes, setSavedNotes] = useState<string[]>([
        `[${a.detectedAt}] Alert auto-generated by AML Engine v4.2. Rule triggered: ${a.rule}. Assigned to ${a.assignedTo}.`,
    ]);

    const lc = LEVEL_CFG[a.level];
    const sc = STATUS_CFG[a.status];
    const ruleInfo = RULE_DESCRIPTIONS[a.rule] ?? { desc: 'Suspicious activity detected by AML monitoring system.', pmla: 'PMLA 2002', action: 'Review and escalate as appropriate.' };

    const currentIdx = allAlerts.findIndex(x => x.id === a.id);
    const prev = currentIdx > 0 ? allAlerts[currentIdx - 1] : null;
    const next = currentIdx < allAlerts.length - 1 ? allAlerts[currentIdx + 1] : null;

    const riskTrend = useMemo(() => buildRiskTrend(a.riskScore), [a.riskScore]);
    const txnVolume = useMemo(() => buildTxnVolume(a.txnCount), [a.txnCount]);

    const radarData = useMemo(() => RISK_DIMENSIONS.map(d => ({
        subject: d.subject,
        A: Math.max(20, Math.min(100, a.riskScore + Math.round(Math.sin(d.key.charCodeAt(0)) * 20))),
    })), [a.riskScore]);

    const ACTIONS = [
        { label: 'Escalate to MLRO', icon: <ArrowUpRight size={14} />, color: 'bg-violet-600 hover:bg-violet-700 text-white', disabled: a.status === 'Cleared' },
        { label: 'File SAR Report', icon: <FileText size={14} />, color: 'bg-indigo-600 hover:bg-indigo-700 text-white', disabled: false },
        { label: 'Freeze Account', icon: <Lock size={14} />, color: 'bg-red-600 hover:bg-red-700 text-white', disabled: a.status === 'Cleared' },
        { label: 'Request EDD', icon: <Fingerprint size={14} />, color: 'bg-orange-500 hover:bg-orange-600 text-white', disabled: false },
        { label: 'Mark Cleared', icon: <CheckCircle2 size={14} />, color: 'bg-emerald-600 hover:bg-emerald-700 text-white', disabled: a.status === 'Cleared' },
        { label: 'Notify LEA / ED', icon: <Send size={14} />, color: 'bg-rose-600 hover:bg-rose-700 text-white', disabled: a.level === 'Low' },
        { label: 'Add to Watchlist', icon: <Eye size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
        { label: 'Generate Report', icon: <Download size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
        { label: 'Request Justification', icon: <MessageSquare size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
        { label: 'Enhanced Monitoring', icon: <Activity size={14} />, color: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800', disabled: false },
    ];

    const TIMELINE_STEPS = [
        { time: a.detectedAt, label: 'Alert Auto-Generated', desc: `AML Engine triggered rule: ${a.rule}`, done: true },
        { time: '+5 mins', label: 'Analyst Assigned', desc: `Case assigned to ${a.assignedTo}`, done: true },
        { time: '+2 hrs', label: 'Initial Review', desc: 'Transaction history and account profile reviewed', done: a.status !== 'Open' },
        { time: '+8 hrs', label: 'Customer Communication', desc: 'Source-of-funds declaration requested', done: a.status === 'Cleared' || a.status === 'Escalated' },
        { time: '+24 hrs', label: 'MLRO Review', desc: 'Senior compliance officer review completed', done: a.status === 'Escalated' || a.status === 'Cleared' },
        { time: 'T+7 days', label: 'FIU-IND Filing Deadline', desc: 'SAR must be filed with FIU-IND if suspicious', done: a.status === 'Cleared' },
    ];

    const EVIDENCE_DOCS = [
        { name: 'AML_Alert_Log.pdf', type: 'System Log', size: '248 KB', date: a.detectedAt },
        { name: 'TXN_Statement_Extract.xlsx', type: 'Transaction Data', size: '1.2 MB', date: a.detectedAt },
        { name: 'Account_KYC_Profile.pdf', type: 'KYC Document', size: '3.4 MB', date: '01 Jan 2025' },
        { name: 'ML_Scoring_Report.json', type: 'ML Output', size: '89 KB', date: a.detectedAt },
        { name: 'Network_Graph_Analysis.png', type: 'Graph Analysis', size: '2.1 MB', date: a.detectedAt },
    ];

    return (
        <div className="space-y-5 pb-12">
            {/* ── Header ── */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-emerald-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> AML Monitor
                        </button>
                        <ChevronRight size={12} />
                        <span className="text-slate-600 dark:text-slate-300 font-medium">Fraud & Risk</span>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{a.ref}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', lc.bg)}>
                            <Shield size={18} />
                        </div>
                        AML Alert — {a.rule}
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', lc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', lc.dot)} />{a.level} Priority
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sc.badge)}>
                            {sc.icon} {sc.label}
                        </span>
                        <span className="text-[11px] text-slate-400 font-mono">{a.ref}</span>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-30 transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{currentIdx + 1} / {allAlerts.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:bg-white dark:hover:bg-neutral-800 disabled:opacity-30 transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <XCircle size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white hover:opacity-90 transition-all"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* ── KPI Strip ── */}
            <motion.div {...fd(0.06)} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Risk Score', v: `${a.riskScore}/100`, color: a.riskScore >= 90 ? 'text-red-600' : a.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500' },
                    { l: 'Amount Flagged', v: fmt(a.amount), color: 'text-red-600' },
                    { l: 'Transactions', v: `${a.txnCount}`, color: 'text-slate-800 dark:text-white' },
                    { l: 'Location', v: a.location, color: 'text-slate-800 dark:text-white' },
                    { l: 'Detected', v: a.detectedAt, color: 'text-slate-800 dark:text-white' },
                    { l: 'Assigned To', v: a.assignedTo.split(' ')[0], color: 'text-violet-600' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p>
                        <p className={cn('text-sm font-black mt-0.5 truncate', k.color)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* ── Tabs ── */}
            <motion.div {...fd(0.1)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                {/* Tab Bar */}
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap transition-all border-b-2',
                                tab === t ? 'text-emerald-600 border-emerald-500 bg-emerald-50/50 dark:bg-emerald-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t}
                        </button>
                    ))}
                </div>

                {/* Tab Content */}
                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.18 }}>

                            {/* ── OVERVIEW ── */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    {/* Left — Details Table */}
                                    <div className="space-y-4">
                                        <h3 className="text-xs font-bold text-slate-500 uppercase tracking-wider">Alert Details</h3>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { label: 'AML Rule Triggered', value: a.rule, icon: <Shield size={13} />, accent: 'font-bold text-violet-700 dark:text-violet-400' },
                                                { label: 'Customer / Entity', value: a.customer, icon: <User size={13} /> },
                                                { label: 'Account Number', value: a.accNo, icon: <Banknote size={13} />, mono: true },
                                                { label: 'Amount Flagged', value: fmt(a.amount), icon: <Banknote size={13} />, accent: 'font-black text-red-600' },
                                                { label: 'No. of Transactions', value: `${a.txnCount} transactions`, icon: <Activity size={13} /> },
                                                { label: 'Location', value: a.location, icon: <MapPin size={13} /> },
                                                { label: 'Detected At', value: a.detectedAt, icon: <Clock size={13} /> },
                                                { label: 'Assigned To', value: a.assignedTo, icon: <User size={13} /> },
                                                { label: 'Alert Reference', value: a.ref, icon: <FileText size={13} />, mono: true },
                                            ].map(row => (
                                                <div key={row.label} className="flex items-start justify-between gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <div className="flex items-center gap-2 text-slate-400 flex-shrink-0">
                                                        {row.icon}
                                                        <span className="text-[11px] font-medium whitespace-nowrap">{row.label}</span>
                                                    </div>
                                                    <p className={cn('text-xs text-right text-slate-700 dark:text-slate-300', row.mono && 'font-mono', row.accent)}>{row.value}</p>
                                                </div>
                                            ))}
                                        </div>

                                        {/* Detection Reason */}
                                        <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-amber-600 mb-2 flex items-center gap-1.5"><AlertTriangle size={11} /> Detection Reason</p>
                                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{a.reason}</p>
                                        </div>
                                    </div>

                                    {/* Right — Risk Score + Rule Info */}
                                    <div className="space-y-4">
                                        {/* Risk Score Gauge */}
                                        <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-5 text-center">
                                            <p className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider mb-3">ML Risk Score</p>
                                            <div className="relative w-36 h-36 mx-auto">
                                                <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
                                                    <circle cx="60" cy="60" r="50" fill="none" stroke="rgba(0,0,0,0.05)" strokeWidth="12" />
                                                    <circle cx="60" cy="60" r="50" fill="none"
                                                        stroke={a.riskScore >= 90 ? '#ef4444' : a.riskScore >= 70 ? '#f97316' : '#f59e0b'}
                                                        strokeWidth="12" strokeLinecap="round"
                                                        strokeDasharray={`${(a.riskScore / 100) * 314} 314`} />
                                                </svg>
                                                <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                    <p className={cn('text-4xl font-black', lc.text)}>{a.riskScore}</p>
                                                    <p className="text-[10px] text-slate-400">/100</p>
                                                </div>
                                            </div>
                                            <p className={cn('text-sm font-bold mt-2', lc.text)}>
                                                {a.riskScore >= 90 ? '🔴 Extreme Risk' : a.riskScore >= 70 ? '🟠 High Risk' : '🟡 Moderate Risk'}
                                            </p>
                                        </div>

                                        {/* Rule Description */}
                                        <div className="rounded-xl border border-violet-100 dark:border-violet-900/30 bg-violet-50 dark:bg-violet-900/10 p-4 space-y-3">
                                            <p className="text-[10px] font-bold uppercase tracking-wider text-violet-600">Rule Context</p>
                                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{ruleInfo.desc}</p>
                                            <div>
                                                <p className="text-[10px] font-bold text-violet-600 mb-1">Regulatory Basis</p>
                                                <p className="text-[11px] font-mono text-slate-500 dark:text-slate-400">{ruleInfo.pmla}</p>
                                            </div>
                                            <div className="bg-white dark:bg-neutral-800/60 rounded-lg p-3">
                                                <p className="text-[10px] font-bold text-slate-500 mb-1">Recommended Action</p>
                                                <p className="text-xs text-slate-700 dark:text-slate-400 leading-relaxed">{ruleInfo.action}</p>
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── RISK ANALYSIS ── */}
                            {tab === 'Risk Analysis' && (
                                <div className="space-y-6">
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        {/* Risk Score Trend */}
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">7-Day Risk Score Trend</p>
                                            <div className="h-[180px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <AreaChart data={riskTrend} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                        <defs>
                                                            <linearGradient id="gRisk" x1="0" y1="0" x2="0" y2="1">
                                                                <stop offset="5%" stopColor="#ef4444" stopOpacity={0.25} />
                                                                <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                                            </linearGradient>
                                                        </defs>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis domain={[0, 100]} tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Area isAnimationActive={false} dataKey="score" name="Risk Score" stroke="#ef4444" strokeWidth={2.5} fill="url(#gRisk)" dot={{ fill: '#ef4444', r: 3, strokeWidth: 0 }} />
                                                    </AreaChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>

                                        {/* Txn Volume */}
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Daily Transaction Volume</p>
                                            <div className="h-[180px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <BarChart data={txnVolume} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                        <Tooltip content={<ChartTip />} />
                                                        <Bar isAnimationActive={false} dataKey="txns" name="Transactions" fill="#7c3aed" radius={[4, 4, 0, 0]} />
                                                    </BarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>
                                    </div>

                                    {/* Risk Radar */}
                                    <div className="grid sm:grid-cols-2 gap-5">
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Risk Dimension Radar</p>
                                            <div className="h-[200px]">
                                                <ResponsiveContainer width="100%" height="100%">
                                                    <RadarChart data={radarData} margin={{ top: 5, right: 20, left: 20, bottom: 5 }}>
                                                        <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                                        <PolarAngleAxis dataKey="subject" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                                        <PolarRadiusAxis angle={30} domain={[0, 100]} tick={{ fontSize: 8, fill: '#94a3b8' }} />
                                                        <Radar name="Risk" dataKey="A" stroke="#ef4444" fill="#ef4444" fillOpacity={0.15} strokeWidth={2} />
                                                    </RadarChart>
                                                </ResponsiveContainer>
                                            </div>
                                        </div>

                                        {/* Risk breakdown bars */}
                                        <div className="space-y-3">
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Risk Breakdown</p>
                                            {radarData.map(r => (
                                                <div key={r.subject}>
                                                    <div className="flex justify-between text-[11px] mb-1">
                                                        <span className="text-slate-500">{r.subject}</span>
                                                        <span className="font-bold" style={{ color: r.A >= 70 ? '#ef4444' : r.A >= 50 ? '#f97316' : '#f59e0b' }}>{r.A}</span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full transition-all"
                                                            style={{ width: `${r.A}%`, background: r.A >= 70 ? '#ef4444' : r.A >= 50 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── TIMELINE ── */}
                            {tab === 'Timeline' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between mb-2">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Investigation Timeline & SLA</p>
                                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 font-bold">T+7 day FIU deadline</span>
                                    </div>
                                    <div className="relative pl-8 space-y-0">
                                        {/* Line */}
                                        <div className="absolute left-3 top-3 bottom-3 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                        {TIMELINE_STEPS.map((step, i) => (
                                            <div key={i} className="relative pb-6 last:pb-0">
                                                {/* Dot */}
                                                <div className={cn('absolute -left-5 w-4 h-4 rounded-full border-2 flex items-center justify-center',
                                                    step.done ? 'border-emerald-500 bg-emerald-500' : i === TIMELINE_STEPS.findIndex(s => !s.done) ? 'border-amber-400 bg-amber-400 animate-pulse' : 'border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-900')}>
                                                    {step.done && <Check className="w-2 h-2 text-white" strokeWidth={3} />}
                                                </div>
                                                <div className={cn('bg-white dark:bg-neutral-900/60 rounded-xl border p-4', step.done ? 'border-emerald-100 dark:border-emerald-900/30' : 'border-slate-100 dark:border-neutral-800')}>
                                                    <div className="flex items-center justify-between mb-1">
                                                        <p className="text-xs font-bold text-slate-800 dark:text-white">{step.label}</p>
                                                        <span className="text-[10px] font-mono text-slate-400">{step.time}</span>
                                                    </div>
                                                    <p className="text-xs text-slate-500">{step.desc}</p>
                                                    {step.done && <span className="mt-1.5 text-[10px] font-bold text-emerald-600 flex items-center gap-1"><CheckCircle2 size={10} /> Completed</span>}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── EVIDENCE ── */}
                            {tab === 'Evidence' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Supporting Evidence & Documents</p>
                                    <div className="space-y-2">
                                        {EVIDENCE_DOCS.map((doc, i) => (
                                            <div key={i} className="flex items-center gap-4 p-4 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all">
                                                <div className="w-9 h-9 rounded-xl bg-violet-50 dark:bg-violet-900/20 flex items-center justify-center text-violet-600 flex-shrink-0">
                                                    <FileText size={16} />
                                                </div>
                                                <div className="flex-1 min-w-0">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{doc.name}</p>
                                                    <p className="text-[10px] text-slate-400">{doc.type} · {doc.size} · {doc.date}</p>
                                                </div>
                                                <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all flex-shrink-0">
                                                    <Download size={11} /> Download
                                                </button>
                                            </div>
                                        ))}
                                    </div>
                                    <div className="bg-amber-50 dark:bg-amber-900/10 border border-amber-200 dark:border-amber-900/30 rounded-xl p-4 text-xs text-amber-700 dark:text-amber-400">
                                        <p className="font-bold mb-1 flex items-center gap-1.5"><Lock size={11} /> Chain of Custody Notice</p>
                                        All evidence is tamper-proof and stored in compliance with PMLA 2002 audit trail requirements. Do not alter original logs.
                                    </div>
                                </div>
                            )}

                            {/* ── ACTIONS ── */}
                            {tab === 'Actions' && (
                                <div className="space-y-5">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Compliance Actions</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {ACTIONS.map((action, i) => (
                                            <button key={i} disabled={action.disabled}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', action.color)}>
                                                {action.icon} {action.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-sky-50 dark:bg-sky-900/10 border border-sky-200 dark:border-sky-900/30 rounded-xl p-4 text-xs text-sky-700 dark:text-sky-400">
                                        All actions are logged in the immutable audit trail. Escalation and freeze actions require MLRO authorization.
                                    </div>
                                </div>
                            )}

                            {/* ── NOTES ── */}
                            {tab === 'Notes' && (
                                <div className="space-y-4">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Investigation Notes</p>
                                    <div className="space-y-3">
                                        {savedNotes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed border border-slate-100 dark:border-neutral-800">
                                                {n}
                                            </div>
                                        ))}
                                    </div>
                                    <div className="space-y-2">
                                        <textarea value={note} onChange={e => setNote(e.target.value)} rows={4}
                                            placeholder="Add an investigation note..."
                                            className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-400/40 resize-none" />
                                        <button onClick={() => { if (note.trim()) { setSavedNotes(p => [...p, `[05 Mar — Manual] ${note}`]); setNote(''); } }}
                                            disabled={!note.trim()}
                                            className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40 transition-all"
                                            style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                                            <Send size={12} /> Save Note
                                        </button>
                                    </div>
                                </div>
                            )}

                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* ── Prev / Next Navigation ── */}
            <motion.div {...fd(0.16)} className="flex items-center justify-between gap-3">
                <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {prev ? prev.ref : 'First Alert'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-emerald-600 transition-colors font-medium">
                    ↩ Back to AML Monitor
                </button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.ref : 'Last Alert'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}

/* tiny helper used in Timeline */
function Check({ className, strokeWidth }: { className?: string; strokeWidth?: number }) {
    return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={strokeWidth ?? 2}
            strokeLinecap="round" strokeLinejoin="round" className={className}>
            <polyline points="20 6 9 17 4 12" />
        </svg>
    );
}
