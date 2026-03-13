import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Settings, Building2, ChevronRight, Save, RefreshCw, Shield, Bell, Users, Globe,
    Lock, Eye, EyeOff, ToggleLeft, ToggleRight, CheckCircle2, AlertTriangle, Zap,
    Database, Wifi, Clock, Mail, Phone, MapPin, CreditCard, BarChart3, Activity,
    ArrowUpRight, ArrowDownRight, Sliders, KeyRound, Server, ShieldCheck
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, RadialBarChart, RadialBar,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell
} from 'recharts';

type Tab = 'general' | 'security' | 'notifications' | 'access' | 'integrations' | 'audit';

const fd = (d = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any },
});

const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-400/40 transition-all';
const labelCls = 'block text-[11px] font-semibold text-slate-600 dark:text-slate-400 mb-1.5 uppercase tracking-wide';

function Toggle({ on, onChange }: { on: boolean; onChange: () => void }) {
    return (
        <button onClick={onChange} className={cn('relative w-10 h-5 rounded-full transition-all duration-300 flex-shrink-0', on ? 'bg-indigo-600' : 'bg-slate-200 dark:bg-neutral-700')}>
            <span className={cn('absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-300', on ? 'left-5' : 'left-0.5')} />
        </button>
    );
}

function Card({ children, className }: { children: React.ReactNode; className?: string }) {
    return <div className={cn('bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5', className)}>{children}</div>;
}

const AUDIT_LOG = [
    { ts: '07 Mar 2025, 04:52', action: 'Security policy updated', user: 'Amit Shah', type: 'security', status: 'success' },
    { ts: '07 Mar 2025, 03:18', action: 'Email alerts enabled for HQ Mumbai', user: 'Priya Nair', type: 'notification', status: 'success' },
    { ts: '06 Mar 2025, 22:40', action: 'IP whitelist updated — added 15.206.xx.xx', user: 'Rohan Shah', type: 'access', status: 'warning' },
    { ts: '06 Mar 2025, 19:15', action: 'Failed 2FA login attempt (3x)', user: 'Unknown', type: 'security', status: 'error' },
    { ts: '06 Mar 2025, 16:30', action: 'API key rotated for Finacle integration', user: 'Arjun Menon', type: 'integration', status: 'success' },
    { ts: '06 Mar 2025, 14:10', action: 'Branch working hours modified', user: 'Sanjay Desai', type: 'general', status: 'success' },
    { ts: '06 Mar 2025, 11:55', action: 'ATM cash-low threshold changed to ₹2L', user: 'Amit Shah', type: 'general', status: 'success' },
    { ts: '05 Mar 2025, 09:22', action: 'New admin role assigned — Viral Mehta', user: 'Amit Shah', type: 'access', status: 'warning' },
];

const SYSTEM_HEALTH = [
    { name: 'Core Banking', val: 98, color: '#10b981' },
    { name: 'API Gateway', val: 94, color: '#6366f1' },
    { name: 'Notification Svc', val: 99, color: '#3b82f6' },
    { name: 'Auth Service', val: 97, color: '#f59e0b' },
];

const UPTIME_DATA = [
    { m: 'Sep', up: 99.1 }, { m: 'Oct', up: 98.7 }, { m: 'Nov', up: 99.4 },
    { m: 'Dec', up: 97.8 }, { m: 'Jan', up: 99.2 }, { m: 'Feb', up: 99.6 },
];

const CHANGE_DATA = [
    { d: 'Mon', changes: 4 }, { d: 'Tue', changes: 7 }, { d: 'Wed', changes: 3 },
    { d: 'Thu', changes: 9 }, { d: 'Fri', changes: 6 }, { d: 'Sat', changes: 1 },
];

