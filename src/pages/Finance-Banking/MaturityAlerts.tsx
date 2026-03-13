import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Bell, Download, ChevronRight, CheckCircle2, Clock, AlertCircle,
    RefreshCw, Zap, Search, Filter, TrendingUp, CalendarCheck,
    PhoneCall, Send, MessageSquare, X, BellRing, User, Banknote,
    ArrowUpRight, Eye, ChevronDown, ChevronUp, Flame, ChevronLeft
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, PieChart, Pie, Cell, AreaChart, Area, Legend
} from 'recharts';
import AlertDetailView from './AlertDetailView';

type AlertType = 'FD Maturity' | 'RD Maturity' | 'SIP Due' | 'Bond Maturity' | 'NAV Drop' | 'Top-up Required';
type AlertSeverity = 'High' | 'Medium' | 'Low';

interface MaturityAlert {
    id: string; customer: string; customerId: string; type: AlertType;
    product: string; amount: number; dueDate: string; daysLeft: number;
    severity: AlertSeverity; branch: string; action: string; contacted: boolean;
    interest?: number; renewalRate?: number;
}

const ALERTS: MaturityAlert[] = [
    { id: 'AL001', customer: 'Rajan Mehta', customerId: 'CUS-10018', type: 'FD Maturity', product: 'FD-2023-ANE-0011', amount: 582000, dueDate: '05 Mar 2025', daysLeft: 1, severity: 'High', branch: 'Andheri East', action: 'Renewal / Credit to SB', contacted: true, interest: 42000, renewalRate: 7.25 },
    { id: 'AL002', customer: 'Lakshmi Iyer', customerId: 'CUS-10256', type: 'SIP Due', product: 'HDFC Mid-Cap SIP', amount: 5000, dueDate: '07 Mar 2025', daysLeft: 3, severity: 'Medium', branch: 'Thane', action: 'Verify NACH debit', contacted: false },
    { id: 'AL003', customer: 'Anjali Das', customerId: 'CUS-30077', type: 'FD Maturity', product: 'FD-2024-POW-0088', amount: 804375, dueDate: '15 Mar 2025', daysLeft: 11, severity: 'Medium', branch: 'Powai', action: 'Renewal offering required', contacted: false, interest: 64375, renewalRate: 7.5 },
    { id: 'AL004', customer: 'Bhavna Reddy', customerId: 'CUS-10181', type: 'FD Maturity', product: 'FD-2022-BWS-0155', amount: 347000, dueDate: '28 Mar 2025', daysLeft: 24, severity: 'Low', branch: 'Bandra West', action: 'Send renewal notice', contacted: false, interest: 27000, renewalRate: 6.9 },
    { id: 'AL005', customer: 'Suresh Tiwari', customerId: 'CUS-10126', type: 'Bond Maturity', product: 'RIL NCD Series 8', amount: 1082000, dueDate: '15 Apr 2026', daysLeft: 406, severity: 'Low', branch: 'Kurla', action: 'Reinvestment planning', contacted: false },
    { id: 'AL006', customer: 'Rahul Mishra', customerId: 'CUS-10411', type: 'SIP Due', product: 'Nippon India SIP', amount: 3000, dueDate: '10 Mar 2025', daysLeft: 6, severity: 'High', branch: 'Andheri East', action: 'NACH mandate failure — collect cheque', contacted: true },
    { id: 'AL007', customer: 'Rohit Gupta', customerId: 'CUS-20033', type: 'RD Maturity', product: 'RD-2023-NRP-0188', amount: 125800, dueDate: '20 Mar 2025', daysLeft: 16, severity: 'Low', branch: 'Nariman Point', action: 'Credit proceeds / renewal option', contacted: false },
    { id: 'AL008', customer: 'Priya Shah', customerId: 'CUS-10137', type: 'NAV Drop', product: 'Axis Bluechip Fund', amount: 224800, dueDate: '04 Mar 2025', daysLeft: 0, severity: 'High', branch: 'Dadar', action: 'Review portfolio allocation with RM', contacted: false },
];

