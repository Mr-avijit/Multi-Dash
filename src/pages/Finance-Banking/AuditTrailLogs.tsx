import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Activity, ChevronRight, Download, RefreshCw, Search,
    Shield, AlertTriangle, CheckCircle2, XCircle, Eye,
    Lock, User, Database, Globe, Zap, Clock, Filter,
    TrendingUp, TrendingDown, FileText, Server
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, XAxis, YAxis, CartesianGrid,
    Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line
} from 'recharts';
import AuditLogDetailView from './AuditLogDetailView';

type LogSeverity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
type LogCategory = 'Authentication' | 'Data Access' | 'Config Change' | 'Transaction' | 'System' | 'Security' | 'Compliance';
type LogStatus = 'Success' | 'Failed' | 'Warning' | 'Blocked';

interface AuditLog {
    id: string; timestamp: string; eventId: string;
    category: LogCategory; severity: LogSeverity; status: LogStatus;
    actor: string; actorRole: string; actorIP: string;
    action: string; resource: string; description: string;
    module: string; sessionId: string;
}

const LOGS: AuditLog[] = [
    { id: 'L01', timestamp: '05 Mar 2025 10:18:42', eventId: 'EVT-SEC-8821', category: 'Security', severity: 'Critical', status: 'Blocked', actor: 'Unknown', actorRole: 'External', actorIP: '185.234.219.44', action: 'Brute-Force Login Attempt', resource: 'NetBanking Portal', description: '47 failed login attempts in 90 seconds from offshore IP — account locked, CERT-In notified', module: 'IAM', sessionId: 'N/A' },
    { id: 'L02', timestamp: '05 Mar 2025 10:14:11', eventId: 'EVT-AUTH-4421', category: 'Authentication', severity: 'High', status: 'Failed', actor: 'Karan Shah', actorRole: 'Risk Officer', actorIP: '10.0.4.55', action: 'MFA Bypass Attempt', resource: 'Admin Console', description: 'Second factor authentication failed 3 times — session terminated, supervisor notified', module: 'IAM', sessionId: 'SES-20250305-1014' },
    { id: 'L03', timestamp: '05 Mar 2025 10:09:32', eventId: 'EVT-DAT-3389', category: 'Data Access', severity: 'High', status: 'Warning', actor: 'Rohit Sen', actorRole: 'Compliance Officer', actorIP: '10.0.2.88', action: 'Bulk Customer PII Export', resource: 'Customer DB / KYC Module', description: 'Export of 12,480 customer records — outside normal working hours, flagged for review', module: 'Data Vault', sessionId: 'SES-20250305-1009' },
    { id: 'L04', timestamp: '05 Mar 2025 10:05:17', eventId: 'EVT-CFG-2201', category: 'Config Change', severity: 'High', status: 'Success', actor: 'Priya Menon', actorRole: 'Head of Compliance', actorIP: '10.0.1.12', action: 'AML Threshold Modified', resource: 'AML Engine / Risk Rules', description: 'STR trigger threshold raised from ₹5L to ₹7L — dual approval obtained, RBI notified', module: 'AML Monitor', sessionId: 'SES-20250305-1005' },
    { id: 'L05', timestamp: '05 Mar 2025 09:58:44', eventId: 'EVT-TXN-9910', category: 'Transaction', severity: 'Critical', status: 'Blocked', actor: 'System (FRM)', actorRole: 'Automated', actorIP: 'Internal', action: 'High-Value RTGS Blocked', resource: 'Payment Gateway / RTGS', description: 'RTGS of ₹2.85Cr blocked — beneficiary account on RBI negative list, case opened FRD-2025-0101', module: 'Fraud Risk Mgmt', sessionId: 'N/A' },
    { id: 'L06', timestamp: '05 Mar 2025 09:52:18', eventId: 'EVT-SEC-7740', category: 'Security', severity: 'Medium', status: 'Warning', actor: 'Meera Iyer', actorRole: 'Risk Analyst', actorIP: '10.0.3.201', action: 'Privileged Role Assigned', resource: 'IAM / Role Management', description: 'Temporary elevated access granted to Risk Analyst for CRILC report — expires 24h', module: 'IAM', sessionId: 'SES-20250305-0952' },
    { id: 'L07', timestamp: '05 Mar 2025 09:44:05', eventId: 'EVT-COM-5501', category: 'Compliance', severity: 'Medium', status: 'Success', actor: 'Arjun Nair', actorRole: 'Compliance Officer', actorIP: '10.0.2.77', action: 'FIU-IND STR Filed', resource: 'Compliance Portal / FINnet', description: 'STR for account SB1029384 filed successfully via FINnet Gateway — Ref: FIU-STR-20250305', module: 'AML/CFT', sessionId: 'SES-20250305-0944' },
    { id: 'L08', timestamp: '05 Mar 2025 09:38:29', eventId: 'EVT-SYS-1102', category: 'System', severity: 'Low', status: 'Success', actor: 'System (Scheduler)', actorRole: 'Automated', actorIP: 'Internal', action: 'Nightly Backup Completed', resource: 'Core Banking / DR Site', description: 'Full differential backup to DR site completed — 2.4 TB, checksum verified, RTO: 4h', module: 'Infrastructure', sessionId: 'N/A' },
    { id: 'L09', timestamp: '05 Mar 2025 09:31:14', eventId: 'EVT-DAT-3391', category: 'Data Access', severity: 'Info', status: 'Success', actor: 'Rahul Verma', actorRole: 'AML Analyst', actorIP: '10.0.4.33', action: 'SAR Report Viewed', resource: 'SAR Registry / Document Store', description: 'SAR-2025-0088 accessed for investigation review — logged per PMLA audit requirements', module: 'Suspicious Activity', sessionId: 'SES-20250305-0931' },
    { id: 'L10', timestamp: '05 Mar 2025 09:22:50', eventId: 'EVT-AUTH-4419', category: 'Authentication', severity: 'Info', status: 'Success', actor: 'Priya Menon', actorRole: 'Head of Compliance', actorIP: '10.0.1.12', action: 'Admin Login', resource: 'Compliance Dashboard', description: 'Successful 2FA login — biometric + OTP — from registered device', module: 'IAM', sessionId: 'SES-20250305-0922' },
    { id: 'L11', timestamp: '05 Mar 2025 09:15:07', eventId: 'EVT-TXN-9908', category: 'Transaction', severity: 'High', status: 'Warning', actor: 'System (TMS)', actorRole: 'Automated', actorIP: 'Internal', action: 'Structuring Pattern Detected', resource: 'Transaction Monitoring', description: '6 sequential cash deposits of ₹4.9L each from same customer within 48h — structuring alert raised', module: 'AML Monitor', sessionId: 'N/A' },
    { id: 'L12', timestamp: '05 Mar 2025 08:59:33', eventId: 'EVT-SEC-7738', category: 'Security', severity: 'Medium', status: 'Success', actor: 'System (VAPT)', actorRole: 'Automated', actorIP: 'Internal', action: 'Vulnerability Scan Completed', resource: 'All Web + API Endpoints', description: 'Quarterly VAPT scan complete — 2 medium, 0 critical. Patch tickets created: VUL-2025-047/048', module: 'Security Ops', sessionId: 'N/A' },
    { id: 'L13', timestamp: '05 Mar 2025 08:45:19', eventId: 'EVT-CFG-2198', category: 'Config Change', severity: 'High', status: 'Warning', actor: 'DBA-Service-Account', actorRole: 'DB Admin', actorIP: '10.0.8.5', action: 'Production DB Schema Change', resource: 'Core Banking DB / ACCOUNTS', description: 'Schema modification outside change window — rollback available, CAB ticket raised post-facto', module: 'Infrastructure', sessionId: 'SES-20250305-0845' },
    { id: 'L14', timestamp: '05 Mar 2025 08:30:00', eventId: 'EVT-SYS-1100', category: 'System', severity: 'Info', status: 'Success', actor: 'System (Cron)', actorRole: 'Automated', actorIP: 'Internal', action: 'Daily Reconciliation Run', resource: 'GL / NOSTRO Accounts', description: 'NOSTRO reconciliation completed — 42,381 entries matched, 3 exceptions escalated', module: 'Core Banking', sessionId: 'N/A' },
];

