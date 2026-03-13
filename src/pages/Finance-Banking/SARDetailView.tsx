import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, FileText, XCircle, AlertTriangle,
    CheckCircle2, Clock, Shield, Activity, MapPin,
    User, Globe, ArrowUpRight, Download, RefreshCw,
    AlertCircle, Eye, Check, BadgeAlert, TrendingUp,
    Send, FilePlus, FileCheck, FileClock, FileX,
    Banknote, Layers, Lock, MessageSquare, Siren,
    PhoneCall, BarChart3
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer
} from 'recharts';
import type { SAR, SARStatus, SARPriority } from './sarTypes';

/* ── Config ── */
const PRIORITY_CFG: Record<SARPriority, { badge: string; dot: string; gradient: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', gradient: 'from-red-500 to-rose-600' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', gradient: 'from-orange-400 to-red-500' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', gradient: 'from-amber-400 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', gradient: 'from-sky-400 to-blue-500' },
};

const STATUS_CFG: Record<SARStatus, { badge: string; icon: React.ReactNode; step: number }> = {
    Draft: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-700 dark:text-slate-300', icon: <FilePlus size={11} />, step: 0 },
    'Under Review': { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <FileClock size={11} />, step: 1 },
    Filed: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <FileCheck size={11} />, step: 3 },
    Escalated: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <FileX size={11} />, step: 4 },
    Rejected: { badge: 'bg-neutral-100 text-neutral-500 dark:bg-neutral-800 dark:text-neutral-400', icon: <XCircle size={11} />, step: 4 },
};