const UPCOMING_BAR = [
    { day: 'Today', count: ALERTS.filter(a => a.daysLeft === 0).length, amt: ALERTS.filter(a => a.daysLeft === 0).reduce((s, a) => s + a.amount, 0) },
    { day: '1-3D', count: ALERTS.filter(a => a.daysLeft >= 1 && a.daysLeft <= 3).length, amt: ALERTS.filter(a => a.daysLeft >= 1 && a.daysLeft <= 3).reduce((s, a) => s + a.amount, 0) },
    { day: '4-7D', count: ALERTS.filter(a => a.daysLeft >= 4 && a.daysLeft <= 7).length, amt: ALERTS.filter(a => a.daysLeft >= 4 && a.daysLeft <= 7).reduce((s, a) => s + a.amount, 0) },
    { day: '8-15D', count: ALERTS.filter(a => a.daysLeft >= 8 && a.daysLeft <= 15).length, amt: ALERTS.filter(a => a.daysLeft >= 8 && a.daysLeft <= 15).reduce((s, a) => s + a.amount, 0) },
    { day: '16-30D', count: ALERTS.filter(a => a.daysLeft >= 16 && a.daysLeft <= 30).length, amt: ALERTS.filter(a => a.daysLeft >= 16 && a.daysLeft <= 30).reduce((s, a) => s + a.amount, 0) },
    { day: '>30D', count: ALERTS.filter(a => a.daysLeft > 30).length, amt: ALERTS.filter(a => a.daysLeft > 30).reduce((s, a) => s + a.amount, 0) },
];
const TYPE_PIE = [
    { name: 'FD', value: ALERTS.filter(a => a.type === 'FD Maturity').length, color: '#0ea5e9' },
    { name: 'SIP', value: ALERTS.filter(a => a.type === 'SIP Due').length, color: '#8b5cf6' },
    { name: 'Bond', value: ALERTS.filter(a => a.type === 'Bond Maturity').length, color: '#10b981' },
    { name: 'RD', value: ALERTS.filter(a => a.type === 'RD Maturity').length, color: '#6366f1' },
    { name: 'NAV Drop', value: ALERTS.filter(a => a.type === 'NAV Drop').length, color: '#ef4444' },
];
const TREND_7D = [
    { d: 'Mon', handled: 3, pending: 2 }, { d: 'Tue', handled: 5, pending: 1 }, { d: 'Wed', handled: 2, pending: 4 },
    { d: 'Thu', handled: 6, pending: 2 }, { d: 'Fri', handled: 4, pending: 3 }, { d: 'Sat', handled: 1, pending: 1 }, { d: 'Sun', handled: 0, pending: 2 },
];