const HOURLY = [
    { h: '00', events: 12, critical: 0 }, { h: '02', events: 8, critical: 0 },
    { h: '04', events: 6, critical: 0 }, { h: '06', events: 15, critical: 0 },
    { h: '08', events: 48, critical: 2 }, { h: '09', events: 74, critical: 3 },
    { h: '10', events: 91, critical: 4 }, { h: '12', events: 52, critical: 1 },
];
const DAILY_TREND = [
    { d: 'Mon', total: 820, failed: 18 }, { d: 'Tue', total: 740, failed: 12 },
    { d: 'Wed', total: 910, failed: 24 }, { d: 'Thu', total: 680, failed: 9 },
    { d: 'Fri', total: 1020, failed: 31 }, { d: 'Sat', total: 340, failed: 7 },
    { d: 'Sun', total: 210, failed: 4 },
];
const CAT_PIE = [
    { name: 'Authentication', value: 28, color: '#2563eb' },
    { name: 'Data Access', value: 22, color: '#7c3aed' },
    { name: 'Transaction', value: 19, color: '#ea580c' },
    { name: 'Security', value: 14, color: '#ef4444' },
    { name: 'Config Change', value: 9, color: '#f59e0b' },
    { name: 'Compliance', value: 5, color: '#059669' },
    { name: 'System', value: 3, color: '#64748b' },
];
const ACTOR_DATA = [
    { actor: 'System (Automated)', count: 42 }, { actor: 'Priya Menon', count: 18 },
    { actor: 'Rahul Verma', count: 14 }, { actor: 'Arjun Nair', count: 11 },
    { actor: 'Rohit Sen', count: 9 }, { actor: 'Meera Iyer', count: 7 },
    { actor: 'Karan Shah', count: 5 },
];
const RESPONSE_TREND = [
    { d: 'Mon', ms: 142 }, { d: 'Tue', ms: 138 }, { d: 'Wed', ms: 210 },
    { d: 'Thu', ms: 145 }, { d: 'Fri', ms: 189 }, { d: 'Sat', ms: 132 }, { d: 'Sun', ms: 128 },
];