const CATEGORY_CONTEXT: Record<string, { desc: string; regulatoryRef: string; mitigations: string[]; relatedTypes: string[] }> = {
    'Money Laundering': {
        desc: 'Placement, layering, or integration of illicitly obtained funds through the banking system. Includes structuring, smurfing, and shell company transactions designed to obscure the origin of funds.',
        regulatoryRef: 'PMLA 2002, Section 12 · FATF Recommendation 20 · RBI Master Direction on KYC',
        mitigations: ['File STR with FIU-IND within 7 days', 'Freeze implicated accounts pending LEA instruction', 'Conduct transaction graph analysis for linked accounts', 'Escalate to MLRO immediately', 'Preserve all evidence per chain-of-custody protocol'],
        relatedTypes: ['Smurfing / Structuring', 'Shell Company Layering', 'Real Estate Laundering', 'Trade-Based ML'],
    },
    'Terrorist Financing': {
        desc: 'Collection, provision, or movement of funds intended to support terrorist activities or organisations. Even small amounts from legitimate sources may qualify under UAPA/FATF definitions.',
        regulatoryRef: 'UAPA 2019 · FATF Recommendation 5 · Section 12A PMLA · UN Security Council Resolutions',
        mitigations: ['Immediately notify FIU-IND and report to UAPA cell', 'Freeze all linked accounts', 'Cross-match against UN/OFAC/MEA sanction lists', 'Alert law enforcement agencies (NIA, ED)', 'Do NOT inform the customer (tipping-off offence)'],
        relatedTypes: ['Hawala Transfers', 'Crowdfunding for Terror', 'Virtual Asset Abuse', 'Trade Mis-invoicing'],
    },
    'Structured Transactions': {
        desc: 'Deliberate break-up of large cash transactions into smaller amounts to evade CTR (Cash Transaction Report) filing thresholds. Also called "smurfing" when multiple individuals are involved.',
        regulatoryRef: 'PMLA 2002 Section 12 · RBI CTR/STR Reporting · FATF Recommendation 20',
        mitigations: ['Aggregate transaction analysis across branches', 'File consolidated STR covering all structured legs', 'Freeze accounts showing smurfing pattern', 'Alert branch managers of the pattern', 'Enhance monitoring threshold for the customer'],
        relatedTypes: ['Cash Smurfing', 'Threshold Structuring', 'Round-Tripping', 'Layering via Deposits'],
    },
    'Identity Fraud': {
        desc: 'Use of stolen, synthetic, or forged identity documents to open accounts, obtain credit, or conduct high-value transactions in a victim\'s name without their knowledge.',
        regulatoryRef: 'IT Act 2000 Section 66C · IPC Section 420 · RBI KYC Master Direction 2016',
        mitigations: ['Flag account — block all transactions immediately', 'Re-verify KYC with UIDAI/DigiLocker', 'Notify genuine customer if identity stolen', 'File police FIR for document forgery', 'Report to credit bureaus (CIBIL, Equifax)'],
        relatedTypes: ['Synthetic ID Fraud', 'Document Forgery', 'Ghost Banking', 'Account Opening Fraud'],
    },
    'Insider Trading': {
        desc: 'Bank employee deliberately misuses privileged access to divert funds, manipulate records, approve fraudulent loans, or sell confidential customer data for personal or third-party gain.',
        regulatoryRef: 'IBA Guidelines on Staff Accountability · RBI Internal Control Circular · IPC Section 409',
        mitigations: ['Suspend employee system access immediately', 'Preserve all digital audit trails and logs', 'Initiate internal enquiry — notify HR & Legal', 'Notify SEBI if securities-related insider trading', 'Report to RBI Fraud Monitoring Division if > ₹5Cr'],
        relatedTypes: ['Embezzlement', 'Collusion with External Party', 'Rogue Trader', 'Data Theft'],
    },
    'Wire Fraud': {
        desc: 'Business Email Compromise (BEC) or executive impersonation to authorise large SWIFT/RTGS wire transfers to fraudulent overseas or domestic accounts. Often involves compromised corporate email.',
        regulatoryRef: 'RBI SWIFT Security Guidelines · IPC Section 420 · SWIFT Customer Security Programme (CSP)',
        mitigations: ['Issue SWIFT recall (MT 192) immediately', 'Contact correspondent bank to freeze beneficiary funds', 'Alert INTERPOL via central bank if international', 'File complaint with SFIO / CID Cybercrime cell', 'Engage SWIFT-ISAC for threat intelligence sharing'],
        relatedTypes: ['BEC (Business Email Compromise)', 'CEO Impersonation', 'Invoice Fraud', 'SWIFT Interception'],
    },
    'Cyber Fraud': {
        desc: 'Account takeover, OTP interception, phishing, or malware-based attacks that result in unauthorised fund transfers. Increasingly involves APT groups targeting banking infrastructure.',
        regulatoryRef: 'RBI Cybersecurity Framework 2016 · IT Act 2000 Section 66 · CERT-In Reporting Mandate',
        mitigations: ['Force-revoke all active sessions and tokens', 'Reset customer credentials immediately', 'Raise chargeback for unauthorised transactions', 'Report phishing domains to CERT-In', 'Notify customer and issue stepped-up authentication'],
        relatedTypes: ['Phishing / Vishing', 'SIM Swap Fraud', 'Malware / RAT Attack', 'Deepfake Social Engineering'],
    },
    'Tax Evasion': {
        desc: 'Deliberate concealment of income, assets, or transactions from tax authorities through unreported cash flows, off-book transactions, or use of shell structures to avoid legitimate tax obligations.',
        regulatoryRef: 'Income Tax Act 1961 Section 276C · PMLA 2002 · FEMA 1999 · Black Money Act 2015',
        mitigations: ['File STR with FIU-IND citing suspicious cash pattern', 'Flag account for Enhanced Due Diligence (EDD)', 'Share intelligence with Income Tax Department', 'Halt bulk cash withdrawals pending verification', 'Conduct source-of-funds verification for all major credits'],
        relatedTypes: ['Benami Transactions', 'Offshore Account Abuse', 'Cash-Intensive Business Manipulation', 'Invoice Inflation'],
    },
};

const SAR_LIFECYCLE = [
    { label: 'SAR Initiated', sub: 'ML anomaly detected or analyst raised' },
    { label: 'Under Review', sub: 'Compliance team reviewing evidence' },
    { label: 'Documentation Complete', sub: 'All supporting docs attached' },
    { label: 'Filed to FIU-IND', sub: 'STR submitted to regulator' },
    { label: 'Case Closed / Escalated', sub: 'LEA notified or case archived' },
];