const SEV_CFG: Record<AlertSeverity, { badge: string; glow: string; ring: string; bar: string; dot: string; label: string }> = {
    High: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', glow: 'shadow-red-100 dark:shadow-none', ring: 'ring-red-200 dark:ring-red-900/40', bar: 'bg-gradient-to-r from-red-50 to-rose-50 dark:from-red-900/10 dark:to-rose-900/10', dot: 'bg-red-500', label: '🔴 High' },
    Medium: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', glow: 'shadow-amber-100 dark:shadow-none', ring: 'ring-amber-200 dark:ring-amber-900/40', bar: 'bg-gradient-to-r from-amber-50 to-orange-50 dark:from-amber-900/10 dark:to-orange-900/10', dot: 'bg-amber-500', label: '🟡 Medium' },
    Low: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', glow: '', ring: 'ring-slate-200 dark:ring-neutral-700', bar: 'bg-slate-50 dark:bg-neutral-900/60', dot: 'bg-slate-400', label: '🟢 Low' },
};
const TYPE_CFG: Record<AlertType, { color: string; bg: string; emoji: string }> = {
    'FD Maturity': { color: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', emoji: '🏦' },
    'RD Maturity': { color: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', emoji: '📅' },
    'SIP Due': { color: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', emoji: '♻️' },
    'Bond Maturity': { color: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', emoji: '📜' },
    'NAV Drop': { color: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/20', emoji: '📉' },
    'Top-up Required': { color: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', emoji: '⬆️' },
};
const fmtL = (n: number) => n >= 10000000 ? `₹${(n / 10000000).toFixed(1)}Cr` : n >= 100000 ? `₹${(n / 100000).toFixed(1)}L` : `₹${n.toLocaleString('en-IN')}`;
const fd = (d = 0) => ({ initial: { opacity: 0, y: 18 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const CustomTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2.5 text-xs min-w-[120px]">
            <p className="font-bold text-slate-700 dark:text-slate-300 mb-1.5">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex items-center gap-1.5 mt-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ background: p.fill ?? p.color ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{typeof p.value === 'number' && p.value > 1000 ? fmtL(p.value) : p.value}</span>
                </div>
            ))}
        </div>
    );
};

// ── Countdown ring component ──
const DaysRing = ({ days }: { days: number }) => {
    const max = 30; const pct = Math.max(0, Math.min(1, 1 - days / max));
    const color = days === 0 ? '#ef4444' : days <= 3 ? '#f97316' : days <= 7 ? '#f59e0b' : '#10b981';
    const r = 18; const circ = 2 * Math.PI * r;
    return (
        <div className="relative w-12 h-12 flex-shrink-0">
            <svg width="48" height="48" className="-rotate-90">
                <circle cx="24" cy="24" r={r} fill="none" stroke="rgba(0,0,0,0.06)" strokeWidth="3" />
                <circle cx="24" cy="24" r={r} fill="none" stroke={color} strokeWidth="3"
                    strokeLinecap="round" strokeDasharray={circ} />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[9px] font-black leading-none" style={{ color }}>{days === 0 ? '!' : days}</span>
                {days > 0 && <span className="text-[7px] text-slate-400 leading-none">days</span>}
            </div>
        </div>
    );
};

// ── Alert Card ──
function AlertCard({ a, idx, contacted, onToggleContact, onDismiss, onClick }: {
    a: MaturityAlert; idx: number;
    contacted: Record<string, boolean>;
    onToggleContact: (id: string) => void;
    onDismiss: (id: string) => void;
    onClick: () => void;
}) {
    const [expanded, setExpanded] = useState(false);
    const [showNotify, setShowNotify] = useState(false);
    const [notifyMsg, setNotifyMsg] = useState('');
    const [notifySent, setNotifySent] = useState(false);
    const sc = SEV_CFG[a.severity];
    const tc = TYPE_CFG[a.type];
    const isContacted = contacted[a.id];

    return (
        <div
            className={cn('rounded-2xl border overflow-hidden shadow-sm transition-all cursor-pointer', sc.bar,
                a.severity === 'High' ? 'border-red-100 dark:border-red-900/30' : a.severity === 'Medium' ? 'border-amber-100 dark:border-amber-900/30' : 'border-slate-100 dark:border-neutral-800',
                a.severity === 'High' && !isContacted && 'ring-1 ring-red-200 dark:ring-red-900/30')}
            onClick={onClick}>
            {/* Urgency flash for High + today */}
            {a.severity === 'High' && a.daysLeft <= 1 && (
                <div className="h-0.5 bg-gradient-to-r from-red-400 to-rose-500" />
            )}

            <div className="px-4 py-4">
                <div className="flex items-start gap-3">
                    {/* Countdown Ring */}
                    <DaysRing days={a.daysLeft} />

                    {/* Main Info */}
                    <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                            <div>
                                <div className="flex items-center gap-2 flex-wrap">
                                    <p className="text-xs font-bold text-slate-800 dark:text-white">{a.customer}</p>
                                    <span className="text-[9px] font-mono text-slate-400 bg-slate-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded-md">{a.customerId}</span>
                                    <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', sc.badge)}>{a.severity}</span>
                                </div>
                                <div className="flex items-center gap-1.5 mt-1">
                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', tc.bg, tc.color)}>
                                        {tc.emoji} {a.type}
                                    </span>
                                    <span className="text-[10px] text-slate-400">·</span>
                                    <span className="text-[10px] font-mono text-slate-400">{a.product}</span>
                                </div>
                            </div>
                            <div className="text-right flex-shrink-0">
                                <p className="text-sm font-black text-slate-800 dark:text-white">{fmtL(a.amount)}</p>
                                <p className={cn('text-[10px] font-bold', a.daysLeft === 0 ? 'text-red-600 animate-pulse' : a.daysLeft <= 3 ? 'text-red-500' : a.daysLeft <= 7 ? 'text-amber-600' : 'text-slate-500')}>
                                    {a.daysLeft === 0 ? '⚡ Due TODAY' : `Due in ${a.daysLeft}d`}
                                </p>
                                <p className="text-[9px] text-slate-400">{a.dueDate}</p>
                            </div>
                        </div>

                        {/* Action + branch */}
                        <div className="mt-2 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                <Zap size={10} className="text-orange-500" />
                                <p className="text-[11px] text-slate-600 dark:text-slate-400"><span className="font-semibold">{a.action}</span></p>
                            </div>
                            <span className="text-[9px] text-slate-400 bg-slate-100 dark:bg-neutral-800 px-1.5 py-0.5 rounded-md">{a.branch}</span>
                        </div>
                    </div>
                </div>

                {/* Action Bar */}
                <div className="flex items-center justify-between mt-3 pt-2.5 border-t border-black/5 dark:border-white/5">
                    <div className="flex gap-1.5">
                        <motion.button
                            onClick={() => onToggleContact(a.id)}
                            className={cn('flex items-center gap-1 text-[10px] font-bold px-2.5 py-1.5 rounded-xl transition-all',
                                isContacted ? 'bg-emerald-500 text-white shadow-sm shadow-emerald-200 dark:shadow-none' : 'bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-emerald-400 hover:text-emerald-600')}>
                            <CheckCircle2 size={10} />{isContacted ? 'Contacted ✓' : 'Mark Contacted'}
                        </motion.button>
                        <motion.button
                            onClick={() => { setShowNotify(n => !n); setExpanded(false); }}
                            className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-sky-400 hover:text-sky-600 transition-all">
                            <Send size={10} /> Notify
                        </motion.button>
                        <motion.button
                            onClick={() => { setExpanded(e => !e); setShowNotify(false); }}
                            className="flex items-center gap-1 text-[10px] font-bold px-2.5 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 hover:border-violet-400 hover:text-violet-600 transition-all">
                            <Eye size={10} /> {expanded ? 'Less' : 'Details'}
                        </motion.button>
                    </div>
                    <motion.button
                        onClick={() => onDismiss(a.id)}
                        className="flex items-center gap-1 text-[10px] text-slate-400 hover:text-red-500 transition-colors px-2 py-1.5">
                        <X size={10} /> Dismiss
                    </motion.button>
                </div>
            </div>

            {/* Notify Panel */}
            <AnimatePresence>
                {showNotify && (
                    <div
                        className="overflow-hidden border-t border-black/5 dark:border-white/5 bg-white/50 dark:bg-neutral-800/30 px-4 pb-4 pt-3">
                        <p className="text-[10px] font-bold text-slate-600 dark:text-slate-400 mb-2 flex items-center gap-1.5"><Send size={10} /> Send Notification to {a.customer}</p>
                        <div className="flex gap-2 mb-2">
                            {['SMS', 'Email', 'WhatsApp'].map(t => (
                                <button key={t} className="px-2.5 py-1 rounded-xl text-[10px] font-semibold border border-sky-200 bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400 dark:border-sky-900/30 hover:bg-sky-100 transition-all">{t}</button>
                            ))}
                        </div>
                        <select className="w-full text-xs px-3 py-2 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none focus:ring-2 focus:ring-sky-400/50 mb-2">
                            <option>Maturity reminder — {a.daysLeft === 0 ? 'due today' : `${a.daysLeft} days remaining`}</option>
                            <option>Renewal offer — new rate available</option>
                            <option>Document collection required</option>
                            <option>Custom message...</option>
                        </select>
                        {!notifySent
                            ? <button onClick={() => setNotifySent(true)} className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 text-white text-[10px] font-bold hover:bg-sky-700 transition-all"><Send size={10} /> Send Now</button>
                            : <div className="flex items-center gap-1.5 text-[10px] text-emerald-600 bg-emerald-50 dark:bg-emerald-900/10 px-3 py-1.5 rounded-xl border border-emerald-100 dark:border-emerald-900/30"><CheckCircle2 size={12} /> Notification sent!</div>}
                    </div>
                )}
            </AnimatePresence>

            {/* Expand Detail */}
            <AnimatePresence>
                {expanded && (
                    <div
                        className="overflow-hidden border-t border-black/5 dark:border-white/5 bg-white/50 dark:bg-neutral-800/20 px-4 pb-4 pt-3">
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {[
                                ['Customer ID', a.customerId],
                                ['Branch', a.branch],
                                ['Due Date', a.dueDate],
                                ['Severity', a.severity],
                                ...(a.interest ? [['Interest Earned', `₹${a.interest.toLocaleString('en-IN')}`]] : []),
                                ...(a.renewalRate ? [['Renewal Rate', `${a.renewalRate}% p.a.`]] : []),
                                ['Maturity Amount', fmtL(a.amount)],
                                ['Contacted', isContacted ? 'Yes ✓' : 'Not yet'],
                            ].map(([l, v]) => (
                                <div key={l} className="p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                    <p className="text-[9px] text-slate-400">{l}</p>
                                    <p className="text-[11px] font-bold text-slate-700 dark:text-slate-200 mt-0.5">{v}</p>
                                </div>
                            ))}
                        </div>
                        <div className="mt-3 flex gap-2">
                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-violet-600 text-white text-[10px] font-bold hover:bg-violet-700 transition-all"><RefreshCw size={10} /> Renew Now</button>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 text-[10px] font-bold hover:bg-slate-50 transition-all"><PhoneCall size={10} /> Log Call</button>
                            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-600 text-[10px] font-bold hover:bg-slate-50 transition-all"><MessageSquare size={10} /> Add Note</button>
                        </div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
}

export default function MaturityAlerts({ onNavigate }: { onNavigate?: (v: string) => void }) {
    const [sevFilter, setSevFilter] = useState<AlertSeverity | 'All'>('All');
    const [typeFilter, setTypeFilter] = useState<AlertType | 'All'>('All');
    const [search, setSearch] = useState('');
    const [contacted, setContacted] = useState<Record<string, boolean>>(Object.fromEntries(ALERTS.map(a => [a.id, a.contacted])));
    const [dismissed, setDismissed] = useState<string[]>([]);
    const [showBulkSend, setShowBulkSend] = useState(false);
    const [selectedAlert, setSelectedAlert] = useState<MaturityAlert | null>(null);
    const [page, setPage] = useState(1);
    const PAGE_SIZE = 3;

    const filtered = useMemo(() => ALERTS
        .filter(a => !dismissed.includes(a.id))
        .filter(a => sevFilter === 'All' || a.severity === sevFilter)
        .filter(a => typeFilter === 'All' || a.type === typeFilter)
        .filter(a => !search || a.customer.toLowerCase().includes(search.toLowerCase()) || a.product.toLowerCase().includes(search.toLowerCase()))
        .sort((a, b) => a.daysLeft - b.daysLeft),
        [sevFilter, typeFilter, search, dismissed]);

    const high = ALERTS.filter(a => a.severity === 'High' && !dismissed.includes(a.id)).length;
    const med = ALERTS.filter(a => a.severity === 'Medium' && !dismissed.includes(a.id)).length;
    const low = ALERTS.filter(a => a.severity === 'Low' && !dismissed.includes(a.id)).length;
    const notContacted = ALERTS.filter(a => !contacted[a.id] && !dismissed.includes(a.id)).length;
    const totalAmt = ALERTS.filter(a => !dismissed.includes(a.id)).reduce((s, a) => s + a.amount, 0);
    const dueToday = ALERTS.filter(a => a.daysLeft === 0 && !dismissed.includes(a.id)).length;

    // Detail view routing
    if (selectedAlert) {
        return (
            <AlertDetailView
                alert={selectedAlert}
                allAlerts={filtered}
                onBack={() => setSelectedAlert(null)}
                onSelectAlert={(a) => setSelectedAlert(a)}
            />
        );
    }

    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

    return (
        <div className="space-y-6 pb-10">
            {/* Header */}
            <div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1">
                        <button onClick={() => onNavigate?.('All Investment Products')} className="hover:text-orange-600 transition-colors">Investments</button>
                        <ChevronRight size={12} />
                        <span className="text-slate-700 dark:text-slate-300 font-medium">Maturity Alerts</span>
                    </div>
                    <h1 className="text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
                        <div
                            className="w-8 h-8 rounded-xl bg-gradient-to-br from-orange-400 to-red-600 flex items-center justify-center shadow-lg shadow-orange-200 dark:shadow-none">
                            <Bell size={16} className="text-white" />
                        </div>
                        Maturity Alerts
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {ALERTS.length - dismissed.length} active · {dueToday > 0 && <span className="text-red-600 font-bold animate-pulse">{dueToday} due today · </span>}
                        {notContacted} not contacted · {fmtL(totalAmt)} at stake
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <motion.button
                        onClick={() => setShowBulkSend(s => !s)}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl bg-gradient-to-r from-orange-500 to-red-600 text-white shadow-md shadow-orange-200 dark:shadow-none hover:shadow-lg hover:shadow-orange-300 transition-all">
                        <BellRing size={13} /> Bulk Notify
                    </motion.button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <Download size={13} /> Export
                    </button>
                </div>
            </div>

            {/* Bulk Notify Banner */}
            <AnimatePresence>
                {showBulkSend && (
                    <div
                        className="overflow-hidden">
                        <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-red-50 dark:from-orange-900/10 dark:to-red-900/10 border border-orange-200 dark:border-orange-900/30">
                            <div className="flex items-center justify-between mb-3">
                                <p className="text-sm font-bold text-orange-700 dark:text-orange-400 flex items-center gap-2"><BellRing size={14} /> Bulk Alert Notification</p>
                                <button onClick={() => setShowBulkSend(false)}><X size={14} className="text-slate-400" /></button>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                                {[['High Priority', `${high} customers`, 'bg-red-100 text-red-700'], ['Due Today', `${dueToday} alerts`, 'bg-red-50 text-red-600'], ['Not Contacted', `${notContacted} customers`, 'bg-amber-100 text-amber-700'], ['All Active', `${ALERTS.length - dismissed.length} alerts`, 'bg-orange-100 text-orange-700']].map(([l, v, cls]) => (
                                    <button key={l} className={cn('p-2.5 rounded-xl text-left border border-transparent hover:border-orange-300 transition-all', cls)}>
                                        <p className="text-[10px] opacity-70">{l}</p><p className="text-xs font-bold">{v}</p>
                                    </button>
                                ))}
                            </div>
                            <div className="flex gap-2">
                                <select className="flex-1 text-xs px-3 py-2 rounded-xl border border-orange-200 dark:border-orange-900/30 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 focus:outline-none">
                                    <option>FD Maturity reminder template</option>
                                    <option>SIP NACH failure — urgent</option>
                                    <option>Renewal offer — special rate</option>
                                    <option>Custom message</option>
                                </select>
                                <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl bg-orange-500 text-white hover:bg-orange-600 transition-all"><Send size={12} /> Send to All</button>
                            </div>
                        </div>
                    </div>
                )}
            </AnimatePresence>

            {/* KPI Cards */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                {[
                    { l: 'High Priority', v: high, sub: 'Immediate action', from: 'from-red-500', to: 'to-rose-600', icon: <Flame size={15} />, click: () => setSevFilter(sevFilter === 'High' ? 'All' : 'High'), active: sevFilter === 'High' },
                    { l: 'Due Today', v: dueToday, sub: 'Act now', from: 'from-orange-500', to: 'to-red-500', icon: <Clock size={15} />, click: () => { }, active: false },
                    { l: 'Not Contacted', v: notContacted, sub: 'Pending outreach', from: 'from-amber-400', to: 'to-orange-500', icon: <PhoneCall size={15} />, click: () => { }, active: false },
                    { l: 'Total Value', v: fmtL(totalAmt), sub: 'At stake', from: 'from-sky-500', to: 'to-blue-600', icon: <Banknote size={15} />, click: () => { }, active: false },
                ].map((k, i) => (
                    <div key={k.l} {...fd(i * 0.07)}
                        onClick={k.click}
                        className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 cursor-pointer transition-all hover:shadow-md', k.active && 'ring-2 ring-orange-300 dark:ring-orange-700')}>
                        <div className={cn('w-7 h-7 rounded-lg bg-gradient-to-br flex items-center justify-center text-white mb-3 shadow-sm', k.from, k.to)}>{k.icon}</div>
                        <p className="text-xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wider mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400 mt-0.5">{k.sub}</p>
                    </div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                {/* Urgency Bar */}
                <div {...fd(0.12)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-4">
                        <div><h3 className="text-sm font-semibold text-slate-800 dark:text-white">Alerts by Due Date</h3>
                            <p className="text-[11px] text-slate-400">Count & value at stake per time bucket</p></div>
                        <div className="flex items-center gap-3 text-[10px]">
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-orange-400 inline-block" />Alerts</span>
                            <span className="flex items-center gap-1"><span className="w-2 h-2 rounded-full bg-sky-400 inline-block" />Value (L)</span>
                        </div>
                    </div>
                    <div className="h-[175px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={UPCOMING_BAR} margin={{ top: 5, right: 5, left: -24, bottom: 0 }} barGap={4}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis yAxisId="cnt" orientation="left" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                <YAxis yAxisId="amt" orientation="right" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${(v / 100000).toFixed(0)}L`} />
                                <Tooltip content={<CustomTooltip />} />
                                <Bar isAnimationActive={false} yAxisId="cnt" dataKey="count" name="Alerts" fill="#f97316" radius={[6, 6, 0, 0]} barSize={18} />
                                <Bar isAnimationActive={false} yAxisId="amt" dataKey="amt" name="Value" fill="#0ea5e9" radius={[6, 6, 0, 0]} barSize={18} opacity={0.7} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                {/* Type Pie + Trend */}
                <div className="flex flex-col gap-4">
                    <div {...fd(0.14)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex-1">
                        <h3 className="text-xs font-semibold text-slate-800 dark:text-white mb-2">Alert Mix</h3>
                        <div className="h-[90px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie isAnimationActive={false} data={TYPE_PIE.filter(t => t.value > 0)} cx="50%" cy="50%" innerRadius={22} outerRadius={42} paddingAngle={3} dataKey="value">
                                        {TYPE_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                    </Pie>
                                    <Tooltip formatter={(v: any) => [v, 'alerts']} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        <div className="grid grid-cols-2 gap-x-3 gap-y-0.5 mt-1">
                            {TYPE_PIE.filter(t => t.value > 0).map(t => (
                                <div key={t.name} className="flex items-center gap-1.5">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: t.color }} />
                                    <span className="text-[9px] text-slate-400">{t.name} <strong className="text-slate-700 dark:text-slate-300">{t.value}</strong></span>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Weekly handled trend */}
                    <div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex-1">
                        <h3 className="text-xs font-semibold text-slate-800 dark:text-white mb-2">7-Day Trend</h3>
                        <div className="h-[75px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={TREND_7D} margin={{ top: 2, right: 2, left: -30, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="gH" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.3} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient>
                                        <linearGradient id="gP" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#f97316" stopOpacity={0.3} /><stop offset="95%" stopColor="#f97316" stopOpacity={0} /></linearGradient>
                                    </defs>
                                    <XAxis dataKey="d" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <Tooltip content={<CustomTooltip />} />
                                    <Area isAnimationActive={false} dataKey="handled" name="Handled" stroke="#10b981" strokeWidth={1.5} fill="url(#gH)" dot={false} />
                                    <Area isAnimationActive={false} dataKey="pending" name="Pending" stroke="#f97316" strokeWidth={1.5} fill="url(#gP)" dot={false} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                </div>
            </div>

            {/* Alert Queue */}
            <div>
                {/* Toolbar */}
                <div className="flex flex-col sm:flex-row sm:items-center gap-3 mb-4">
                    <div className="flex items-center gap-2">
                        <h2 className="text-sm font-semibold text-slate-800 dark:text-white">Alert Queue</h2>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-orange-100 text-orange-700 dark:bg-orange-900/20 dark:text-orange-400">{filtered.length} active</span>
                    </div>
                    <div className="flex flex-wrap gap-2 sm:ml-auto">
                        {/* Search */}
                        <div className="relative">
                            <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Customer / product..." className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-orange-400/50 w-44" />
                        </div>
                        {/* Severity filter */}
                        {(['All', 'High', 'Medium', 'Low'] as (AlertSeverity | 'All')[]).map(s => (
                            <button key={s} onClick={() => setSevFilter(sevFilter === s ? 'All' : s as any)}
                                className={cn('text-[10px] font-semibold px-2.5 py-1.5 rounded-xl border transition-all',
                                    sevFilter === s ? 'bg-orange-500 text-white border-orange-500' : 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50 dark:hover:bg-neutral-800')}>{s}</button>
                        ))}
                        {/* Type filter */}
                        <select value={typeFilter} onChange={e => setTypeFilter(e.target.value as any)} className="text-[10px] px-2.5 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 focus:outline-none">
                            {['All', 'FD Maturity', 'RD Maturity', 'SIP Due', 'Bond Maturity', 'NAV Drop'].map(t => <option key={t}>{t}</option>)}
                        </select>
                    </div>
                </div>

                {/* Cards */}
                <div className="space-y-3">
                    <AnimatePresence>
                        {filtered.length === 0 ? (
                            <div className="text-center py-16">
                                <div className="w-14 h-14 rounded-2xl bg-slate-100 dark:bg-neutral-800 flex items-center justify-center mx-auto mb-3">
                                    <CheckCircle2 size={24} className="text-emerald-500" />
                                </div>
                                <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No alerts match your filter</p>
                                <p className="text-xs text-slate-400 mt-1">All critical alerts have been handled 🎉</p>
                                <button onClick={() => { setSevFilter('All'); setTypeFilter('All'); setSearch(''); }} className="mt-3 text-xs text-orange-600 hover:underline">Clear filters</button>
                            </div>
                        ) : paginated.map((a, i) => (
                            <AlertCard key={a.id} a={a} idx={i}
                                contacted={contacted}
                                onToggleContact={id => setContacted(c => ({ ...c, [id]: !c[id] }))}
                                onDismiss={id => { setDismissed(d => [...d, id]); }}
                                onClick={() => setSelectedAlert(a)}
                            />
                        ))}
                    </AnimatePresence>

                    {/* Pagination */}
                    {totalPages > 1 && (
                        <div className="flex items-center justify-between pt-3 mt-1">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                                <ChevronLeft size={13} /> Previous
                            </button>
                            <div className="flex items-center gap-1">
                                {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                                    <button key={p} onClick={() => setPage(p)}
                                        className={cn('w-8 h-8 rounded-xl text-xs font-bold transition-all', p === page ? 'bg-orange-500 text-white shadow-sm' : 'text-slate-500 hover:bg-slate-100 dark:hover:bg-neutral-800 border border-slate-200 dark:border-neutral-700')}>
                                        {p}
                                    </button>
                                ))}
                            </div>
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                                className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 disabled:opacity-40 transition-all">
                                Next <ChevronRight size={13} />
                            </button>
                        </div>
                    )}
                </div>
            </div>

            {/* Summary Footer */}
            {filtered.length > 0 && (
                <div {...fd(0.3)} className="mt-4 p-4 rounded-2xl bg-gradient-to-r from-orange-50 to-amber-50 dark:from-orange-900/10 dark:to-amber-900/10 border border-orange-100 dark:border-orange-900/30 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex flex-wrap gap-4 text-xs">
                        {[
                            { l: 'Total Shown', v: `${filtered.length} alerts`, c: 'text-slate-700 dark:text-slate-300' },
                            { l: 'At Stake', v: fmtL(filtered.reduce((s, a) => s + a.amount, 0)), c: 'text-orange-700 dark:text-orange-400 font-black' },
                            { l: 'Contacted', v: `${filtered.filter(a => contacted[a.id]).length}/${filtered.length}`, c: 'text-emerald-600 font-bold' },
                        ].map(({ l, v, c }) => (
                            <div key={l}><p className="text-[10px] text-slate-400">{l}</p><p className={cn('font-bold', c)}>{v}</p></div>
                        ))}
                    </div>
                    <button onClick={() => setDismissed(ALERTS.map(a => a.id))}
                        className="flex items-center gap-2 px-3 py-1.5 text-xs rounded-xl border border-orange-200 dark:border-orange-900/30 text-orange-700 dark:text-orange-400 hover:bg-orange-100 dark:hover:bg-orange-900/20 transition-all">
                        <CheckCircle2 size={12} /> Mark All Handled
                    </button>
                </div>
            )}
        </div>
    );
}
