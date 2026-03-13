import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ChevronLeft, ChevronRight, X, Download, Send, Eye,
    Shield, AlertTriangle, CheckCircle2, XCircle, Clock,
    User, Lock, Database, Globe, Zap, Server, FileText,
    Activity, RefreshCw, AlertCircle, Copy, Flag
} from 'lucide-react';

export type LogSeverity = 'Critical' | 'High' | 'Medium' | 'Low' | 'Info';
export type LogCategory = 'Authentication' | 'Data Access' | 'Config Change' | 'Transaction' | 'System' | 'Security' | 'Compliance';
export type LogStatus = 'Success' | 'Failed' | 'Warning' | 'Blocked';

export interface AuditLog {
    id: string; timestamp: string; eventId: string;
    category: LogCategory; severity: LogSeverity; status: LogStatus;
    actor: string; actorRole: string; actorIP: string;
    action: string; resource: string; description: string;
    module: string; sessionId: string;
}

interface Props {
    log: AuditLog;
    allLogs: AuditLog[];
    onBack: () => void;
    onSelect: (l: AuditLog) => void;
}

const SEV_CFG: Record<LogSeverity, { badge: string; dot: string; text: string; bg: string; border: string; grad: string }> = {
    Critical: { badge: 'bg-red-50 text-red-700 ring-1 ring-red-200', dot: 'bg-red-500 animate-pulse', text: 'text-red-600', bg: 'bg-red-50 dark:bg-red-900/10', border: 'border-red-200 dark:border-red-900/30', grad: 'from-red-600 to-rose-700' },
    High: { badge: 'bg-orange-50 text-orange-700 ring-1 ring-orange-200', dot: 'bg-orange-500', text: 'text-orange-600', bg: 'bg-orange-50 dark:bg-orange-900/10', border: 'border-orange-200 dark:border-orange-900/30', grad: 'from-orange-500 to-amber-600' },
    Medium: { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200', dot: 'bg-amber-400', text: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/10', border: 'border-amber-200 dark:border-amber-900/30', grad: 'from-amber-500 to-orange-500' },
    Low: { badge: 'bg-sky-50 text-sky-700 ring-1 ring-sky-200', dot: 'bg-sky-400', text: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/10', border: 'border-sky-200 dark:border-sky-900/30', grad: 'from-sky-500 to-blue-600' },
    Info: { badge: 'bg-slate-100 text-slate-600', dot: 'bg-slate-400', text: 'text-slate-500', bg: 'bg-slate-50 dark:bg-neutral-800/50', border: 'border-slate-100 dark:border-neutral-800', grad: 'from-slate-600 to-slate-800' },
};
const STAT_CFG: Record<LogStatus, { badge: string; icon: React.ReactNode; text: string }> = {
    Success: { badge: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400', icon: <CheckCircle2 size={13} />, text: 'text-emerald-600' },
    Failed: { badge: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400', icon: <XCircle size={13} />, text: 'text-red-600' },
    Warning: { badge: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400', icon: <AlertTriangle size={13} />, text: 'text-amber-600' },
    Blocked: { badge: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400', icon: <Lock size={13} />, text: 'text-rose-600' },
};
const CAT_ICON: Record<LogCategory, React.ReactNode> = {
    Authentication: <Lock size={16} />, 'Data Access': <Database size={16} />,
    'Config Change': <Zap size={16} />, Transaction: <Activity size={16} />,
    System: <Server size={16} />, Security: <Shield size={16} />, Compliance: <FileText size={16} />,
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const TABS = ['Overview', 'Technical Detail', 'Context & Chain', 'Response Actions', 'Notes & Flags'];

/* ── Derive recommended actions based on severity + category ── */
const getRecommendedActions = (l: AuditLog) => {
    if (l.severity === 'Critical' && l.category === 'Security') return [
        { a: 'Block source IP immediately', urgent: true },
        { a: 'Notify CISO and CERT-In within 6 hours (RBI IT Framework)', urgent: true },
        { a: 'Lock affected account(s) pending investigation', urgent: true },
        { a: 'Capture full packet trace for forensics', urgent: false },
        { a: 'Open Security Incident ticket in ITSM', urgent: false },
    ];
    if (l.severity === 'Critical' && l.category === 'Transaction') return [
        { a: 'Confirm transaction reversal / block in payment gateway', urgent: true },
        { a: 'File STR with FIU-IND within 7 days (PMLA 2002)', urgent: true },
        { a: 'Freeze beneficiary account pending KYC review', urgent: false },
        { a: 'Notify Fraud Risk Management team', urgent: false },
    ];
    if (l.severity === 'High' && l.category === 'Data Access') return [
        { a: 'Validate export authorisation — check approval chain', urgent: true },
        { a: 'Notify DPO — potential PII breach under IT Act', urgent: true },
        { a: 'Revoke session if unauthorised', urgent: false },
        { a: 'File data access incident report', urgent: false },
    ];
    if (l.category === 'Config Change') return [
        { a: 'Verify change was CAB-approved before production', urgent: l.severity === 'High' },
        { a: 'Validate rollback plan is available and tested', urgent: false },
        { a: 'Notify impacted system owners', urgent: false },
    ];
    return [
        { a: 'Review event in context of user session', urgent: false },
        { a: 'Cross-reference with SIEM correlation rules', urgent: false },
        { a: 'Mark reviewed in audit system', urgent: false },
    ];
};

const getTechnicalRaw = (l: AuditLog) => `{
  "eventId": "${l.eventId}",
  "timestamp": "${l.timestamp}",
  "schema_version": "2.1.0",
  "source": {
    "actor": "${l.actor}",
    "actorRole": "${l.actorRole}",
    "sourceIP": "${l.actorIP}",
    "userAgent": "Mozilla/5.0 (Windows NT 10.0) AppleWebKit/537.36",
    "sessionId": "${l.sessionId}",
    "geoLocation": "${l.actorIP.startsWith('10.') ? 'Internal Network' : 'Offshore — Untrusted'}"
  },
  "event": {
    "category": "${l.category}",
    "action": "${l.action}",
    "resource": "${l.resource}",
    "module": "${l.module}",
    "severity": "${l.severity}",
    "outcome": "${l.status}",
    "description": "${l.description}"
  },
  "compliance": {
    "frameworks": ["RBI IT Framework 2021", "PMLA 2002", "IT Act 2000"],
    "retentionYears": 7,
    "regulatoryReportRequired": ${l.severity === 'Critical' || l.status === 'Blocked'}
  },
  "signature": "SHA256:a8f3d2c1e7b4f09a..."
}`;

export default function AuditLogDetailView({ log: l, allLogs, onBack, onSelect }: Props) {
    const [tab, setTab] = useState('Overview');
    const [note, setNote] = useState('');
    const [notes, setNotes] = useState([
        `[${l.timestamp}] Event logged — ${l.action}`,
        ...(l.status === 'Blocked' ? [`⛔ Event blocked by system — no data exfiltration confirmed`] : []),
        ...(l.severity === 'Critical' ? [`🔴 CRITICAL: Escalation to CISO required within 6 hours`] : []),
    ]);
    const [flagged, setFlagged] = useState(l.severity === 'Critical' || l.severity === 'High');
    const [copied, setCopied] = useState(false);

    const sc = SEV_CFG[l.severity];
    const stc = STAT_CFG[l.status];
    const idx = allLogs.findIndex(x => x.id === l.id);
    const prev = idx > 0 ? allLogs[idx - 1] : null;
    const next = idx < allLogs.length - 1 ? allLogs[idx + 1] : null;
    const actions = getRecommendedActions(l);
    const rawJson = getTechnicalRaw(l);

    const handleCopy = () => {
        navigator.clipboard.writeText(rawJson).catch(() => { });
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    /* related events — same actor, different event */
    const related = allLogs.filter(x => x.id !== l.id && (x.actor === l.actor || x.category === l.category)).slice(0, 4);

    return (
        <div className="space-y-5 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <button onClick={onBack} className="hover:text-blue-600 transition-colors flex items-center gap-1 font-medium">
                            <ChevronLeft size={12} /> Audit Trail / Logs
                        </button>
                        <ChevronRight size={12} />
                        <span className="font-mono font-bold text-slate-800 dark:text-white">{l.eventId}</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className={cn('w-10 h-10 rounded-2xl bg-gradient-to-br flex items-center justify-center text-white shadow-md flex-shrink-0', sc.grad)}>
                            {CAT_ICON[l.category]}
                        </div>
                        <span className="line-clamp-2 leading-snug">{l.action}</span>
                    </h1>
                    <div className="flex items-center gap-2 mt-2 flex-wrap">
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', sc.badge)}>
                            <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} /> {l.severity}
                        </span>
                        <span className={cn('text-[11px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5', stc.badge)}>
                            {stc.icon} {l.status}
                        </span>
                        <span className="text-[11px] px-2.5 py-1 rounded-full bg-slate-100 dark:bg-neutral-800 text-slate-500 font-semibold">{l.category}</span>
                        <span className="text-[11px] font-mono text-slate-400">{l.eventId}</span>
                        {flagged && (
                            <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-orange-50 text-orange-700 flex items-center gap-1">
                                <Flag size={10} /> Flagged for Review
                            </span>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-shrink-0 flex-wrap">
                    <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronLeft size={16} />
                    </button>
                    <span className="text-[11px] text-slate-400">{idx + 1}/{allLogs.length}</span>
                    <button onClick={() => next && onSelect(next)} disabled={!next}
                        className="w-8 h-8 rounded-xl border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 disabled:opacity-30 hover:bg-white transition-all">
                        <ChevronRight size={16} />
                    </button>
                    <button onClick={onBack}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                        <X size={13} /> Close
                    </button>
                    <button className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white"
                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                        <Download size={13} /> Export
                    </button>
                </div>
            </motion.div>

            {/* Status Strip */}
            <motion.div {...fd(0.06)} className={cn('grid grid-cols-2 sm:grid-cols-4 gap-3 px-5 py-4 rounded-2xl border', sc.bg, sc.border)}>
                {[
                    { l: 'Timestamp', v: l.timestamp, c: 'text-slate-700 dark:text-white font-bold' },
                    { l: 'Actor', v: `${l.actor} (${l.actorRole})`, c: 'text-slate-700 dark:text-slate-300 font-semibold' },
                    { l: 'Source IP', v: l.actorIP, c: l.actorIP.startsWith('10.') ? 'text-slate-600 font-mono' : 'text-red-600 font-black font-mono' },
                    { l: 'Module', v: l.module, c: 'text-slate-700 dark:text-slate-300 font-semibold' },
                ].map(k => (
                    <div key={k.l}>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-sm truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* KPI Row */}
            <motion.div {...fd(0.09)} className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Severity', v: l.severity, c: sc.text, icon: <AlertTriangle size={12} /> },
                    { l: 'Category', v: l.category, c: 'text-slate-700 dark:text-white', icon: CAT_ICON[l.category] },
                    { l: 'Session ID', v: l.sessionId === 'N/A' ? 'Automated / N/A' : l.sessionId.slice(-12), c: 'text-slate-500 font-mono text-[10px]', icon: <Lock size={12} /> },
                    { l: 'Resource', v: l.resource.split(' ')[0], c: 'text-blue-600', icon: <Database size={12} /> },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide flex items-center gap-1">{k.icon}{k.l}</p>
                        <p className={cn('text-sm font-bold mt-0.5 truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tabs Panel */}
            <motion.div {...fd(0.12)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                <div className="flex border-b border-slate-100 dark:border-neutral-800 overflow-x-auto">
                    {TABS.map(t => (
                        <button key={t} onClick={() => setTab(t)}
                            className={cn('px-5 py-3.5 text-xs font-semibold whitespace-nowrap border-b-2 transition-all',
                                tab === t ? 'text-blue-600 border-blue-500 bg-blue-50/50 dark:bg-blue-900/10' : 'text-slate-500 border-transparent hover:text-slate-700 hover:bg-slate-50 dark:hover:bg-neutral-800/50')}>
                            {t}
                        </button>
                    ))}
                </div>
                <div className="p-6">
                    <AnimatePresence mode="wait">
                        <motion.div key={tab} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} transition={{ duration: 0.16 }}>

                            {/* ── OVERVIEW ── */}
                            {tab === 'Overview' && (
                                <div className="grid lg:grid-cols-2 gap-6">
                                    <div>
                                        <p className="text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Event Details</p>
                                        <div className="rounded-xl border border-slate-100 dark:border-neutral-800 overflow-hidden">
                                            {[
                                                { l: 'Event ID', v: l.eventId, mono: true },
                                                { l: 'Timestamp', v: l.timestamp },
                                                { l: 'Category', v: l.category },
                                                { l: 'Severity', v: l.severity, ac: sc.text + ' font-bold' },
                                                { l: 'Status', v: l.status, ac: stc.text + ' font-bold' },
                                                { l: 'Action', v: l.action },
                                                { l: 'Resource', v: l.resource },
                                                { l: 'Module', v: l.module },
                                                { l: 'Actor', v: l.actor },
                                                { l: 'Actor Role', v: l.actorRole },
                                                { l: 'Source IP', v: l.actorIP, mono: true, ac: l.actorIP.startsWith('10.') ? '' : 'text-red-600 font-bold' },
                                                { l: 'Session ID', v: l.sessionId, mono: true },
                                                { l: 'Description', v: l.description },
                                            ].map(row => (
                                                <div key={row.l} className="flex items-start gap-3 px-4 py-3 border-b border-slate-50 dark:border-neutral-800/60 last:border-0">
                                                    <span className="text-[11px] text-slate-400 whitespace-nowrap flex-shrink-0 pt-0.5 w-28">{row.l}</span>
                                                    <p className={cn('text-xs text-slate-700 dark:text-slate-300 leading-relaxed flex-1', row.mono && 'font-mono text-[10px]', row.ac)}>{row.v}</p>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="space-y-4">
                                        {/* Severity card */}
                                        <div className={cn('rounded-xl border p-4', sc.bg, sc.border)}>
                                            <div className="flex items-center gap-3">
                                                <div className={cn('w-10 h-10 rounded-xl bg-gradient-to-br flex items-center justify-center text-white', sc.grad)}>
                                                    {l.severity === 'Critical' ? <XCircle size={18} /> : l.severity === 'High' ? <AlertTriangle size={18} /> : l.severity === 'Medium' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
                                                </div>
                                                <div>
                                                    <p className={cn('text-sm font-black', sc.text)}>{l.severity} Severity Event</p>
                                                    <p className="text-[11px] text-slate-500 mt-0.5">{l.status} · {l.category} · {l.module}</p>
                                                </div>
                                            </div>
                                            <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-3 leading-relaxed">{l.description}</p>
                                        </div>
                                        {/* IP context */}
                                        <div className={cn('rounded-xl border p-4', l.actorIP.startsWith('10.') ? 'border-emerald-100 bg-emerald-50 dark:bg-emerald-900/10' : 'border-red-200 bg-red-50 dark:bg-red-900/10')}>
                                            <p className={cn('text-xs font-bold mb-2 flex items-center gap-1.5', l.actorIP.startsWith('10.') ? 'text-emerald-700' : 'text-red-700')}>
                                                <Globe size={13} />Network Origin
                                            </p>
                                            <div className="grid grid-cols-2 gap-3">
                                                {[
                                                    { k: 'IP Address', v: l.actorIP },
                                                    { k: 'Origin', v: l.actorIP.startsWith('10.') ? 'Internal Network' : 'External / Offshore' },
                                                    { k: 'Trust Level', v: l.actorIP.startsWith('10.') ? 'Trusted' : 'UNTRUSTED ⛔' },
                                                    { k: 'Geo', v: l.actorIP.startsWith('10.') ? 'Mumbai DC' : 'Unknown / Offshore' },
                                                ].map(m => (
                                                    <div key={m.k}>
                                                        <p className="text-[10px] text-slate-400">{m.k}</p>
                                                        <p className={cn('text-[11px] font-bold font-mono', !l.actorIP.startsWith('10.') && m.k === 'Trust Level' ? 'text-red-600' : 'text-slate-700 dark:text-slate-300')}>{m.v}</p>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                        {/* Compliance tags */}
                                        <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-100 dark:border-blue-900/30 rounded-xl p-4">
                                            <p className="text-xs font-bold text-blue-700 dark:text-blue-400 mb-3 flex items-center gap-1.5"><Shield size={13} /> Regulatory Frameworks</p>
                                            <div className="flex flex-wrap gap-1.5">
                                                {['RBI IT Framework 2021', 'PMLA 2002', 'IT Act 2000 S.43A', 'CERT-In Guidelines', 'Basel SRP Pillar 2'].map(tag => (
                                                    <span key={tag} className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-400">{tag}</span>
                                                ))}
                                            </div>
                                            <p className="text-[10px] text-slate-400 mt-2">Retained 7 years · Immutable log · WORM storage</p>
                                        </div>
                                    </div>
                                </div>
                            )}

                            {/* ── TECHNICAL DETAIL ── */}
                            {tab === 'Technical Detail' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Raw Event Payload (JSON)</p>
                                        <button onClick={handleCopy}
                                            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-slate-200 dark:border-neutral-700 text-xs text-slate-600 hover:bg-slate-50 transition-all">
                                            <Copy size={11} /> {copied ? 'Copied!' : 'Copy JSON'}
                                        </button>
                                    </div>
                                    <pre className="text-[11px] font-mono bg-neutral-950 text-emerald-400 p-5 rounded-xl overflow-x-auto leading-relaxed border border-neutral-800 shadow-inner">
                                        {rawJson}
                                    </pre>
                                    <div className="grid sm:grid-cols-3 gap-3">
                                        {[
                                            { l: 'Log Schema', v: 'v2.1.0 (CEF + JSON)' },
                                            { l: 'SIEM Ingestion', v: '156ms latency' },
                                            { l: 'Storage Tier', v: 'WORM / Hot Tier' },
                                            { l: 'Checksum', v: 'SHA-256 verified' },
                                            { l: 'Replicated', v: 'DR Site — Pune' },
                                            { l: 'Retention', v: '7 Years (RBI mandate)' },
                                        ].map(m => (
                                            <div key={m.l} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl p-3 border border-slate-100 dark:border-neutral-800">
                                                <p className="text-[10px] text-slate-400">{m.l}</p>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 mt-0.5">{m.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {/* ── CONTEXT & CHAIN ── */}
                            {tab === 'Context & Chain' && (
                                <div className="space-y-5">
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Session Context</p>
                                        <div className="grid sm:grid-cols-2 gap-3">
                                            {[
                                                { l: 'Session ID', v: l.sessionId },
                                                { l: 'Actor', v: l.actor },
                                                { l: 'Role', v: l.actorRole },
                                                { l: 'Source IP', v: l.actorIP },
                                                { l: 'Device', v: l.actorIP.startsWith('10.') ? 'Corporate Laptop — Windows 11' : 'Unknown Device' },
                                                { l: 'Browser', v: 'Chrome 132 / Secure' },
                                                { l: 'Auth Method', v: 'LDAP + 2FA (OTP)' },
                                                { l: 'Session Start', v: l.timestamp.split(' ')[0] + ' 09:00' },
                                            ].map(m => (
                                                <div key={m.l} className="flex justify-between gap-3 bg-slate-50 dark:bg-neutral-800/50 rounded-xl px-4 py-2.5 border border-slate-100 dark:border-neutral-800">
                                                    <span className="text-[11px] text-slate-400">{m.l}</span>
                                                    <span className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 text-right truncate max-w-[55%]">{m.v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Related Events — Same Actor / Category</p>
                                        {related.length === 0 ? (
                                            <p className="text-xs text-slate-400">No related events found for this session.</p>
                                        ) : (
                                            <div className="space-y-2">
                                                {related.map(rel => (
                                                    <div key={rel.id} onClick={() => onSelect(rel)}
                                                        className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/60 hover:shadow-sm transition-all cursor-pointer">
                                                        <div className={cn('w-1.5 h-1.5 rounded-full flex-shrink-0', SEV_CFG[rel.severity].dot)} />
                                                        <span className="text-[10px] font-mono text-slate-400 flex-shrink-0 w-32">{rel.timestamp.split(' ')[1]}</span>
                                                        <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex-shrink-0', SEV_CFG[rel.severity].badge)}>{rel.severity}</span>
                                                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate flex-1">{rel.action}</p>
                                                        <ChevronRight size={12} className="text-slate-400 flex-shrink-0" />
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}

                            {/* ── RESPONSE ACTIONS ── */}
                            {tab === 'Response Actions' && (
                                <div className="space-y-5">
                                    <div>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 mb-3">Recommended Response Actions</p>
                                        <div className="space-y-2">
                                            {actions.map((ac, i) => (
                                                <div key={i} className={cn('flex items-start gap-3 p-4 rounded-xl border',
                                                    ac.urgent ? 'border-red-200 bg-red-50 dark:bg-red-900/10 dark:border-red-900/30' : 'border-slate-100 dark:border-neutral-800 bg-slate-50 dark:bg-neutral-800/50')}>
                                                    <div className={cn('w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5', ac.urgent ? 'bg-red-100' : 'bg-slate-200 dark:bg-neutral-700')}>
                                                        {ac.urgent ? <AlertTriangle size={10} className="text-red-600" /> : <CheckCircle2 size={10} className="text-slate-500" />}
                                                    </div>
                                                    <p className="text-[11px] text-slate-700 dark:text-slate-300 leading-relaxed flex-1">{ac.a}</p>
                                                    {ac.urgent && <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full bg-red-100 text-red-700 flex-shrink-0">URGENT</span>}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <div className="grid sm:grid-cols-2 gap-3">
                                        {[
                                            { label: 'Escalate to CISO', icon: <Zap size={14} />, cls: 'bg-red-600 hover:bg-red-700 text-white', dis: l.severity === 'Info' },
                                            { label: 'Block Source IP', icon: <Lock size={14} />, cls: 'bg-rose-700 hover:bg-rose-800 text-white', dis: l.actorIP.startsWith('10.') },
                                            { label: 'Open Incident Ticket', icon: <AlertTriangle size={14} />, cls: 'bg-orange-600 hover:bg-orange-700 text-white', dis: false },
                                            { label: 'File STR with FIU-IND', icon: <FileText size={14} />, cls: 'bg-violet-600 hover:bg-violet-700 text-white', dis: l.category !== 'Transaction' && l.category !== 'Security' },
                                            { label: 'Mark Reviewed', icon: <CheckCircle2 size={14} />, cls: 'bg-emerald-600 hover:bg-emerald-700 text-white', dis: false },
                                            { label: 'Download Evidence', icon: <Download size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
                                            { label: 'Reassign Analyst', icon: <User size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
                                            { label: 'Notify Compliance Head', icon: <Send size={14} />, cls: 'border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50', dis: false },
                                        ].map((ac, i) => (
                                            <button key={i} disabled={ac.dis}
                                                className={cn('flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all disabled:opacity-40 disabled:cursor-not-allowed', ac.cls)}>
                                                {ac.icon} {ac.label}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="bg-blue-50 dark:bg-blue-900/10 border border-blue-200 dark:border-blue-900/30 rounded-xl p-4 text-xs text-blue-700 dark:text-blue-400">
                                        <Shield size={12} className="inline mr-1.5" />
                                        All response actions are logged in the immutable audit chain. Escalations require dual-officer authorisation per RBI IT Framework 2021.
                                    </div>
                                </div>
                            )}

                            {/* ── NOTES & FLAGS ── */}
                            {tab === 'Notes & Flags' && (
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between">
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Event Flags</p>
                                        <button onClick={() => setFlagged(f => !f)}
                                            className={cn('flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-all',
                                                flagged ? 'bg-orange-50 border-orange-200 text-orange-700' : 'bg-slate-50 border-slate-200 text-slate-600')}>
                                            <Flag size={11} /> {flagged ? 'Flagged — Click to Unflag' : 'Flag for Review'}
                                        </button>
                                    </div>
                                    <div className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4">
                                        <div className="grid grid-cols-2 gap-3 text-[11px]">
                                            {[
                                                { l: 'Flagged', v: flagged ? 'Yes' : 'No', ac: flagged ? 'text-orange-600 font-bold' : 'text-slate-400' },
                                                { l: 'Reviewed By', v: 'Pending' },
                                                { l: 'Escalated', v: l.severity === 'Critical' ? 'Yes — CISO' : 'No' },
                                                { l: 'Incident Ref', v: l.severity === 'Critical' ? `INC-2025-${l.id}` : 'None' },
                                            ].map(row => (
                                                <div key={row.l} className="flex justify-between gap-2">
                                                    <span className="text-slate-400">{row.l}</span>
                                                    <span className={cn('font-semibold text-slate-700 dark:text-slate-300', row.ac)}>{row.v}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Investigator Notes</p>
                                    <div className="space-y-2.5">
                                        {notes.map((n, i) => (
                                            <div key={i} className="bg-slate-50 dark:bg-neutral-800/50 rounded-xl border border-slate-100 dark:border-neutral-800 p-4 text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{n}</div>
                                        ))}
                                    </div>
                                    <textarea value={note} onChange={e => setNote(e.target.value)} rows={4}
                                        placeholder="Add investigator note..."
                                        className="w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40 resize-none" />
                                    <button onClick={() => { if (note.trim()) { setNotes(p => [...p, `[05 Mar 10:28] ${note}`]); setNote(''); } }} disabled={!note.trim()}
                                        className="flex items-center gap-2 px-4 py-2 text-xs font-bold rounded-xl text-white disabled:opacity-40"
                                        style={{ background: 'linear-gradient(135deg,#0f172a,#1e3a5f)' }}>
                                        <Send size={12} /> Save Note
                                    </button>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </motion.div>

            {/* Prev / Next */}
            <motion.div {...fd(0.18)} className="flex items-center justify-between gap-3">
                <button onClick={() => prev && onSelect(prev)} disabled={!prev}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    <ChevronLeft size={14} /> {prev ? prev.eventId : 'First'}
                </button>
                <button onClick={onBack} className="text-xs text-slate-400 hover:text-blue-600 transition-colors font-medium">↩ Back to Audit Log Register</button>
                <button onClick={() => next && onSelect(next)} disabled={!next}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-xs font-semibold text-slate-600 disabled:opacity-40 hover:bg-slate-50 transition-all">
                    {next ? next.eventId : 'Last'} <ChevronRight size={14} />
                </button>
            </motion.div>
        </div>
    );
}