const RISK_HISTORY = [
    { t: 'T-6d', score: 38 }, { t: 'T-5d', score: 52 }, { t: 'T-4d', score: 61 },
    { t: 'T-3d', score: 70 }, { t: 'T-2d', score: 78 }, { t: 'T-1d', score: 85 }, { t: 'Today', score: 97 },
];

const TABS = ['Overview', 'Timeline & SLA', 'Risk Analysis', 'Evidence', 'Actions', 'Notes'] as const;

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;

/* ── Tooltip ── */
const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-600 dark:text-slate-300 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.stroke ?? p.fill }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

/* ── Props ── */
interface Props {
    sar: SAR;
    allSARs: SAR[];
    onBack: () => void;
    onSelect: (s: SAR) => void;
}

/* ── Component ── */
export default function SARDetailView({ sar: s, allSARs, onBack, onSelect }: Props) {
    const [tab, setTab] = useState<typeof TABS[number]>('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        { time: s.detectedAt, author: 'System', text: `SAR auto-generated by ML AML screening engine v3.1. Category: ${s.category}. Risk score: ${s.riskScore}/100.` }
    ]);
    const [actionDone, setActionDone] = useState<string | null>(null);
    const [statusOverride, setStatusOverride] = useState<SARStatus | null>(null);

    const pc = PRIORITY_CFG[s.priority];
    const currentStatus = statusOverride ?? s.status;
    const st = STATUS_CFG[currentStatus];
    const ctx = CATEGORY_CONTEXT[s.category] ?? CATEGORY_CONTEXT['Money Laundering'];
    const idx = allSARs.findIndex(x => x.id === s.id);
    const riskColor = s.riskScore >= 90 ? '#ef4444' : s.riskScore >= 70 ? '#f97316' : s.riskScore >= 50 ? '#f59e0b' : '#10b981';

    return (
        <div className="space-y-5 pb-10">

            {/* ── Breadcrumb + Nav ── */}
            <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                    <button onClick={onBack} className="hover:text-violet-600 transition-colors flex items-center gap-1 font-medium">
                        <ChevronLeft size={12} /> SAR Register
                    </button>
                    <span>/</span>
                    <span className="text-slate-500">Fraud & Risk Management</span>
                    <span>/</span>
                    <span className="font-mono text-slate-700 dark:text-slate-300">{s.ref}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                            <div className={cn('w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br', pc.gradient)}>
                                <FileText size={18} />
                            </div>
                            {s.category}
                            <span className="text-sm font-normal text-slate-400">— {s.ref}</span>
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', pc.badge)}>
                                <div className={cn('w-1.5 h-1.5 rounded-full', pc.dot)} /> {s.priority}
                            </span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', st.badge)}>
                                {st.icon} {currentStatus}
                            </span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-400 font-mono">{s.accNo}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-400">Detected: {s.detectedAt}</span>
                            {s.fiuRef && <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 font-mono font-bold">{s.fiuRef}</span>}
                        </div>
                    </div>

                    {/* Prev / Next */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button onClick={() => idx > 0 && onSelect(allSARs[idx - 1])} disabled={idx === 0}
                            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                            <ChevronLeft size={13} /> Prev
                        </button>
                        <span className="text-xs text-slate-400 min-w-[50px] text-center">{idx + 1}/{allSARs.length}</span>
                        <button onClick={() => idx < allSARs.length - 1 && onSelect(allSARs[idx + 1])} disabled={idx === allSARs.length - 1}
                            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                            Next <ChevronRight size={13} />
                        </button>
                    </div>
                </div>
            </div>

            {/* ── KPI Strip ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Amount Involved', v: fmt(s.amount), color: 'text-red-600', sub: 'Total exposure' },
                    { l: 'ML Risk Score', v: `${s.riskScore}/100`, color: s.riskScore >= 90 ? 'text-red-600' : s.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500', sub: 'AML model confidence' },
                    { l: 'Filing Deadline', v: s.filingDeadline, color: (currentStatus === 'Draft' || currentStatus === 'Under Review') ? 'text-orange-600' : 'text-emerald-600', sub: 'FIU-IND deadline' },
                    { l: 'Assigned Analyst', v: s.assignedTo, color: 'text-indigo-600', sub: 'Investigating officer' },
                ].map(k => (
                    <div key={k.l} className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
                        <p className={cn('text-sm font-black', k.color)}>{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Tabs ── */}
            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                <div className="flex flex-wrap gap-1 p-2 border-b border-slate-100 dark:border-neutral-800">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-3 py-2 rounded-xl text-xs font-semibold transition-all', tab === t
                                ? 'text-white shadow-sm' : 'text-slate-500 hover:text-violet-600 hover:bg-violet-50 dark:hover:bg-violet-900/10')}
                            style={tab === t ? { background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' } : {}}>
                            {t}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        transition={{ duration: 0.18 }} className="p-5">

                        {/* ══ OVERVIEW ══ */}
                        {tab === 'Overview' && (
                            <div className="grid sm:grid-cols-2 gap-6">
                                {/* Left — All Fields */}
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">SAR Details</p>
                                    {[
                                        ['SAR ID', s.id],
                                        ['Reference No.', s.ref],
                                        ['Category', s.category],
                                        ['Priority', s.priority],
                                        ['Status', currentStatus],
                                        ['Subject / Entity', s.subject],
                                        ['Account Number', s.accNo],
                                        ['Amount Involved', fmt(s.amount)],
                                        ['Geographic Location', s.location],
                                        ['Detected On', s.detectedAt],
                                        ['Filing Deadline', s.filingDeadline],
                                        ['Reported By', s.reportedBy],
                                        ['Assigned Analyst', s.assignedTo],
                                        ['FIU-IND Reference', s.fiuRef || '— Pending'],
                                        ['ML Risk Score', `${s.riskScore} / 100`],
                                    ].map(([l, v]) => (
                                        <div key={l} className="flex items-start justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0 gap-3">
                                            <span className="text-[11px] text-slate-400 flex-shrink-0 w-36">{l}</span>
                                            <span className={cn('text-[11px] font-semibold text-right break-all',
                                                l === 'Account Number' || l === 'FIU-IND Reference' ? 'font-mono' : '',
                                                l === 'Amount Involved' ? 'text-red-600 font-black text-xs' :
                                                    l === 'ML Risk Score' ? (s.riskScore >= 90 ? 'text-red-600 font-black' : s.riskScore >= 70 ? 'text-orange-500 font-black' : 'text-amber-500 font-black') :
                                                        'text-slate-700 dark:text-slate-300'
                                            )}>{v}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Right — Context + Score */}
                                <div className="space-y-4">
                                    {/* Remarks */}
                                    <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                                        <p className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase mb-1.5 tracking-wider">Analyst Remarks</p>
                                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{s.remarks}</p>
                                    </div>

                                    {/* Category Context */}
                                    <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                        <p className="text-[10px] font-bold text-violet-600 dark:text-violet-400 uppercase mb-1.5 tracking-wider">About — {s.category}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{ctx.desc}</p>
                                    </div>

                                    {/* Regulatory Reference */}
                                    <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/10 border border-indigo-100 dark:border-indigo-900/30">
                                        <p className="text-[10px] font-bold text-indigo-600 dark:text-indigo-400 uppercase mb-1 tracking-wider">Regulatory Reference</p>
                                        <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">{ctx.regulatoryRef}</p>
                                    </div>

                                    {/* Risk Score Gauge */}
                                    <div className="p-4 rounded-xl bg-white dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 flex items-center gap-4">
                                        <div className="relative w-20 h-20 flex-shrink-0">
                                            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                                                <circle cx="40" cy="40" r="32" stroke="rgba(0,0,0,0.06)" strokeWidth="7" fill="none" />
                                                <circle cx="40" cy="40" r="32" stroke={riskColor} strokeWidth="7" fill="none"
                                                    strokeDasharray={`${201 * s.riskScore / 100} 201`} strokeLinecap="round" />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <span className="text-lg font-black" style={{ color: riskColor }}>{s.riskScore}</span>
                                                <span className="text-[9px] text-slate-400">/ 100</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">ML Risk Score</p>
                                            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                                                {s.riskScore >= 90 ? '🔴 Extreme — immediate filing required'
                                                    : s.riskScore >= 70 ? '🟠 High — escalation recommended'
                                                        : s.riskScore >= 50 ? '🟡 Moderate — monitor closely'
                                                            : '🟢 Low — likely low-risk activity'}
                                            </p>
                                            <p className="text-[10px] text-slate-400 mt-1">AML model v3.1 · Confidence: {Math.min(99, s.riskScore + 2)}%</p>
                                        </div>
                                    </div>

                                    {/* Location */}
                                    <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 flex items-center gap-3">
                                        <MapPin size={14} className="text-violet-500 flex-shrink-0" />
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-500 uppercase">Geographic Location</p>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{s.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ══ TIMELINE & SLA ══ */}
                        {tab === 'Timeline & SLA' && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">SAR Lifecycle & Compliance Timeline</p>

                                {/* FIU Countdown */}
                                <div className="p-4 rounded-xl bg-gradient-to-r from-violet-50 to-indigo-50 dark:from-violet-900/10 dark:to-indigo-900/10 border border-violet-100 dark:border-violet-900/30 flex items-center gap-4">
                                    <div className="w-12 h-12 rounded-2xl bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center flex-shrink-0">
                                        <Clock size={20} className="text-violet-600 dark:text-violet-400" />
                                    </div>
                                    <div className="flex-1">
                                        <p className="text-xs font-bold text-violet-700 dark:text-violet-400">FIU-IND Filing Deadline</p>
                                        <p className="text-xl font-black text-slate-800 dark:text-white">{s.filingDeadline}</p>
                                        <p className="text-[10px] text-slate-500 mt-0.5">PMLA 2002 · Must be filed within 7 days of detection</p>
                                    </div>
                                    <span className={cn('text-xs font-bold px-3 py-1.5 rounded-xl flex-shrink-0',
                                        currentStatus === 'Filed' || currentStatus === 'Escalated' ? 'bg-emerald-100 text-emerald-700' : 'bg-orange-100 text-orange-700'
                                    )}>
                                        {currentStatus === 'Filed' || currentStatus === 'Escalated' ? '✓ Submitted' : '⏳ Pending'}
                                    </span>
                                </div>

                                {/* Lifecycle Steps */}
                                <div className="relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {SAR_LIFECYCLE.map((step, i) => {
                                        const done = i <= st.step;
                                        const current = i === st.step;
                                        const timeMap: Record<number, string> = {
                                            0: s.detectedAt, 1: '+1 day', 2: '+3 days', 3: s.filingDeadline, 4: 'TBD'
                                        };
                                        return (
                                            <div key={step.label} className="flex gap-4 pb-6 last:pb-0 relative">
                                                <div className={cn(
                                                    'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900 shadow-sm',
                                                    done ? 'bg-violet-500' : current ? 'bg-orange-500 animate-pulse' : 'bg-slate-200 dark:bg-neutral-700'
                                                )}>
                                                    {done ? <Check size={12} className="text-white" /> : <span className="text-[9px] font-bold text-slate-500">{i + 1}</span>}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <p className={cn('text-xs font-bold', done ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{step.label}</p>
                                                        <span className="text-[10px] font-mono text-slate-400">{timeMap[i]}</span>
                                                    </div>
                                                    <p className="text-[11px] text-slate-400 mt-0.5">{step.sub}</p>
                                                    {done && <p className="text-[10px] text-violet-600 font-semibold mt-0.5">✓ Completed</p>}
                                                    {!done && i === st.step + 1 && <p className="text-[10px] text-amber-500 font-semibold mt-0.5">⏳ Next step</p>}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* SLA Tracker */}
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Compliance SLA Tracker</p>
                                    {[
                                        { l: 'SAR Detection & Logging', target: 'T+0', met: true },
                                        { l: 'Analyst Assignment', target: 'T+2h', met: s.assignedTo !== 'Unassigned' },
                                        { l: 'Evidence Documentation', target: 'T+3 days', met: currentStatus !== 'Draft' },
                                        { l: 'FIU-IND Filing Submission', target: 'T+7 days', met: currentStatus === 'Filed' || currentStatus === 'Escalated' },
                                        { l: 'LEA / Regulator Notification', target: 'On Escalation', met: currentStatus === 'Escalated' },
                                    ].map(sl => (
                                        <div key={sl.l} className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-neutral-700 last:border-0">
                                            <span className="text-[11px] text-slate-500">{sl.l}</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-mono text-slate-400">{sl.target}</span>
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', sl.met ? 'bg-emerald-50 text-emerald-600' : 'bg-orange-50 text-orange-600')}>
                                                    {sl.met ? '✓ Met' : '⏳ Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ══ RISK ANALYSIS ══ */}
                        {tab === 'Risk Analysis' && (
                            <div className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    {/* Risk Score Trend */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Risk Score Escalation (7 days)</p>
                                        <div className="h-[160px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={RISK_HISTORY} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                                    <defs>
                                                        <linearGradient id="gSARRisk" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor={riskColor} stopOpacity={0.25} />
                                                            <stop offset="95%" stopColor={riskColor} stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                    <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                                                    <Tooltip content={<Tip />} />
                                                    <Area isAnimationActive={false} dataKey="score" name="Risk Score" stroke={riskColor} strokeWidth={2.5} fill="url(#gSARRisk)" dot={false} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Risk Dimensions */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">AML Risk Dimensions</p>
                                        <div className="space-y-2.5">
                                            {[
                                                { l: 'Behavioural Anomaly Score', v: Math.round(s.riskScore * 0.94) },
                                                { l: 'Transaction Network Risk', v: Math.round(s.riskScore * 0.88) },
                                                { l: 'Geographic Risk Factor', v: Math.round(s.riskScore * 0.75) },
                                                { l: 'Customer History Risk', v: Math.round(s.riskScore * 0.68) },
                                                { l: 'Regulatory Exposure', v: Math.round(s.riskScore * 0.82) },
                                            ].map(r => (
                                                <div key={r.l} className="space-y-0.5">
                                                    <div className="flex justify-between text-[11px]">
                                                        <span className="text-slate-500">{r.l}</span>
                                                        <span className="font-bold" style={{ color: r.v >= 80 ? '#ef4444' : r.v >= 60 ? '#f97316' : '#f59e0b' }}>{r.v}</span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full" style={{ width: `${r.v}%`, background: r.v >= 80 ? '#ef4444' : r.v >= 60 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Related Fraud Patterns */}
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Related Fraud Patterns / Typologies</p>
                                    <div className="flex flex-wrap gap-2">
                                        {ctx.relatedTypes.map(f => (
                                            <span key={f} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-violet-50 dark:bg-violet-900/20 text-violet-700 dark:text-violet-400 border border-violet-100 dark:border-violet-900/30">{f}</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Risk Metrics Grid */}
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Computed Risk Metrics</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { l: 'Expected Financial Loss', v: fmt(s.amount * s.riskScore / 100) },
                                            { l: 'Fraud Probability', v: `${s.riskScore}%` },
                                            { l: 'AML Pattern Match', v: `${Math.round(s.riskScore * 0.96)}%` },
                                            { l: 'Historical Similarity', v: s.riskScore >= 80 ? 'High (89%)' : 'Moderate (58%)' },
                                            { l: 'Customer Risk Tier', v: s.riskScore >= 90 ? 'Tier 1 — Extreme' : s.riskScore >= 70 ? 'Tier 2 — High' : 'Tier 3 — Medium' },
                                            { l: 'Auto-Block Eligible', v: s.riskScore >= 80 ? 'Yes ✓' : 'No' },
                                            { l: 'Cross-Border Exposure', v: s.location.toLowerCase().includes('international') ? 'Yes — FATF reporting required' : 'No' },
                                            { l: 'Sanction List Match', v: s.priority === 'Critical' ? 'Possible — verify manually' : 'No match found' },
                                        ].map(m => (
                                            <div key={m.l} className="flex justify-between p-3 rounded-xl bg-white dark:bg-neutral-900/50 border border-slate-100 dark:border-neutral-800">
                                                <span className="text-xs text-slate-500">{m.l}</span>
                                                <span className="text-xs font-bold text-slate-800 dark:text-white">{m.v}</span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ══ EVIDENCE ══ */}
                        {tab === 'Evidence' && (
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Attached Evidence & Supporting Documents</p>

                                <div className="space-y-3">
                                    {[
                                        { name: `AML_Alert_Report_${s.ref}.pdf`, type: 'Automated AML Report', size: '156 KB', time: s.detectedAt, icon: <FileText size={14} />, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400' },
                                        { name: `Transaction_Logs_${s.accNo}.xlsx`, type: 'Raw Transaction Data', size: '1.2 MB', time: s.detectedAt, icon: <BarChart3 size={14} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' },
                                        { name: `KYC_Documents_${s.subject.split(' ')[0]}.zip`, type: 'Customer KYC Records', size: '3.4 MB', time: '+1 day', icon: <User size={14} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' },
                                        { name: `STR_Draft_${s.ref}.pdf`, type: 'FIU-IND STR Draft', size: '89 KB', time: '+2 days', icon: <Send size={14} />, color: 'bg-amber-50 text-amber-600 dark:bg-amber-900/20 dark:text-amber-400' },
                                        { name: `Network_Graph_Analysis.json`, type: 'Transaction Graph', size: '240 KB', time: '+3 days', icon: <Activity size={14} />, color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' },
                                    ].map(ev => (
                                        <div key={ev.name} className="flex items-center gap-4 p-4 rounded-xl bg-white dark:bg-neutral-800/40 border border-slate-100 dark:border-neutral-700 hover:shadow-sm transition-all">
                                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center flex-shrink-0', ev.color)}>{ev.icon}</div>
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">{ev.name}</p>
                                                <div className="flex items-center gap-2 mt-0.5">
                                                    <span className="text-[10px] text-slate-400">{ev.type}</span>
                                                    <span className="text-[10px] text-slate-300 dark:text-neutral-600">·</span>
                                                    <span className="text-[10px] text-slate-400">{ev.size}</span>
                                                    <span className="text-[10px] text-slate-300 dark:text-neutral-600">·</span>
                                                    <span className="text-[10px] text-slate-400">{ev.time}</span>
                                                </div>
                                            </div>
                                            <button className="flex items-center gap-1.5 px-3 py-1.5 text-[10px] font-bold rounded-lg bg-slate-50 dark:bg-neutral-700 text-slate-600 dark:text-slate-300 hover:bg-slate-100 transition-all flex-shrink-0">
                                                <Download size={10} /> Download
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                                    <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1.5"><AlertCircle size={12} /> Chain of Custody Notice</p>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">All evidence is archived in tamper-proof, AES-256 encrypted storage with SHA-256 hash verification. Chain of custody is maintained per RBI Cybersecurity Framework and PMLA audit requirements. Do NOT share externally without Compliance Director sign-off.</p>
                                </div>
                            </div>
                        )}

                        {/* ══ ACTIONS ══ */}
                        {tab === 'Actions' && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Compliance & Investigation Actions</p>

                                {/* Recommended Mitigations */}
                                <div className="p-4 rounded-xl bg-violet-50 dark:bg-violet-900/10 border border-violet-100 dark:border-violet-900/30">
                                    <p className="text-[10px] font-bold text-violet-700 dark:text-violet-400 uppercase mb-2 tracking-wider">Recommended Actions — {s.category}</p>
                                    <ul className="space-y-1.5">
                                        {ctx.mitigations.map((m, i) => (
                                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                                                <span className="text-violet-500 font-bold flex-shrink-0">{i + 1}.</span>{m}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Action Buttons */}
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Submit STR to FIU-IND', icon: <Send size={13} />, c: 'text-white shadow-sm shadow-violet-200 dark:shadow-none', bg: 'linear-gradient(135deg,#7c3aed,#4f46e5)', d: currentStatus === 'Filed' || currentStatus === 'Escalated', status: 'Filed' as SARStatus },
                                        { l: 'Escalate to MLRO / LEA', icon: <Siren size={13} />, c: 'bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200 dark:shadow-none', d: currentStatus === 'Escalated', status: 'Escalated' as SARStatus },
                                        { l: 'Freeze Subject\'s Account', icon: <Lock size={13} />, c: 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm', d: false },
                                        { l: 'Alert Customer (if permitted)', icon: <MessageSquare size={13} />, c: 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm', d: s.category === 'Terrorist Financing' },
                                        { l: 'Contact Law Enforcement', icon: <PhoneCall size={13} />, c: 'bg-slate-700 hover:bg-slate-800 text-white shadow-sm', d: false },
                                        { l: 'Mark as Under Review', icon: <Eye size={13} />, c: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm', d: currentStatus === 'Under Review', status: 'Under Review' as SARStatus },
                                        { l: 'Cross-check Sanction Lists', icon: <BadgeAlert size={13} />, c: 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm', d: false },
                                        { l: 'Download Evidence Package', icon: <Download size={13} />, c: 'border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50', d: false },
                                        { l: 'Generate STR Report PDF', icon: <FileText size={13} />, c: 'border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50', d: false },
                                        { l: 'Reject / Close SAR', icon: <XCircle size={13} />, c: 'border border-red-200 dark:border-red-900/40 bg-red-50 dark:bg-red-900/10 text-red-600 hover:bg-red-100', d: currentStatus === 'Rejected', status: 'Rejected' as SARStatus },
                                    ].map(ac => (
                                        <motion.button key={ac.l} disabled={ac.d}
                                            whileHover={!ac.d ? { scale: 1.01 } : {}}
                                            whileTap={!ac.d ? { scale: 0.98 } : {}}
                                            onClick={() => { setActionDone(ac.l); if (ac.status) setStatusOverride(ac.status); }}
                                            className={cn('flex items-center gap-2.5 p-4 rounded-xl text-xs font-bold text-left transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.c)}
                                            style={ac.bg ? { background: ac.bg } : {}}>
                                            {ac.icon}{ac.l}
                                        </motion.button>
                                    ))}
                                </div>

                                {actionDone && (
                                    <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }}
                                        className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                                        <CheckCircle2 size={13} /> Action logged: <strong>{actionDone}</strong>
                                    </motion.div>
                                )}
                            </div>
                        )}

                        {/* ══ NOTES ══ */}
                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Investigation Notes & Audit Log</p>

                                <div className="space-y-3">
                                    {notes.map((n, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex items-center justify-between mb-1.5">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-5 h-5 rounded-full bg-violet-100 dark:bg-violet-900/30 flex items-center justify-center">
                                                        <User size={10} className="text-violet-500" />
                                                    </div>
                                                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{n.author}</span>
                                                </div>
                                                <span className="text-[10px] text-slate-400">{n.time}</span>
                                            </div>
                                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n.text}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={3}
                                        placeholder="Add investigation note or compliance comment..."
                                        className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-violet-400/40 resize-none" />
                                    <button disabled={!note.trim()}
                                        onClick={() => { setNotes(p => [...p, { time: '05 Mar Now', author: 'Analyst', text: note }]); setNote(''); }}
                                        className="px-4 rounded-xl text-white text-xs font-bold disabled:opacity-40 self-end transition-all shadow-sm"
                                        style={{ background: 'linear-gradient(135deg,#7c3aed,#4f46e5)' }}>
                                        Save
                                    </button>
                                </div>
                            </div>
                        )}

                    </motion.div>
                </AnimatePresence>
            </div>

            {/* ── Bottom Prev/Next ── */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => idx > 0 && onSelect(allSARs[idx - 1])} disabled={idx === 0}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    <ChevronLeft size={14} />{idx > 0 ? allSARs[idx - 1].ref : 'Previous'}
                </button>
                <span className="text-xs text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{idx + 1}</span> of {allSARs.length}</span>
                <button onClick={() => idx < allSARs.length - 1 && onSelect(allSARs[idx + 1])} disabled={idx === allSARs.length - 1}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    {idx < allSARs.length - 1 ? allSARs[idx + 1].ref : 'Next'}<ChevronRight size={14} />
                </button>
            </div>
        </div>
    );
}
