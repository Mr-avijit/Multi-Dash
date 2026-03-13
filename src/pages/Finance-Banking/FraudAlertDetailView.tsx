import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, ShieldAlert, XCircle, AlertTriangle,
    CheckCircle2, Clock, Shield, Activity, Fingerprint, MapPin,
    User, CreditCard, Globe, Smartphone, Zap, ArrowUpRight,
    PhoneCall, Download, FileText, RefreshCw, Lock, Bell,
    AlertCircle, Eye, Check, BadgeAlert, Building2, TrendingUp,
    TrendingDown, BarChart3, BadgeCheck, Siren, MessageSquare
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, RadialBarChart, RadialBar
} from 'recharts';

/* ──────────────────── Types (must match FraudAlerts.tsx) ──────────────────── */
type Severity = 'Critical' | 'High' | 'Medium' | 'Low';
type AlertStatus = 'Open' | 'Under Investigation' | 'Resolved' | 'False Positive';
type FraudType = 'Card Skimming' | 'Phishing' | 'Account Takeover' | 'Identity Theft' | 'Insider Fraud' | 'Synthetic ID' | 'UPI Fraud' | 'Wire Fraud';
type Channel = 'ATM' | 'Online Banking' | 'Mobile App' | 'Branch' | 'UPI' | 'SWIFT' | 'POS';

export interface FraudAlert {
    id: string; ref: string; type: FraudType; severity: Severity; status: AlertStatus;
    customer: string; accNo: string; channel: Channel; amount: number; location: string;
    detectedAt: string; assignedTo: string; riskScore: number; remarks: string;
}