const STATUS_COLORS: Record<string, string> = {
    success: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400',
    warning: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400',
    error: 'bg-rose-50 text-rose-700 dark:bg-rose-900/20 dark:text-rose-400',
};
const TYPE_DOTS: Record<string, string> = {
    security: 'bg-rose-500', notification: 'bg-sky-500',
    access: 'bg-amber-500', integration: 'bg-violet-500', general: 'bg-slate-400',
};

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function BranchSettings() {
    const [tab, setTab] = useState<Tab>('general');
    const [saved, setSaved] = useState(false);

    // General
    const [branchName, setBranchName] = useState('FinBank Network — HQ');
    const [branchCode, setBranchCode] = useState('FINB-HQ-001');
    const [timezone, setTimezone] = useState('Asia/Kolkata (IST +5:30)');
    const [currency, setCurrency] = useState('INR (₹)');
    const [language, setLanguage] = useState('English');
    const [openTime, setOpenTime] = useState('09:00');
    const [closeTime, setCloseTime] = useState('17:00');
    const [cashThreshold, setCashThreshold] = useState('200000');

    // Security
    const [twoFA, setTwoFA] = useState(true);
    const [sessionTimeout, setSessionTimeout] = useState(30);
    const [ipWhitelist, setIpWhitelist] = useState(true);
    const [auditLog, setAuditLog] = useState(true);
    const [encryptData, setEncryptData] = useState(true);
    const [branchLockdown, setBranchLockdown] = useState(false);
    const [loginAttempts, setLoginAttempts] = useState(5);

    // Notifications
    const [emailAlerts, setEmailAlerts] = useState(true);
    const [smsAlerts, setSmsAlerts] = useState(true);
    const [inAppNotif, setInAppNotif] = useState(true);
    const [lowCashAlert, setLowCashAlert] = useState(true);
    const [txnAlert, setTxnAlert] = useState(false);
    const [complianceAlert, setComplianceAlert] = useState(true);
    const [downtimeAlert, setDowntimeAlert] = useState(true);
    const [alertEmail, setAlertEmail] = useState('alerts@finbank.in');

    // Access
    const [selfService, setSelfService] = useState(true);
    const [remoteAccess, setRemoteAccess] = useState(false);
    const [apiAccess, setApiAccess] = useState(true);
    const [guestLobby, setGuestLobby] = useState(true);

    const TABS: { key: Tab; label: string; icon: React.ReactNode }[] = [
        { key: 'general', label: 'General', icon: <Settings size={13} /> },
        { key: 'security', label: 'Security', icon: <Shield size={13} /> },
        { key: 'notifications', label: 'Notifications', icon: <Bell size={13} /> },
        { key: 'access', label: 'Access Control', icon: <KeyRound size={13} /> },
        { key: 'integrations', label: 'Integrations', icon: <Server size={13} /> },
        { key: 'audit', label: 'Audit Log', icon: <Activity size={13} /> },
    ];

    const handleSave = () => { setSaved(true); setTimeout(() => setSaved(false), 3000); };

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Building2 size={11} /><span className="font-medium text-slate-500">Branch Management</span>
                        <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">Branch Settings</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}><Settings size={18} /></div>
                        Branch Settings
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">Configure network-wide branch policies, security, and integrations.
                        <span className="ml-2 text-[10px] bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">Admin Only</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap items-center">
                    <AnimatePresence>
                        {saved && (
                            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }}
                                className="flex items-center gap-1.5 px-3 py-2 text-xs font-bold rounded-xl bg-emerald-50 dark:bg-emerald-900/20 text-emerald-700 dark:text-emerald-400 border border-emerald-200 dark:border-emerald-900/40">
                                <CheckCircle2 size={12} />Saved!
                            </motion.div>
                        )}
                    </AnimatePresence>
                    <button onClick={() => { }} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm">
                        <RefreshCw size={12} />Reset
                    </button>
                    <button onClick={handleSave} className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md hover:shadow-lg transition-all" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                        <Save size={12} />Save Changes
                    </button>
                </div>
            </motion.div>

            {/* System Health KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'System Uptime', v: '99.6%', d: '+0.4pp', up: true, g: 'from-emerald-500 to-teal-600', i: <Activity size={14} /> },
                    { l: 'Active Sessions', v: '248', d: '+12 today', up: true, g: 'from-indigo-500 to-indigo-700', i: <Users size={14} /> },
                    { l: 'Config Changes', v: '37', d: 'This week', up: false, g: 'from-amber-500 to-orange-600', i: <Sliders size={14} /> },
                    { l: 'Security Score', v: '94/100', d: '+3 pts', up: true, g: 'from-rose-500 to-rose-700', i: <ShieldCheck size={14} /> },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(0.04 + i * 0.02)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.g)}>{k.i}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-amber-50 text-amber-600 dark:bg-amber-900/20')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />}{k.d}
                            </span>
                        </div>
                        <p className="text-lg font-black text-slate-800 dark:text-white">{k.v}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.l}</p>
                    </motion.div>
                ))}
            </div>

            {/* Charts Row */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Uptime Area */}
                <motion.div {...fd(0.12)}>
                    <Card>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">System Uptime</p>
                        <p className="text-[11px] text-slate-400 mb-3">6-month % — Sep to Feb 2025</p>
                        <div className="h-[150px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={UPTIME_DATA} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                    <defs><linearGradient id="gUp" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#10b981" stopOpacity={0.2} /><stop offset="95%" stopColor="#10b981" stopOpacity={0} /></linearGradient></defs>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[95, 100]} unit="%" />
                                    <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}%`, 'Uptime']} />
                                    <Area isAnimationActive dataKey="up" name="Uptime" stroke="#10b981" strokeWidth={2.5} fill="url(#gUp)" dot={{ fill: '#10b981', r: 3 }} />
                                </AreaChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </motion.div>

                {/* Config changes bar */}
                <motion.div {...fd(0.14)}>
                    <Card>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Config Changes</p>
                        <p className="text-[11px] text-slate-400 mb-3">Daily changes this week</p>
                        <div className="h-[150px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <BarChart data={CHANGE_DATA} margin={{ top: 5, right: 5, left: -24, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                    <Tooltip content={<ChartTip />} />
                                    <Bar isAnimationActive dataKey="changes" name="Changes" radius={[4, 4, 0, 0]} barSize={24}>
                                        {CHANGE_DATA.map((d, i) => <Cell key={i} fill={d.changes >= 8 ? '#ef4444' : d.changes >= 5 ? '#6366f1' : '#94a3b8'} />)}
                                    </Bar>
                                </BarChart>
                            </ResponsiveContainer>
                        </div>
                    </Card>
                </motion.div>

                {/* Service health */}
                <motion.div {...fd(0.16)}>
                    <Card>
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Service Health</p>
                        <p className="text-[11px] text-slate-400 mb-3">Real-time service status</p>
                        <div className="space-y-2.5">
                            {SYSTEM_HEALTH.map(s => (
                                <div key={s.name} className="flex items-center gap-3">
                                    <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: s.color }} />
                                    <span className="text-xs text-slate-600 dark:text-slate-400 flex-1">{s.name}</span>
                                    <div className="w-20 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                        <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${s.val}%` }} transition={{ duration: 0.8 }} style={{ background: s.color }} />
                                    </div>
                                    <span className="text-[10px] font-bold w-10 text-right" style={{ color: s.color }}>{s.val}%</span>
                                    <span className="text-[10px] font-bold text-emerald-500 bg-emerald-50 dark:bg-emerald-900/20 px-1.5 py-0.5 rounded-full">UP</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 pt-4 border-t border-slate-100 dark:border-neutral-800 flex items-center gap-2">
                            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                            <span className="text-[11px] text-slate-500">All systems operational</span>
                        </div>
                    </Card>
                </motion.div>
            </div>

            {/* Tabs + Content */}
            <motion.div {...fd(0.18)}>
                <div className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl mb-5 overflow-x-auto w-fit max-w-full">
                    {TABS.map(t => (
                        <button key={t.key} onClick={() => setTab(t.key)}
                            className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                                tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300')}>
                            {t.icon}{t.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {/* GENERAL */}
                    {tab === 'general' && (
                        <motion.div key="general" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="space-y-4">
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Building2 size={14} className="text-indigo-500" />Branch Identity</p>
                                    <div className="space-y-3">
                                        <div><label className={labelCls}>Branch Name</label><input className={inputCls} value={branchName} onChange={e => setBranchName(e.target.value)} /></div>
                                        <div><label className={labelCls}>Branch Code</label><input className={inputCls} value={branchCode} onChange={e => setBranchCode(e.target.value)} /></div>
                                        <div><label className={labelCls}>Currency</label>
                                            <select className={inputCls} value={currency} onChange={e => setCurrency(e.target.value)}>
                                                {['INR (₹)', 'USD ($)', 'EUR (€)', 'GBP (£)'].map(c => <option key={c}>{c}</option>)}
                                            </select>
                                        </div>
                                        <div><label className={labelCls}>Language</label>
                                            <select className={inputCls} value={language} onChange={e => setLanguage(e.target.value)}>
                                                {['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu'].map(l => <option key={l}>{l}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </Card>
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Clock size={14} className="text-amber-500" />Operating Hours</p>
                                    <div className="space-y-3">
                                        <div><label className={labelCls}>Timezone</label>
                                            <select className={inputCls} value={timezone} onChange={e => setTimezone(e.target.value)}>
                                                {['Asia/Kolkata (IST +5:30)', 'UTC (GMT +0)', 'America/New_York (EST -5)', 'Europe/London (GMT +0)'].map(t => <option key={t}>{t}</option>)}
                                            </select>
                                        </div>
                                        <div><label className={labelCls}>Opening Time</label><input type="time" className={inputCls} value={openTime} onChange={e => setOpenTime(e.target.value)} /></div>
                                        <div><label className={labelCls}>Closing Time</label><input type="time" className={inputCls} value={closeTime} onChange={e => setCloseTime(e.target.value)} /></div>
                                        <div>
                                            <label className={labelCls}>Working Days</label>
                                            <div className="flex flex-wrap gap-1.5 mt-1">
                                                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((d, i) => (
                                                    <button key={d} className={cn('w-9 h-9 rounded-xl text-[10px] font-bold transition-all border', i < 6 ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-400')}>{d}</button>
                                                ))}
                                            </div>
                                        </div>
                                    </div>
                                </Card>
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><CreditCard size={14} className="text-rose-500" />ATM & Cash Policy</p>
                                    <div className="space-y-3">
                                        <div>
                                            <label className={labelCls}>Low Cash Threshold (₹)</label>
                                            <input type="number" className={inputCls} value={cashThreshold} onChange={e => setCashThreshold(e.target.value)} />
                                            <p className="text-[10px] text-slate-400 mt-1">Alert triggers below this value per ATM</p>
                                        </div>
                                        <div><label className={labelCls}>Daily ATM Refill Limit (₹)</label><input type="number" className={inputCls} defaultValue="5000000" /></div>
                                        <div><label className={labelCls}>Max Withdrawal per Txn (₹)</label><input type="number" className={inputCls} defaultValue="20000" /></div>
                                        <div><label className={labelCls}>ATM Idle Timeout (min)</label>
                                            <select className={inputCls}>
                                                {['1 min', '2 min', '3 min', '5 min'].map(v => <option key={v}>{v}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </motion.div>
                    )}

                    {/* SECURITY */}
                    {tab === 'security' && (
                        <motion.div key="security" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Lock size={14} className="text-indigo-500" />Authentication</p>
                                    <div className="space-y-4">
                                        {[
                                            { l: 'Two-Factor Authentication (2FA)', d: 'Require OTP for all admin logins', v: twoFA, s: () => setTwoFA(p => !p) },
                                            { l: 'IP Whitelist', d: 'Allow access only from approved IPs', v: ipWhitelist, s: () => setIpWhitelist(p => !p) },
                                            { l: 'Audit Logging', d: 'Log all config changes and access events', v: auditLog, s: () => setAuditLog(p => !p) },
                                            { l: 'Data Encryption at Rest', d: 'AES-256 encryption for all branch data', v: encryptData, s: () => setEncryptData(p => !p) },
                                        ].map(r => (
                                            <div key={r.l} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                                <div className="min-w-0">
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.l}</p>
                                                    <p className="text-[10px] text-slate-400">{r.d}</p>
                                                </div>
                                                <Toggle on={r.v} onChange={r.s} />
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Shield size={14} className="text-rose-500" />Session & Lockdown</p>
                                    <div className="space-y-4">
                                        <div>
                                            <label className={labelCls}>Session Timeout (minutes)</label>
                                            <div className="flex items-center gap-3 mt-1">
                                                <input type="range" min={5} max={120} step={5} value={sessionTimeout} onChange={e => setSessionTimeout(+e.target.value)}
                                                    className="flex-1 accent-indigo-600" />
                                                <span className="text-sm font-black text-indigo-600 w-12 text-right">{sessionTimeout}m</span>
                                            </div>
                                        </div>
                                        <div>
                                            <label className={labelCls}>Max Login Attempts</label>
                                            <div className="flex gap-2 mt-1">
                                                {[3, 5, 10].map(n => (
                                                    <button key={n} onClick={() => setLoginAttempts(n)}
                                                        className={cn('flex-1 py-2 text-xs font-bold rounded-xl border transition-all', loginAttempts === n ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 bg-white dark:bg-neutral-800')}>{n}</button>
                                                ))}
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 flex items-center justify-between gap-3">
                                            <div>
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">Emergency Branch Lockdown</p>
                                                <p className="text-[10px] text-slate-400">Immediately suspend all branch access</p>
                                            </div>
                                            <Toggle on={branchLockdown} onChange={() => setBranchLockdown(p => !p)} />
                                        </div>
                                        {branchLockdown && (
                                            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
                                                className="p-3 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-200 dark:border-rose-900/40 flex items-center gap-2">
                                                <AlertTriangle size={14} className="text-rose-600 flex-shrink-0" />
                                                <p className="text-[11px] font-bold text-rose-700 dark:text-rose-400">⚠️ Lockdown is active. All staff are locked out.</p>
                                            </motion.div>
                                        )}
                                        <div>
                                            <label className={labelCls}>Password Policy</label>
                                            <select className={inputCls}>
                                                {['Strong (12+ chars, special)', 'Medium (8+ chars)', 'Custom'].map(v => <option key={v}>{v}</option>)}
                                            </select>
                                        </div>
                                    </div>
                                </Card>
                            </div>
                        </motion.div>
                    )}

                    {/* NOTIFICATIONS */}
                    {tab === 'notifications' && (
                        <motion.div key="notifications" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Bell size={14} className="text-indigo-500" />Alert Channels</p>
                                    <div className="space-y-3">
                                        {[
                                            { l: 'Email Alerts', d: 'Send alerts to configured email(s)', icon: <Mail size={12} />, v: emailAlerts, s: () => setEmailAlerts(p => !p) },
                                            { l: 'SMS Alerts', d: 'Send SMS for critical events', icon: <Phone size={12} />, v: smsAlerts, s: () => setSmsAlerts(p => !p) },
                                            { l: 'In-App Notifications', d: 'Show alerts in the dashboard', icon: <Bell size={12} />, v: inAppNotif, s: () => setInAppNotif(p => !p) },
                                        ].map(r => (
                                            <div key={r.l} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                                <div className="flex items-center gap-2.5 min-w-0">
                                                    <div className="w-7 h-7 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center shadow-sm text-indigo-500">{r.icon}</div>
                                                    <div>
                                                        <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.l}</p>
                                                        <p className="text-[10px] text-slate-400">{r.d}</p>
                                                    </div>
                                                </div>
                                                <Toggle on={r.v} onChange={r.s} />
                                            </div>
                                        ))}
                                        <div>
                                            <label className={labelCls}>Alert Email Address</label>
                                            <input type="email" className={inputCls} value={alertEmail} onChange={e => setAlertEmail(e.target.value)} />
                                        </div>
                                    </div>
                                </Card>
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Zap size={14} className="text-amber-500" />Alert Triggers</p>
                                    <div className="space-y-3">
                                        {[
                                            { l: 'Low Cash Alert', d: 'ATM cash falls below threshold', v: lowCashAlert, s: () => setLowCashAlert(p => !p) },
                                            { l: 'High-Value Transaction', d: 'Txn above ₹5 lakh triggers alert', v: txnAlert, s: () => setTxnAlert(p => !p) },
                                            { l: 'Compliance Deadline', d: 'Remind 7 days before due date', v: complianceAlert, s: () => setComplianceAlert(p => !p) },
                                            { l: 'Downtime / System Alert', d: 'Alert when any service goes down', v: downtimeAlert, s: () => setDowntimeAlert(p => !p) },
                                        ].map(r => (
                                            <div key={r.l} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.l}</p>
                                                    <p className="text-[10px] text-slate-400">{r.d}</p>
                                                </div>
                                                <Toggle on={r.v} onChange={r.s} />
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        </motion.div>
                    )}

                    {/* ACCESS CONTROL */}
                    {tab === 'access' && (
                        <motion.div key="access" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }} className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><KeyRound size={14} className="text-indigo-500" />Access Policies</p>
                                    <div className="space-y-3">
                                        {[
                                            { l: 'Self-Service Portal', d: 'Staff can view own records & apply leaves', v: selfService, s: () => setSelfService(p => !p) },
                                            { l: 'Remote Access', d: 'Allow dashboard access from outside network', v: remoteAccess, s: () => setRemoteAccess(p => !p) },
                                            { l: 'API Access', d: 'Enable external API integrations', v: apiAccess, s: () => setApiAccess(p => !p) },
                                            { l: 'Guest Lobby Mode', d: 'Public kiosk without login required', v: guestLobby, s: () => setGuestLobby(p => !p) },
                                        ].map(r => (
                                            <div key={r.l} className="flex items-center justify-between gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                                <div>
                                                    <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.l}</p>
                                                    <p className="text-[10px] text-slate-400">{r.d}</p>
                                                </div>
                                                <Toggle on={r.v} onChange={r.s} />
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                                <Card>
                                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-4 flex items-center gap-2"><Users size={14} className="text-emerald-500" />Role Permissions</p>
                                    <div className="space-y-2">
                                        {[
                                            { role: 'Super Admin', perms: ['All Permissions'], badge: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400' },
                                            { role: 'Branch Manager', perms: ['View & Edit Branch', 'Staff Management', 'Reports'], badge: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
                                            { role: 'Operations Head', perms: ['ATM Control', 'Txn Monitoring'], badge: 'bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400' },
                                            { role: 'Staff', perms: ['View Dashboards', 'Self Service'], badge: 'bg-slate-100 text-slate-700 dark:bg-neutral-800 dark:text-slate-400' },
                                        ].map(r => (
                                            <div key={r.role} className="p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                                <div className="flex items-center gap-2 mb-2">
                                                    <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full', r.badge)}>{r.role}</span>
                                                </div>
                                                <div className="flex flex-wrap gap-1">
                                                    {r.perms.map(p => <span key={p} className="text-[9px] bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-slate-500 px-2 py-0.5 rounded-full">{p}</span>)}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </Card>
                            </div>
                        </motion.div>
                    )}

                    {/* INTEGRATIONS */}
                    {tab === 'integrations' && (
                        <motion.div key="integrations" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    { name: 'Finacle CBS', desc: 'Core Banking System integration', status: 'connected', icon: <Database size={18} />, color: '#6366f1', env: 'Production', lastSync: '2 min ago' },
                                    { name: 'RBI Reporting API', desc: 'Automated regulatory data push', status: 'connected', icon: <Globe size={18} />, color: '#10b981', env: 'Production', lastSync: '1 hr ago' },
                                    { name: 'SMS Gateway (Twilio)', desc: 'Transactional alerts via SMS', status: 'connected', icon: <Phone size={18} />, color: '#3b82f6', env: 'Production', lastSync: '5 min ago' },
                                    { name: 'Email (SendGrid)', desc: 'Transactional & alert emails', status: 'connected', icon: <Mail size={18} />, color: '#f59e0b', env: 'Production', lastSync: '30 min ago' },
                                    { name: 'Razorpay PG', desc: 'Digital payment gateway', status: 'disconnected', icon: <CreditCard size={18} />, color: '#94a3b8', env: '—', lastSync: 'Never' },
                                    { name: 'SWIFT Network', desc: 'International wire transfers', status: 'pending', icon: <Wifi size={18} />, color: '#ec4899', env: 'Staging', lastSync: 'Pending' },
                                ].map((itg, i) => (
                                    <motion.div key={itg.name} {...fd(0.04 + i * 0.04)}>
                                        <Card className="flex flex-col gap-3 h-full">
                                            <div className="flex items-start justify-between">
                                                <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white flex-shrink-0 shadow-sm" style={{ background: `linear-gradient(135deg,${itg.color},${itg.color}99)` }}>{itg.icon}</div>
                                                <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full',
                                                    itg.status === 'connected' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                                                        itg.status === 'pending' ? 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' :
                                                            'bg-slate-100 text-slate-500 dark:bg-neutral-800 dark:text-neutral-400')}>
                                                    {itg.status === 'connected' ? '● Connected' : itg.status === 'pending' ? '◌ Pending' : '○ Off'}
                                                </span>
                                            </div>
                                            <div>
                                                <p className="text-sm font-bold text-slate-800 dark:text-white">{itg.name}</p>
                                                <p className="text-[11px] text-slate-500">{itg.desc}</p>
                                            </div>
                                            <div className="mt-auto pt-3 border-t border-slate-100 dark:border-neutral-800 grid grid-cols-2 gap-2">
                                                <div><p className="text-[9px] text-slate-400 uppercase">Environment</p><p className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{itg.env}</p></div>
                                                <div><p className="text-[9px] text-slate-400 uppercase">Last Sync</p><p className="text-[11px] font-bold text-slate-600 dark:text-slate-400">{itg.lastSync}</p></div>
                                            </div>
                                            <button className={cn('w-full py-2 text-xs font-bold rounded-xl border transition-all',
                                                itg.status === 'connected' ? 'border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50' : 'text-white hover:opacity-90')}
                                                style={itg.status !== 'connected' ? { background: `linear-gradient(135deg,${itg.color},${itg.color}bb)` } : {}}>
                                                {itg.status === 'connected' ? 'Manage' : itg.status === 'pending' ? 'Configure' : 'Connect'}
                                            </button>
                                        </Card>
                                    </motion.div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* AUDIT LOG */}
                    {tab === 'audit' && (
                        <motion.div key="audit" initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }} transition={{ duration: 0.22 }}>
                            <Card className="p-0">
                                <div className="flex items-center justify-between p-5 border-b border-slate-100 dark:border-neutral-800">
                                    <div>
                                        <p className="text-sm font-bold text-slate-800 dark:text-white">Configuration Audit Log</p>
                                        <p className="text-[11px] text-slate-400">All setting changes and security events</p>
                                    </div>
                                    <button className="flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm">
                                        <BarChart3 size={11} />Export CSV
                                    </button>
                                </div>
                                <div className="divide-y divide-slate-50 dark:divide-neutral-800/60">
                                    {AUDIT_LOG.map((log, i) => (
                                        <motion.div key={i} initial={{ opacity: 0, x: -8 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04 }}
                                            className="flex items-center gap-3 px-5 py-3.5 hover:bg-slate-50/60 dark:hover:bg-neutral-800/20 transition-colors">
                                            <div className={cn('w-2 h-2 rounded-full flex-shrink-0', TYPE_DOTS[log.type])} />
                                            <div className="flex-1 min-w-0">
                                                <p className="text-xs font-semibold text-slate-700 dark:text-slate-300">{log.action}</p>
                                                <p className="text-[10px] text-slate-400">By: <span className="font-semibold">{log.user}</span> · {log.ts}</p>
                                            </div>
                                            <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0', STATUS_COLORS[log.status])}>
                                                {log.status.charAt(0).toUpperCase() + log.status.slice(1)}
                                            </span>
                                        </motion.div>
                                    ))}
                                </div>
                                <div className="p-4 border-t border-slate-100 dark:border-neutral-800 flex justify-between items-center">
                                    <p className="text-[11px] text-slate-400">Showing 8 of 248 entries</p>
                                    <button className="text-xs font-bold text-indigo-600 hover:underline">View All Logs →</button>
                                </div>
                            </Card>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div>
    );
}