const SEV_CFG: Record<LogSeverity, { badge: string; dot: string; row: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200 dark:bg-red-900/20 dark:text-red-400', dot: 'bg-red-500 animate-pulse', row: 'hover:bg-red-50/30' },
    High: { badge: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200 dark:bg-orange-900/20 dark:text-orange-400', dot: 'bg-orange-500', row: 'hover:bg-orange-50/20' },
    Medium: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-400', row: 'hover:bg-amber-50/20' },
    Low: { badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200 dark:bg-sky-900/20 dark:text-sky-400', dot: 'bg-sky-400', row: 'hover:bg-sky-50/20' },
    Info: { badge: 'bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400', dot: 'bg-slate-400', row: 'hover:bg-slate-50/20' },
};
const STAT_CFG: Record<LogStatus, { badge: string }> = {
    Success: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    Failed: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
    Warning: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
    Blocked: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400' },
};
const CAT_ICON: Record<LogCategory, React.ReactNode> = {
    Authentication: <Lock size={13} />, 'Data Access': <Database size={13} />,
    'Config Change': <Zap size={13} />, Transaction: <Activity size={13} />,
    System: <Server size={13} />, Security: <Shield size={13} />, Compliance: <FileText size={13} />,
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });
const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any) => (
                <div key={p.name} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

const PAGE_SIZE = 8;

export default function AuditTrailLogs() {
    const [search, setSearch] = useState('');
    const [sevFilter, setSevFilter] = useState<LogSeverity | 'All'>('All');
    const [catFilter, setCatFilter] = useState<LogCategory | 'All'>('All');
    const [statFilter, setStatFilter] = useState<LogStatus | 'All'>('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<AuditLog | null>(null);

    const filtered = useMemo(() => LOGS.filter(l =>
        (sevFilter === 'All' || l.severity === sevFilter) &&
        (catFilter === 'All' || l.category === catFilter) &&
        (statFilter === 'All' || l.status === statFilter) &&
        (!search || l.action.toLowerCase().includes(search.toLowerCase()) ||
            l.actor.toLowerCase().includes(search.toLowerCase()) ||
            l.eventId.toLowerCase().includes(search.toLowerCase()) ||
            l.description.toLowerCase().includes(search.toLowerCase()))
    ), [sevFilter, catFilter, statFilter, search]);

    const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);
    const totalPages = Math.ceil(filtered.length / PAGE_SIZE);

    const critical = LOGS.filter(l => l.severity === 'Critical').length;
    const failed = LOGS.filter(l => l.status === 'Failed' || l.status === 'Blocked').length;
    const warnings = LOGS.filter(l => l.status === 'Warning').length;
    const success = LOGS.filter(l => l.status === 'Success').length;
    const totalToday = LOGS.length;

    /* ── Page Guard ── */
    if (selected) return (
        <AuditLogDetailView
            log={selected}
            allLogs={filtered}
            onBack={() => setSelected(null)}
            onSelect={setSelected}
        />
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Shield size={11} />
                        <span className="font-medium text-slate-500">Fraud & Risk Management</span>
                        <ChevronRight size={12} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">Audit Trail / Logs</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                            <Activity size={18} />
                        </div>
                        Audit Trail & System Logs
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        {totalToday} events today ·
                        <span className="text-red-600 font-bold"> {critical} critical</span> ·
                        <span className="text-amber-500 font-bold"> {warnings} warnings</span> ·
                        <span className="text-rose-600 font-bold"> {failed} failed/blocked</span> ·
                        <span className="text-emerald-600 font-bold"> {success} successful</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={13} /> }, { l: 'Refresh', i: <RefreshCw size={13} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                        <Filter size={13} /> Advanced Filter
                    </motion.button>
                </div>
            </motion.div>

            {/* Critical Alert Banner */}
            {critical > 0 && (
                <motion.div {...fd(0.04)} className="flex flex-wrap items-center gap-4 px-5 py-4 rounded-2xl border border-red-200 dark:border-red-900/30 bg-red-50 dark:bg-red-900/10">
                    <div className="flex items-center gap-3">
                        <div className="relative">
                            <div className="w-4 h-4 rounded-full bg-red-500" />
                            <div className="absolute inset-0 w-4 h-4 rounded-full bg-red-500 animate-ping opacity-50" />
                        </div>
                        <span className="text-sm font-black text-red-700 dark:text-red-400">
                            {critical} CRITICAL SECURITY EVENTS — IMMEDIATE REVIEW REQUIRED
                        </span>
                    </div>
                    <p className="text-xs text-slate-500 flex-1">Brute-force attempt from offshore IP · High-value RTGS blocked by FRM engine</p>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-white dark:bg-neutral-900 border border-red-200 text-red-700 whitespace-nowrap">
                        Last: 05 Mar 10:18
                    </span>
                </motion.div>
            )}

            {/* KPI Row */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Events Today', v: totalToday, sub: 'All log entries', icon: <Activity size={15} />, from: 'from-slate-700', to: 'to-slate-900', delta: '+6 last hr', up: true },
                    { l: 'Critical', v: critical, sub: 'Immediate action', icon: <XCircle size={15} />, from: 'from-red-500', to: 'to-rose-700', delta: 'Active now', up: false },
                    { l: 'Warnings', v: warnings, sub: 'Review required', icon: <AlertTriangle size={15} />, from: 'from-amber-400', to: 'to-orange-500', delta: 'Monitor', up: false },
                    { l: 'Failed/Blocked', v: failed, sub: 'Denied events', icon: <Lock size={15} />, from: 'from-rose-500', to: 'to-red-700', delta: 'High', up: false },
                    { l: 'Successful', v: success, sub: 'Normal operations', icon: <CheckCircle2 size={15} />, from: 'from-emerald-500', to: 'to-teal-600', delta: 'Normal', up: true },
                    { l: 'Unique Actors', v: 8, sub: 'Users + systems', icon: <User size={15} />, from: 'from-indigo-500', to: 'to-blue-700', delta: 'Active', up: true as any },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.from, k.to)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600')}>
                                {k.up ? <TrendingUp size={8} /> : <TrendingDown size={8} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                        <p className="text-[10px] text-slate-400">{k.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Strip cards */}
            <div className="grid sm:grid-cols-4 gap-4">
                {[
                    { label: 'Total Events (7d)', value: '4,720', sub: 'Mon–Sun rolling window', border: 'border-l-slate-700', text: 'text-slate-700 dark:text-white' },
                    { label: 'Avg Response Time', value: '156 ms', sub: 'Event processing latency', border: 'border-l-blue-600', text: 'text-blue-600' },
                    { label: 'SIEM Coverage', value: '100%', sub: 'All modules instrumented', border: 'border-l-emerald-500', text: 'text-emerald-600' },
                    { label: 'Retention Policy', value: '7 Years', sub: 'RBI / PMLA mandate', border: 'border-l-violet-500', text: 'text-violet-600' },
                ].map((s, i) => (
                    <motion.div key={s.label} {...fd(0.12 + i * 0.02)}
                        className={cn('border-l-4 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4', s.border)}>
                        <p className={cn('text-2xl font-black', s.text)}>{s.value}</p>
                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{s.label}</p>
                        <p className="text-[11px] text-slate-400">{s.sub}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row 1 */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Hourly events */}
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Hourly Event Volume (Today)</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total events vs critical events by hour</p>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={HOURLY} margin={{ top: 5, right: 5, left: -20, bottom: 0 }} barGap={3}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="h" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={true} dataKey="events" name="Events" fill="#1e3a5f" radius={[4, 4, 0, 0]} barSize={18} />
                                <Bar isAnimationActive={true} dataKey="critical" name="Critical" fill="#ef4444" radius={[4, 4, 0, 0]} barSize={10} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Category pie */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Events by Category</p>
                    <p className="text-[11px] text-slate-400 mb-2">Distribution across log types</p>
                    <div className="h-[110px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie isAnimationActive={true} data={CAT_PIE} cx="50%" cy="50%" innerRadius={28} outerRadius={48} paddingAngle={2} dataKey="value">
                                    {CAT_PIE.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any) => [`${v}%`, 'Share']} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="space-y-1.5 mt-1">
                        {CAT_PIE.slice(0, 5).map(c => (
                            <div key={c.name} className="flex items-center gap-1.5">
                                <div className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: c.color }} />
                                <span className="text-[10px] text-slate-500 flex-1 truncate">{c.name}</span>
                                <span className="text-[10px] font-bold" style={{ color: c.color }}>{c.value}%</span>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Charts Row 2 */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* 7-day trend */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">7-Day Event Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Total vs failed events per day</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={DAILY_TREND} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gAT" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#1e3a5f" stopOpacity={0.22} />
                                        <stop offset="95%" stopColor="#1e3a5f" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="gFail" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive={true} dataKey="total" name="Total" stroke="#1e3a5f" strokeWidth={2} fill="url(#gAT)" dot={false} />
                                <Area isAnimationActive={true} dataKey="failed" name="Failed" stroke="#ef4444" strokeWidth={2} fill="url(#gFail)" dot={false} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Top actors */}
                <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Top Actors by Event Count</p>
                    <p className="text-[11px] text-slate-400 mb-4">Today — users & automated systems</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={ACTOR_DATA} layout="vertical" margin={{ top: 0, right: 10, left: -10, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" horizontal={false} />
                                <XAxis type="number" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis type="category" dataKey="actor" tick={{ fontSize: 9, fill: '#64748b' }} axisLine={false} tickLine={false} width={90} />
                                <Tooltip content={<ChartTip />} />
                                <Bar isAnimationActive={true} dataKey="count" name="Events" fill="#1e3a5f" radius={[0, 4, 4, 0]} barSize={12} />
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Response latency */}
                <motion.div {...fd(0.28)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">SIEM Processing Latency</p>
                    <p className="text-[11px] text-slate-400 mb-4">Event ingestion latency (ms) — 7 days</p>
                    <div className="h-[160px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={RESPONSE_TREND} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[100, 250]} />
                                <Tooltip formatter={(v: any) => [`${v}ms`, 'Latency']} />
                                <Line isAnimationActive={true} dataKey="ms" name="Latency" stroke="#7c3aed" strokeWidth={2.5} dot={{ fill: '#7c3aed', r: 3, strokeWidth: 0 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="flex items-center gap-4 mt-2">
                        {[{ l: 'Avg', v: '156ms' }, { l: 'Peak', v: '210ms' }, { l: 'Min', v: '128ms' }].map(m => (
                            <div key={m.l} className="text-center flex-1 bg-slate-50 dark:bg-neutral-800/50 rounded-lg py-1">
                                <p className="text-[11px] font-black text-violet-600">{m.v}</p>
                                <p className="text-[9px] text-slate-400">{m.l}</p>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* Live Log Stream */}
            <motion.div {...fd(0.3)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center justify-between mb-4">
                    <div>
                        <p className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                            <span className="relative flex h-2 w-2"><span className="animate-ping absolute h-full w-full rounded-full bg-emerald-400 opacity-75" /><span className="relative h-2 w-2 rounded-full bg-emerald-500" /></span>
                            Live Event Stream
                        </p>
                        <p className="text-[11px] text-slate-400">Most recent 5 events — refreshes automatically</p>
                    </div>
                    <span className="text-[10px] px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-600 font-bold border border-emerald-200">LIVE</span>
                </div>
                <div className="space-y-2">
                    {LOGS.slice(0, 5).map((l, i) => {
                        const sc = SEV_CFG[l.severity];
                        return (
                            <motion.div key={l.id} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.3 + i * 0.06 }}
                                className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                <div className={cn('w-2 h-2 rounded-full flex-shrink-0', sc.dot)} />
                                <span className="text-[10px] font-mono text-slate-400 flex-shrink-0 w-32 truncate">{l.timestamp.split(' ')[1]}</span>
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0', sc.badge)}>{l.severity}</span>
                                <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate flex-1">{l.action}</span>
                                <span className="text-[10px] text-slate-400 flex-shrink-0 truncate max-w-[100px]">{l.actor}</span>
                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0', STAT_CFG[l.status].badge)}>{l.status}</span>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Audit Log Register */}
            <motion.div {...fd(0.34)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0">
                        <Activity size={16} className="text-slate-700 dark:text-slate-300 flex-shrink-0" />
                        <p className="text-sm font-bold text-slate-800 dark:text-white">Audit Log Register</p>
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-600 font-bold">{filtered.length} events</span>
                    </div>
                    <div className="relative">
                        <Search size={12} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }}
                            placeholder="Search event / actor..."
                            className="pl-8 pr-3 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-400/30 w-44" />
                    </div>
                    <select value={sevFilter} onChange={e => { setSevFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Critical', 'High', 'Medium', 'Low', 'Info'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={catFilter} onChange={e => { setCatFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Authentication', 'Data Access', 'Config Change', 'Transaction', 'System', 'Security', 'Compliance'].map(s => <option key={s}>{s}</option>)}
                    </select>
                    <select value={statFilter} onChange={e => { setStatFilter(e.target.value as any); setPage(1); }}
                        className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 focus:outline-none">
                        {['All', 'Success', 'Failed', 'Warning', 'Blocked'].map(s => <option key={s}>{s}</option>)}
                    </select>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[1200px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Timestamp', 'Event ID', 'Category', 'Severity', 'Status', 'Actor / IP', 'Action', 'Resource', 'Module'].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            <AnimatePresence mode="popLayout">
                                {paginated.map((l, i) => {
                                    const sc = SEV_CFG[l.severity];
                                    return (
                                        <motion.tr key={l.id} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                                            transition={{ delay: i * 0.03, duration: 0.2 }}
                                            onClick={() => setSelected(l)}
                                            className={cn('border-b border-slate-50 dark:border-neutral-800/50 last:border-0 cursor-pointer transition-colors', sc.row)}>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] font-mono text-slate-500 whitespace-nowrap">{l.timestamp}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <div className="flex items-center gap-1.5">
                                                    <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', sc.dot)} />
                                                    <span className="text-[10px] font-mono text-slate-500">{l.eventId}</span>
                                                </div>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-600 dark:text-slate-400 flex items-center gap-1">
                                                    {CAT_ICON[l.category]} {l.category}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full w-fit flex items-center gap-1', sc.badge)}>
                                                    <div className={cn('w-1 h-1 rounded-full', sc.dot)} /> {l.severity}
                                                </span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full', STAT_CFG[l.status].badge)}>{l.status}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{l.actor}</p>
                                                <p className="text-[10px] font-mono text-slate-400">{l.actorIP}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2 max-w-[200px]">
                                                <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 line-clamp-1">{l.action}</p>
                                                <p className="text-[10px] text-slate-400 line-clamp-1">{l.description}</p>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-2">
                                                <span className="text-[10px] text-slate-500 line-clamp-1">{l.resource}</span>
                                            </td>
                                            <td className="py-3.5 pl-4 pr-4">
                                                <span className="text-[10px] bg-slate-100 dark:bg-neutral-800 text-slate-600 px-1.5 py-0.5 rounded font-medium">{l.module}</span>
                                            </td>
                                        </motion.tr>
                                    );
                                })}
                            </AnimatePresence>
                        </tbody>
                    </table>
                </div>

                {filtered.length === 0 && (
                    <div className="py-16 text-center">
                        <Activity size={32} className="mx-auto text-slate-200 dark:text-neutral-700 mb-3" />
                        <p className="text-sm font-semibold text-slate-400">No log events match your filters</p>
                    </div>
                )}

                {totalPages > 1 && (
                    <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2 justify-center">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={page === 1}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">← Prev</button>
                        {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                            <button key={p} onClick={() => setPage(p)}
                                className={cn('w-7 h-7 text-xs rounded-lg font-semibold transition-all', p === page ? 'text-white' : 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50')}
                                style={p === page ? { background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' } : {}}>
                                {p}
                            </button>
                        ))}
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={page === totalPages}
                            className="px-3 py-1.5 text-xs rounded-lg border border-slate-200 dark:border-neutral-700 text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">Next →</button>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