/* ──────────────────── Config maps ──────────────────── */
const SEV_CFG: Record<Severity, { badge: string; dot: string; icon: React.ReactNode; gradient: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400 ring-1 ring-red-200', dot: 'bg-red-500', icon: <XCircle size={11} />, gradient: 'from-red-500 to-rose-600' },
    High: { badge: 'bg-orange-50 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400 ring-1 ring-orange-200', dot: 'bg-orange-500', icon: <AlertTriangle size={11} />, gradient: 'from-orange-400 to-red-500' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400 ring-1 ring-amber-200', dot: 'bg-amber-400', icon: <AlertCircle size={11} />, gradient: 'from-amber-400 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 ring-1 ring-sky-200', dot: 'bg-sky-400', icon: <Bell size={11} />, gradient: 'from-sky-400 to-blue-500' },
};

const STATUS_CFG: Record<AlertStatus, { badge: string; icon: React.ReactNode; step: number }> = {
    Open: { badge: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400', icon: <AlertTriangle size={11} />, step: 0 },
    'Under Investigation': { badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400', icon: <Clock size={11} />, step: 2 },
    Resolved: { badge: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400', icon: <CheckCircle2 size={11} />, step: 4 },
    'False Positive': { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-700 dark:text-slate-400', icon: <Shield size={11} />, step: 4 },
};

const TYPE_CONTEXT: Record<FraudType, { desc: string; mitigations: string[]; relatedFrauds: string[] }> = {
    'Card Skimming': {
        desc: 'Physical device attached to ATMs/POS terminals to capture card data. Cloned cards are then used for cash withdrawals or purchases at different locations.',
        mitigations: ['Block card immediately', 'Issue EMV chip-based replacement card', 'Enable geo-block', 'File police complaint', 'Notify affected ATM network'],
        relatedFrauds: ['Card Cloning', 'ATM PIN Capture', 'POS Tampering'],
    },
    Phishing: {
        desc: 'Fraudulent emails/SMS/sites that mimic legitimate banking to harvest credentials, OTPs, or personal details from unsuspecting customers.',
        mitigations: ['Reset customer credentials immediately', 'Block active sessions', 'Notify customer via registered mobile', 'Report phishing domain to CERT-In', 'Enable step-up auth'],
        relatedFrauds: ['Vishing (Voice Phishing)', 'Smishing (SMS Phishing)', 'Spear Phishing'],
    },
    'Account Takeover': {
        desc: 'Fraudster gains unauthorized access to an account by stealing credentials. Commonly followed by immediate fund transfers or change of registered contact.',
        mitigations: ['Force logout all sessions', 'Block all outgoing transactions', 'Re-verify customer identity via branch', 'Reset MPIN and net banking password', 'Enable MFA'],
        relatedFrauds: ['Credential Stuffing', 'SIM Swap', 'Social Engineering'],
    },
    'Identity Theft': {
        desc: 'Criminal uses stolen or fabricated PII/ID documents to open accounts, take loans, or perform high-value transactions in victim\'s name.',
        mitigations: ['Flag account — do not allow further transactions', 'Cross-verify KYC documents with UIDAI/DigiLocker', 'Escalate to Compliance', 'File SAR with FIU-IND', 'Notify credit bureaus'],
        relatedFrauds: ['Synthetic Identity Fraud', 'Document Forgery', 'Ghost Banking'],
    },
    'Insider Fraud': {
        desc: 'Bank employee deliberately misuses internal access to embezzle funds, manipulate records, or leak customer data for personal gain.',
        mitigations: ['Suspend employee access immediately', 'Launch internal audit', 'Preserve digital evidence', 'Notify HR & Legal', 'Report to Banking Ombudsman if required'],
        relatedFrauds: ['Data Theft', 'Unauthorized Cash Handling', 'Collusion Fraud'],
    },
    'Synthetic ID': {
        desc: 'Fraudster creates a new identity by combining real and fictitious personal data to bypass KYC checks and build a credit profile for eventual bust-out fraud.',
        mitigations: ['Freeze account pending full KYC re-verification', 'Check address + phone cross-match with bureaus', 'Report to CIBIL fraud cell', 'File SAR', 'Retain forensic evidence'],
        relatedFrauds: ['Identity Fabrication', 'First-Party Fraud', 'Credit Bust-Out'],
    },
    'UPI Fraud': {
        desc: 'Victim is tricked via vishing/smishing into sharing UPI PIN, accepting "collect requests", or scanning fraudulent QR codes resulting in unauthorized transfers.',
        mitigations: ['Contact NPCI fraud helpline 18001201740', 'Raise chargeback within T+1', 'Block UPI handle', 'Recover funds via NPCI dispute mechanism', 'Educate customer on UPI safety'],
        relatedFrauds: ['QR Code Scam', 'Screen Share Fraud', 'Fake Customer Care'],
    },
    'Wire Fraud': {
        desc: 'Business Email Compromise (BEC) or impersonation of senior executives to authorize large unauthorized SWIFT/RTGS wire transfers to fraudulent accounts.',
        mitigations: ['Immediately issue SWIFT recall (MT192)', 'Contact correspondent bank to freeze funds', 'File complaint with CID / Cybercrime cell', 'Notify RBI Forex department', 'Engage legal team'],
        relatedFrauds: ['BEC (Business Email Compromise)', 'CEO Impersonation', 'Invoice Fraud'],
    },
};

const CHANNEL_ICON: Record<Channel, React.ReactNode> = {
    ATM: <CreditCard size={13} />, 'Online Banking': <Globe size={13} />,
    'Mobile App': <Smartphone size={13} />, Branch: <MapPin size={13} />,
    UPI: <Zap size={13} />, SWIFT: <ArrowUpRight size={13} />, POS: <CreditCard size={13} />,
};

const INCIDENT_STEPS = [
    { label: 'Alert Triggered', sub: 'ML model detected anomaly' },
    { label: 'Auto-Block Initiated', sub: 'Transaction channel blocked' },
    { label: 'Analyst Assigned', sub: 'Case routed to investigator' },
    { label: 'Customer Contacted', sub: 'Verification & notification sent' },
    { label: 'Case Closed', sub: 'Resolution / false positive confirmed' },
];

const RISK_HISTORY = [
    { t: 'T-6h', score: 45 }, { t: 'T-5h', score: 52 }, { t: 'T-4h', score: 61 },
    { t: 'T-3h', score: 75 }, { t: 'T-2h', score: 83 }, { t: 'T-1h', score: 90 }, { t: 'Now', score: 96 },
];

const fmt = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(2)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(2)}L` : `₹${n.toLocaleString('en-IN')}`;
const TABS = ['Overview', 'Timeline', 'Risk Analysis', 'Evidence', 'Actions', 'Notes'] as const;

/* ──────────────────── Tooltip ──────────────────── */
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

/* ──────────────────── Props ──────────────────── */
interface Props {
    alert: FraudAlert;
    allAlerts: FraudAlert[];
    onBack: () => void;
    onSelect: (a: FraudAlert) => void;
}

/* ──────────────────── Component ──────────────────── */
export default function FraudAlertDetailView({ alert: a, allAlerts, onBack, onSelect }: Props) {
    const [tab, setTab] = useState<typeof TABS[number]>('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([{ time: '05 Mar 02:10', author: 'System', text: 'Alert auto-generated by ML fraud detection model v4.2.' }]);
    const [actionDone, setActionDone] = useState<string | null>(null);
    const [statusOverride, setStatusOverride] = useState<AlertStatus | null>(null);

    const sc = SEV_CFG[a.severity];
    const currentStatus = statusOverride ?? a.status;
    const st = STATUS_CFG[currentStatus];
    const ctx = TYPE_CONTEXT[a.type];
    const idx = allAlerts.findIndex(x => x.id === a.id);
    const riskColor = a.riskScore >= 90 ? '#ef4444' : a.riskScore >= 70 ? '#f97316' : a.riskScore >= 50 ? '#f59e0b' : '#10b981';

    return (
        <div className="space-y-5 pb-10">

            {/* ── Breadcrumb + Nav ── */}
            <div>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-2">
                    <button onClick={onBack} className="hover:text-red-600 transition-colors flex items-center gap-1 font-medium">
                        <ChevronLeft size={12} /> Fraud Alerts
                    </button>
                    <span>/</span>
                    <span className="font-mono text-slate-600 dark:text-slate-300">{a.ref}</span>
                </div>

                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2.5">
                            <div className={cn('w-9 h-9 rounded-xl flex items-center justify-center text-white shadow-lg bg-gradient-to-br', sc.gradient)}>
                                <ShieldAlert size={17} />
                            </div>
                            {a.type}
                            <span className="text-sm font-normal text-slate-400">— {a.ref}</span>
                        </h1>
                        <div className="flex flex-wrap items-center gap-2 mt-2">
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>{sc.icon} {a.severity}</span>
                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', st.badge)}>{st.icon} {currentStatus}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-400 font-mono">{a.channel}</span>
                            <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-400">{a.detectedAt}</span>
                        </div>
                    </div>

                    {/* Prev / Next */}
                    <div className="flex items-center gap-2 flex-shrink-0">
                        <button onClick={() => idx > 0 && onSelect(allAlerts[idx - 1])} disabled={idx === 0}
                            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-700 disabled:opacity-40 transition-all">
                            <ChevronLeft size={13} /> Prev
                        </button>
                        <span className="text-xs text-slate-400 min-w-[50px] text-center">{idx + 1}/{allAlerts.length}</span>
                        <button onClick={() => idx < allAlerts.length - 1 && onSelect(allAlerts[idx + 1])} disabled={idx === allAlerts.length - 1}
                            className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 dark:hover:bg-neutral-700 disabled:opacity-40 transition-all">
                            Next <ChevronRight size={13} />
                        </button>
                    </div>
                </div>
            </div>

            {/* ── KPI Strip ── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Amount at Risk', v: fmt(a.amount), color: 'text-red-600', sub: 'Exposed funds' },
                    { l: 'AI Risk Score', v: `${a.riskScore}/100`, color: a.riskScore >= 90 ? 'text-red-600' : a.riskScore >= 70 ? 'text-orange-500' : 'text-amber-500', sub: 'ML confidence' },
                    { l: 'Channel', v: a.channel, color: 'text-indigo-600', sub: 'Fraud vector' },
                    { l: 'Assigned To', v: a.assignedTo === 'Unassigned' ? 'Unassigned ⚠' : a.assignedTo, color: a.assignedTo === 'Unassigned' ? 'text-red-500' : 'text-emerald-600', sub: 'Investigating officer' },
                ].map((k, i) => (
                    <div key={k.l}
                        className="rounded-2xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 shadow-sm p-4">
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
                                ? 'bg-red-600 text-white shadow-sm' : 'text-slate-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-900/10')}>
                            {t}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    <div key={tab} className="p-5">

                        {/* ── OVERVIEW ── */}
                        {tab === 'Overview' && (
                            <div className="grid sm:grid-cols-2 gap-6">

                                {/* Left — Field Table */}
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3 uppercase tracking-wider">Alert Details</p>
                                    {[
                                        ['Alert ID', a.id],
                                        ['Reference', a.ref],
                                        ['Fraud Type', a.type],
                                        ['Severity Level', a.severity],
                                        ['Current Status', currentStatus],
                                        ['Customer Name', a.customer],
                                        ['Account Number', a.accNo],
                                        ['Detection Channel', a.channel],
                                        ['Amount at Risk', fmt(a.amount)],
                                        ['Location', a.location],
                                        ['Detected At', a.detectedAt],
                                        ['Assigned Analyst', a.assignedTo || 'Unassigned'],
                                        ['AI Risk Score', `${a.riskScore} / 100`],
                                    ].map(([l, v]) => (
                                        <div key={l} className="flex items-start justify-between py-2 border-b border-slate-50 dark:border-neutral-800/50 last:border-0 gap-3">
                                            <span className="text-[11px] text-slate-400 flex-shrink-0 w-36">{l}</span>
                                            <span className={cn('text-[11px] font-semibold text-right break-all',
                                                l === 'Account Number' ? 'font-mono' : '',
                                                l === 'Amount at Risk' ? 'text-red-600 font-black text-xs' : 'text-slate-700 dark:text-slate-300'
                                            )}>{v}</span>
                                        </div>
                                    ))}
                                </div>

                                {/* Right — Context + Score */}
                                <div className="space-y-4">
                                    {/* Analyst Remarks */}
                                    <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-900/10 border border-amber-100 dark:border-amber-900/30">
                                        <p className="text-[10px] font-bold text-amber-700 dark:text-amber-400 uppercase mb-1.5 tracking-wider">Analyst Remarks</p>
                                        <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">{a.remarks}</p>
                                    </div>

                                    {/* Fraud Type Context */}
                                    <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                                        <p className="text-[10px] font-bold text-red-600 dark:text-red-400 uppercase mb-1.5 tracking-wider">About {a.type}</p>
                                        <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{ctx.desc}</p>
                                    </div>

                                    {/* Risk Score Gauge */}
                                    <div className="p-4 rounded-xl bg-white dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700 flex items-center gap-4">
                                        <div className="relative w-20 h-20 flex-shrink-0">
                                            <svg viewBox="0 0 80 80" className="w-full h-full -rotate-90">
                                                <circle cx="40" cy="40" r="32" stroke="rgba(0,0,0,0.06)" strokeWidth="7" fill="none" />
                                                <circle cx="40" cy="40" r="32" stroke={riskColor} strokeWidth="7" fill="none"
                                                    strokeDasharray={`${201 * a.riskScore / 100} 201`} strokeLinecap="round" />
                                            </svg>
                                            <div className="absolute inset-0 flex flex-col items-center justify-center">
                                                <span className="text-lg font-black" style={{ color: riskColor }}>{a.riskScore}</span>
                                                <span className="text-[9px] text-slate-400">/ 100</span>
                                            </div>
                                        </div>
                                        <div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">AI Risk Score</p>
                                            <p className="text-[11px] text-slate-400 mt-0.5 leading-relaxed">
                                                {a.riskScore >= 90 ? '🔴 Extremely high — immediate action required'
                                                    : a.riskScore >= 70 ? '🟠 High — escalation recommended'
                                                        : a.riskScore >= 50 ? '🟡 Moderate — monitor closely'
                                                            : '🟢 Low — likely false positive'}
                                            </p>
                                            <p className="text-[10px] text-slate-400 mt-1">ML model v4.2 · Confidence: {Math.min(99, a.riskScore + 2)}%</p>
                                        </div>
                                    </div>

                                    {/* Channel + Location */}
                                    <div className="grid grid-cols-2 gap-3">
                                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex items-center gap-2 mb-1">{CHANNEL_ICON[a.channel]}<p className="text-[10px] font-bold text-slate-500 uppercase">Channel</p></div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{a.channel}</p>
                                        </div>
                                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex items-center gap-2 mb-1"><MapPin size={11} /><p className="text-[10px] font-bold text-slate-500 uppercase">Location</p></div>
                                            <p className="text-xs font-bold text-slate-700 dark:text-slate-300">{a.location}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* ── TIMELINE ── */}
                        {tab === 'Timeline' && (
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Incident Response Lifecycle</p>
                                <div className="relative">
                                    <div className="absolute left-[14px] top-0 bottom-0 w-0.5 bg-slate-100 dark:bg-neutral-800" />
                                    {INCIDENT_STEPS.map((step, i) => {
                                        const done = i <= st.step;
                                        const current = i === st.step;
                                        const timeMap: Record<number, string> = { 0: a.detectedAt, 1: '+2 min', 2: '+5 min', 3: '+15 min', 4: currentStatus === 'Resolved' ? '+45 min' : 'Pending' };
                                        return (
                                            <div key={step.label} className="flex gap-4 pb-6 last:pb-0 relative">
                                                <div className={cn(
                                                    'w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 z-10 border-2 border-white dark:border-neutral-900 shadow-sm',
                                                    done ? 'bg-emerald-500' : current ? 'bg-red-500 animate-pulse' : 'bg-slate-200 dark:bg-neutral-700'
                                                )}>
                                                    {done ? <Check size={12} className="text-white" /> : <span className="text-[9px] font-bold text-slate-500">{i + 1}</span>}
                                                </div>
                                                <div className="flex-1">
                                                    <div className="flex items-center justify-between">
                                                        <p className={cn('text-xs font-bold', done ? 'text-slate-800 dark:text-white' : 'text-slate-400')}>{step.label}</p>
                                                        <span className="text-[10px] font-mono text-slate-400">{timeMap[i]}</span>
                                                    </div>
                                                    <p className="text-[11px] text-slate-400 mt-0.5">{step.sub}</p>
                                                    {done && <p className="text-[10px] text-emerald-600 font-semibold mt-0.5">✓ Completed</p>}
                                                    {!done && i === st.step + 1 && <p className="text-[10px] text-amber-500 font-semibold mt-0.5">⏳ Next step</p>}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* SLA Tracker */}
                                <div className="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">SLA Commitment</p>
                                    {[
                                        { l: `Critical Alert Acknowledgement`, target: '15 min', met: true },
                                        { l: 'First Response', target: '30 min', met: a.status !== 'Open' || a.assignedTo !== 'Unassigned' },
                                        { l: 'Customer Notification', target: '1 hour', met: a.status === 'Under Investigation' || a.status === 'Resolved' },
                                        { l: 'Case Resolution', target: '24 hours', met: a.status === 'Resolved' || a.status === 'False Positive' },
                                    ].map(s => (
                                        <div key={s.l} className="flex items-center justify-between py-1.5 border-b border-slate-100 dark:border-neutral-700 last:border-0">
                                            <span className="text-[11px] text-slate-500">{s.l}</span>
                                            <div className="flex items-center gap-2">
                                                <span className="text-[10px] font-mono text-slate-400">{s.target}</span>
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', s.met ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                                    {s.met ? '✓ On Track' : '⚠ Pending'}
                                                </span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* ── RISK ANALYSIS ── */}
                        {tab === 'Risk Analysis' && (
                            <div className="space-y-5">
                                <div className="grid sm:grid-cols-2 gap-5">
                                    {/* Risk Score Trend */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Risk Score History (6h)</p>
                                        <div className="h-[160px]">
                                            <ResponsiveContainer width="100%" height="100%">
                                                <AreaChart data={RISK_HISTORY} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                                    <defs>
                                                        <linearGradient id="gRA" x1="0" y1="0" x2="0" y2="1">
                                                            <stop offset="5%" stopColor={riskColor} stopOpacity={0.25} />
                                                            <stop offset="95%" stopColor={riskColor} stopOpacity={0} />
                                                        </linearGradient>
                                                    </defs>
                                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                                    <XAxis dataKey="t" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 100]} />
                                                    <Tooltip content={<Tip />} />
                                                    <Area isAnimationActive={false} dataKey="score" name="Risk Score" stroke={riskColor} strokeWidth={2.5} fill="url(#gRA)" dot={false} />
                                                </AreaChart>
                                            </ResponsiveContainer>
                                        </div>
                                    </div>

                                    {/* Risk Dimensions */}
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Risk Dimensions</p>
                                        <div className="space-y-2.5">
                                            {[
                                                { l: 'Behavioural Anomaly', v: Math.round(a.riskScore * 0.92) },
                                                { l: 'Geo-Location Risk', v: Math.round(a.riskScore * 0.78) },
                                                { l: 'Device Reputation', v: Math.round(a.riskScore * 0.65) },
                                                { l: 'Transaction Velocity', v: Math.round(a.riskScore * 0.88) },
                                                { l: 'Channel Risk', v: Math.round(a.riskScore * 0.71) },
                                            ].map(r => (
                                                <div key={r.l} className="space-y-0.5">
                                                    <div className="flex justify-between text-[11px]">
                                                        <span className="text-slate-500">{r.l}</span>
                                                        <span className="font-bold" style={{ color: r.v >= 80 ? '#ef4444' : r.v >= 60 ? '#f97316' : '#f59e0b' }}>{r.v}</span>
                                                    </div>
                                                    <div className="w-full h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                                        <div className="h-full rounded-full"
                                                            style={{ background: r.v >= 80 ? '#ef4444' : r.v >= 60 ? '#f97316' : '#f59e0b' }} />
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>

                                {/* Related Fraud Types */}
                                <div className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-2">Related Fraud Patterns</p>
                                    <div className="flex flex-wrap gap-2">
                                        {ctx.relatedFrauds.map(f => (
                                            <span key={f} className="text-[10px] font-semibold px-2.5 py-1 rounded-full bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 border border-red-100 dark:border-red-900/30">{f}</span>
                                        ))}
                                    </div>
                                </div>

                                {/* Risk Metrics Table */}
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Computed Risk Metrics</p>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { l: 'Expected Loss', v: fmt(a.amount * a.riskScore / 100) },
                                            { l: 'Fraud Probability', v: `${a.riskScore}%` },
                                            { l: 'Pattern Match Score', v: `${Math.round(a.riskScore * 0.95)}%` },
                                            { l: 'Historical Similarity', v: a.riskScore >= 80 ? 'High (87%)' : 'Moderate (54%)' },
                                            { l: 'Customer Risk Tier', v: a.riskScore >= 90 ? 'Tier 1 — Extreme' : a.riskScore >= 70 ? 'Tier 2 — High' : 'Tier 3 — Medium' },
                                            { l: 'Auto-Block Eligible', v: a.riskScore >= 80 ? 'Yes ✓' : 'No' },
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

                        {/* ── EVIDENCE ── */}
                        {tab === 'Evidence' && (
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Attached Evidence & Documents</p>

                                <div className="space-y-3">
                                    {[
                                        { name: 'ML_Alert_Report.pdf', type: 'Automated Report', size: '143 KB', time: a.detectedAt, icon: <FileText size={14} />, color: 'bg-red-50 text-red-600 dark:bg-red-900/20 dark:text-red-400' },
                                        { name: 'Transaction_Log_Export.xlsx', type: 'Raw Logs', size: '892 KB', time: a.detectedAt, icon: <BarChart3 size={14} />, color: 'bg-indigo-50 text-indigo-600 dark:bg-indigo-900/20 dark:text-indigo-400' },
                                        { name: 'IP_Geolocation_Trace.json', type: 'Technical Evidence', size: '38 KB', time: '+3 min', icon: <Globe size={14} />, color: 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' },
                                        { name: 'Customer_Auth_Tokens.log', type: 'Session Dump', size: '219 KB', time: '+5 min', icon: <Lock size={14} />, color: 'bg-violet-50 text-violet-600 dark:bg-violet-900/20 dark:text-violet-400' },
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
                                    <p className="text-xs font-bold text-amber-700 dark:text-amber-400 mb-1 flex items-center gap-1.5"><AlertCircle size={12} /> Evidence Handling Notice</p>
                                    <p className="text-[11px] text-slate-600 dark:text-slate-400 leading-relaxed">All evidence is archived in tamper-proof storage. Chain of custody is maintained per RBI Cybersecurity Framework guidelines. Do not share externally without Compliance sign-off.</p>
                                </div>
                            </div>
                        )}

                        {/* ── ACTIONS ── */}
                        {tab === 'Actions' && (
                            <div className="space-y-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Available Fraud Management Actions</p>

                                {/* Recommended Mitigations */}
                                <div className="p-4 rounded-xl bg-red-50 dark:bg-red-900/10 border border-red-100 dark:border-red-900/30">
                                    <p className="text-[10px] font-bold text-red-700 dark:text-red-400 uppercase mb-2 tracking-wider">Recommended Mitigations — {a.type}</p>
                                    <ul className="space-y-1.5">
                                        {ctx.mitigations.map((m, i) => (
                                            <li key={i} className="flex items-start gap-2 text-xs text-slate-600 dark:text-slate-400">
                                                <span className="text-red-500 font-bold flex-shrink-0">{i + 1}.</span>{m}
                                            </li>
                                        ))}
                                    </ul>
                                </div>

                                {/* Action Buttons */}
                                <div className="grid sm:grid-cols-2 gap-3">
                                    {[
                                        { l: 'Block Account Immediately', icon: <Lock size={13} />, c: 'bg-red-600 hover:bg-red-700 text-white shadow-sm shadow-red-200 dark:shadow-none', d: currentStatus === 'Resolved' || currentStatus === 'False Positive' },
                                        { l: 'Escalate to Senior Analyst', icon: <Siren size={13} />, c: 'bg-orange-500 hover:bg-orange-600 text-white shadow-sm', d: false },
                                        { l: 'Send Alert SMS to Customer', icon: <MessageSquare size={13} />, c: 'bg-amber-500 hover:bg-amber-600 text-white shadow-sm', d: false },
                                        { l: 'File SAR with FIU-IND', icon: <BadgeAlert size={13} />, c: 'bg-violet-600 hover:bg-violet-700 text-white shadow-sm', d: false },
                                        { l: 'Assign to Analyst', icon: <User size={13} />, c: 'bg-indigo-600 hover:bg-indigo-700 text-white shadow-sm', d: a.assignedTo !== 'Unassigned' },
                                        { l: 'Contact Customer (Call)', icon: <PhoneCall size={13} />, c: 'bg-teal-600 hover:bg-teal-700 text-white shadow-sm', d: false },
                                        { l: 'Mark as Under Investigation', icon: <Eye size={13} />, c: 'bg-slate-700 hover:bg-slate-800 dark:bg-neutral-700 dark:hover:bg-neutral-600 text-white shadow-sm', d: currentStatus === 'Under Investigation', status: 'Under Investigation' as AlertStatus },
                                        { l: 'Mark as Resolved', icon: <CheckCircle2 size={13} />, c: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-200 dark:shadow-none', d: currentStatus === 'Resolved', status: 'Resolved' as AlertStatus },
                                        { l: 'Mark as False Positive', icon: <Shield size={13} />, c: 'border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50', d: currentStatus === 'False Positive', status: 'False Positive' as AlertStatus },
                                        { l: 'Download Evidence Package', icon: <Download size={13} />, c: 'border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50', d: false },
                                    ].map(ac => (
                                        <motion.button key={ac.l} disabled={ac.d}
                                            onClick={() => { setActionDone(ac.l); if (ac.status) setStatusOverride(ac.status); }}
                                            className={cn('flex items-center gap-2.5 p-4 rounded-xl text-xs font-bold text-left transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.c)}>
                                            {ac.icon}{ac.l}
                                        </motion.button>
                                    ))}
                                </div>

                                {actionDone && (
                                    <div
                                        className="p-3 rounded-xl bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-900/30 text-xs text-emerald-700 dark:text-emerald-400 flex items-center gap-2">
                                        <CheckCircle2 size={13} /> Action logged: <strong>{actionDone}</strong>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* ── NOTES ── */}
                        {tab === 'Notes' && (
                            <div className="space-y-4">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Investigation Notes</p>

                                <div className="space-y-3">
                                    {notes.map((n, i) => (
                                        <div key={i} className="p-4 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-700">
                                            <div className="flex items-center justify-between mb-1.5">
                                                <div className="flex items-center gap-2">
                                                    <div className="w-5 h-5 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center"><User size={10} className="text-red-500" /></div>
                                                    <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300">{n.author}</span>
                                                </div>
                                                <span className="text-[10px] text-slate-400">{n.time}</span>
                                            </div>
                                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n.text}</p>
                                        </div>
                                    ))}
                                </div>

                                <div className="flex gap-3">
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={3} placeholder="Add investigation note..."
                                        className="flex-1 text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-red-400/40 resize-none" />
                                    <button disabled={!note.trim()}
                                        onClick={() => { setNotes(p => [...p, { time: '05 Mar Now', author: 'Analyst', text: note }]); setNote(''); }}
                                        className="px-4 rounded-xl bg-red-600 hover:bg-red-700 text-white text-xs font-bold disabled:opacity-40 self-end transition-all shadow-sm">
                                        Save
                                    </button>
                                </div>
                            </div>
                        )}

                    </div>
                </AnimatePresence>
            </div>

            {/* ── Bottom Prev/Next ── */}
            <div className="flex items-center justify-between p-4 rounded-2xl bg-white dark:bg-neutral-900/80 border border-slate-100 dark:border-neutral-800 shadow-sm">
                <button onClick={() => idx > 0 && onSelect(allAlerts[idx - 1])} disabled={idx === 0}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    <ChevronLeft size={14} />{idx > 0 ? allAlerts[idx - 1].ref : 'Previous'}
                </button>
                <span className="text-xs text-slate-400"><span className="font-bold text-slate-600 dark:text-slate-300">{idx + 1}</span> of {allAlerts.length}</span>
                <button onClick={() => idx < allAlerts.length - 1 && onSelect(allAlerts[idx + 1])} disabled={idx === allAlerts.length - 1}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-400 text-xs font-semibold hover:bg-slate-50 dark:hover:bg-neutral-800 disabled:opacity-40 transition-all">
                    {idx < allAlerts.length - 1 ? allAlerts[idx + 1].ref : 'Next'}<ChevronRight size={14} />
                </button>
            </div>
        </div>
    );
}
