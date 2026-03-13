import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Bell, AlertCircle, ShieldAlert, CheckCircle2,
    Info, Search, Sliders, ArrowUpRight, ArrowDownRight,
    MessageSquare, Smartphone, Mail, Globe, Check,
    Clock, RefreshCw, BarChart2, PieChart as PieIcon
} from 'lucide-react';
import {
    AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip,
    ResponsiveContainer, BarChart, Bar, PieChart, Pie, Cell
} from 'recharts';
import NotificationDetailView from './NotificationDetailView';

/* ─── Types ─── */
type NotifType = 'Alert' | 'Warning' | 'Info' | 'Success';
type NotifCategory = 'System' | 'Security' | 'Customer' | 'Transaction' | 'Compliance';

export interface NotificationD {
    id: string;
    title: string;
    message: string;
    type: NotifType;
    category: NotifCategory;
    timestamp: string;
    read: boolean;
    channel: ('Email' | 'SMS' | 'Push')[];
}

/* ─── Static Data ─── */
const NOTIFS: NotificationD[] = [
    { id: 'N101', title: 'Multiple Failed Logins', message: 'User ID: 89432 failed login 5 times in 2 minutes.', type: 'Alert', category: 'Security', timestamp: '2 mins ago', read: false, channel: ['Email', 'Push'] },
    { id: 'N102', title: 'High-Value Transaction', message: 'Transfer of $1.5M initiated from Corporate Account #8892.', type: 'Info', category: 'Transaction', timestamp: '15 mins ago', read: false, channel: ['Push'] },
    { id: 'N103', title: 'System Batch Complete', message: 'End-of-day reconciliation batch completed successfully.', type: 'Success', category: 'System', timestamp: '1 hour ago', read: true, channel: ['Email'] },
    { id: 'N104', title: 'API Rate Limit Warning', message: 'Payment gateway API nearing 90% of hourly limit.', type: 'Warning', category: 'System', timestamp: '2 hours ago', read: false, channel: ['SMS', 'Push'] },
    { id: 'N105', title: 'KYC Document Expiring', message: 'Customer ID: 4190 KYC documentation expires in 7 days.', type: 'Warning', category: 'Compliance', timestamp: '3 hours ago', read: true, channel: ['Email', 'SMS'] },
    { id: 'N106', title: 'New Device Login', message: 'New mobile device registered for Customer #1092.', type: 'Info', category: 'Customer', timestamp: '5 hours ago', read: true, channel: ['Push'] },
    { id: 'N107', title: 'Suspicious Wire Transfer', message: 'Wire transfer flagged by AML rules. Needs manual review.', type: 'Alert', category: 'Security', timestamp: '1 day ago', read: false, channel: ['Email', 'SMS', 'Push'] },
    { id: 'N108', title: 'Database Backup', message: 'Weekly automated database backup successful.', type: 'Success', category: 'System', timestamp: '1 day ago', read: true, channel: ['Email'] },
];

const TRAFFIC_DATA = [
    { time: '00:00', sent: 120, failed: 5 }, { time: '04:00', sent: 80, failed: 2 },
    { time: '08:00', sent: 450, failed: 12 }, { time: '12:00', sent: 680, failed: 8 },
    { time: '16:00', sent: 540, failed: 6 }, { time: '20:00', sent: 210, failed: 3 },
    { time: '23:59', sent: 150, failed: 1 },
];

const CATEGORY_DIST = [
    { name: 'System', value: 45, fill: '#3b82f6' },
    { name: 'Security', value: 25, fill: '#ef4444' },
    { name: 'Transaction', value: 20, fill: '#f59e0b' },
    { name: 'Compliance', value: 10, fill: '#8b5cf6' },
];

const TYPE_CFG: Record<NotifType, { icon: any; cls: string; bg: string }> = {
    Alert: { icon: ShieldAlert, cls: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20 border-rose-100 dark:border-rose-900/50' },
    Warning: { icon: AlertCircle, cls: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20 border-amber-100 dark:border-amber-900/50' },
    Info: { icon: Info, cls: 'text-blue-600 dark:text-blue-400', bg: 'bg-blue-50 dark:bg-blue-900/20 border-blue-100 dark:border-blue-900/50' },
    Success: { icon: CheckCircle2, cls: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20 border-emerald-100 dark:border-emerald-900/50' },
};

const CH_ICONS: Record<string, any> = {
    Email: Mail, SMS: MessageSquare, Push: Smartphone
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

export default function AllNotifications() {
    const [search, setSearch] = useState('');
    const [filter, setFilter] = useState<'All' | 'Unread' | NotifType>('All');
    const [notifs, setNotifs] = useState(NOTIFS);

    // Page routing state
    const [pageView, setPageView] = useState<'list' | 'detail'>('list');
    const [selectedNotif, setSelectedNotif] = useState<NotificationD | null>(null);

    const handleViewDetail = (notif: NotificationD) => {
        if (!notif.read) markAsRead(notif.id);
        setSelectedNotif(notif);
        setPageView('detail');
    };

    const filtered = useMemo(() => notifs.filter(n => {
        const matchQ = !search || n.title.toLowerCase().includes(search.toLowerCase()) || n.message.toLowerCase().includes(search.toLowerCase());
        const matchF = filter === 'All' ? true : filter === 'Unread' ? !n.read : n.type === filter;
        return matchQ && matchF;
    }), [search, filter, notifs]);

    const markAsRead = (id: string) => setNotifs(p => p.map(n => n.id === id ? { ...n, read: true } : n));
    const markAllRead = () => setNotifs(p => p.map(n => ({ ...n, read: true })));

    const kpis = [
        { l: 'Total Notifications', v: '24,592', delta: '+15% vs yesterday', up: true, grad: 'from-blue-600 to-indigo-700', icon: <Bell size={14} /> },
        { l: 'Delivery Rate', v: '99.8%', delta: 'Optimal', up: true, grad: 'from-emerald-500 to-teal-600', icon: <CheckCircle2 size={14} /> },
        { l: 'Critical Alerts', v: '142', delta: 'Requires action', up: false, grad: 'from-rose-500 to-red-700', icon: <ShieldAlert size={14} /> },
        { l: 'Unread Items', v: notifs.filter(n => !n.read).length.toString(), delta: 'In inbox', up: false, grad: 'from-amber-500 to-orange-600', icon: <Mail size={14} /> },
    ];

    if (pageView === 'detail' && selectedNotif) {
        return (
            <NotificationDetailView
                notification={selectedNotif}
                onBack={() => {
                    setPageView('list');
                    setSelectedNotif(null);
                }}
            />
        );
    }

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Globe size={11} />
                        <span className="font-medium text-slate-500">Notifications &amp; Alerts</span>
                        <span className="text-slate-300">/</span>
                        <span className="font-semibold text-slate-700 dark:text-slate-300">All Notifications</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg"
                            style={{ background: 'linear-gradient(135deg,#3b82f6,#2563eb)' }}>
                            <Bell size={18} />
                        </div>
                        Central Notification Hub
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        Monitor all system, security, and customer alerts sent across the banking platform.
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }} onClick={markAllRead}
                        className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-900 transition-all">
                        <Check size={13} /> Mark All as Read
                    </motion.button>
                </div>
            </motion.div>

            {/* KPI Row */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                {kpis.map((k, i) => (
                    <motion.div key={k.l} {...fd(0.05 + i * 0.05)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-5">
                        <div className="flex items-center justify-between mb-4">
                            <div className={cn('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-2 py-1 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400' : 'bg-rose-50 text-rose-600 dark:bg-rose-900/20 dark:text-rose-400')}>
                                {k.up ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />} {k.delta}
                            </span>
                        </div>
                        <p className="text-2xl font-black text-slate-800 dark:text-white leading-tight">{k.v}</p>
                        <p className="text-xs text-slate-400 uppercase tracking-wide mt-1 font-semibold">{k.l}</p>
                    </motion.div>
                ))}
            </div>

            {/* Analytics Grid */}
            <motion.div {...fd(0.15)} className="grid lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <div className="flex items-center justify-between mb-6">
                        <div>
                            <p className="text-sm font-bold text-slate-800 dark:text-white">Notification Traffic (24h)</p>
                            <p className="text-[11px] text-slate-400">Total volume of messages processed and dispatched.</p>
                        </div>
                        <div className="flex gap-4">
                            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full border border-blue-500 bg-blue-100" /><span className="text-[10px] text-slate-400">Total Sent</span></div>
                            <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full border border-rose-500 bg-rose-100" /><span className="text-[10px] text-slate-400">Failed</span></div>
                        </div>
                    </div>
                    <div className="h-[240px]">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <AreaChart data={TRAFFIC_DATA} margin={{ top: 5, right: 5, left: -20, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="cSent" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                    <linearGradient id="cFailed" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.2} />
                                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="time" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <RechartsTooltip content={<Tip />} />
                                <Area dataKey="sent" name="Sent" stroke="#3b82f6" strokeWidth={2} fill="url(#cSent)" />
                                <Area dataKey="failed" name="Failed" stroke="#ef4444" strokeWidth={2} fill="url(#cFailed)" />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </div>

                <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex flex-col">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Category Breakdown</p>
                    <p className="text-[11px] text-slate-400 mb-6">Distribution of alerts by functional category.</p>

                    <div className="h-[180px] w-full mb-6">
                        <ResponsiveContainer width="100%" height="100%" minWidth={0} minHeight={0}>
                            <PieChart>
                                <Pie data={CATEGORY_DIST} cx="50%" cy="50%" innerRadius={50} outerRadius={80} paddingAngle={2} dataKey="value">
                                    {CATEGORY_DIST.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                </Pie>
                                <RechartsTooltip content={<Tip />} />
                            </PieChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="mt-auto grid grid-cols-2 gap-3">
                        {CATEGORY_DIST.map(c => (
                            <div key={c.name} className="flex items-center gap-2 text-xs">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ backgroundColor: c.fill }} />
                                <span className="font-semibold text-slate-600 dark:text-slate-300 truncate">{c.name}</span>
                                <span className="ml-auto text-slate-400">{c.value}%</span>
                            </div>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Kanban Notification Board */}
            <motion.div {...fd(0.2)}>
                <div className="flex flex-wrap items-center justify-between mb-4 gap-4">
                    <h3 className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2">
                        <Clock size={16} className="text-blue-500" /> Recent Activity Board
                    </h3>
                    <div className="flex flex-wrap items-center gap-3">
                        <div className="relative">
                            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                            <input value={search} onChange={e => setSearch(e.target.value)}
                                placeholder="Search messages..."
                                className="pl-9 pr-4 py-1.5 text-xs rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 w-56" />
                        </div>
                        <select value={filter} onChange={e => setFilter(e.target.value as any)}
                            className="text-xs px-3 py-1.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 focus:outline-none focus:ring-2 focus:ring-blue-500/40 font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                            <option value="All">All Types</option>
                            <option value="Unread">Unread Only</option>
                            <option value="Alert">Alerts</option>
                            <option value="Warning">Warnings</option>
                            <option value="Info">Information</option>
                            <option value="Success">Success</option>
                        </select>
                    </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
                    {(['Alert', 'Warning', 'Info', 'Success'] as NotifType[]).map(colType => {
                        // Filter out columns if explicitly filtered by type
                        if (filter !== 'All' && filter !== 'Unread' && filter !== colType) return null;

                        const colItems = filtered.filter(n => n.type === colType);
                        const conf = TYPE_CFG[colType];
                        const ColIcon = conf.icon;

                        return (
                            <div key={colType} className="bg-slate-50/70 dark:bg-neutral-900/40 rounded-2xl border border-slate-100 dark:border-neutral-800 p-4 shrink-0 flex flex-col h-[550px]">
                                <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200 dark:border-neutral-800/80">
                                    <div className={cn("w-6 h-6 rounded-md flex items-center justify-center", conf.bg)}>
                                        <ColIcon size={12} className={conf.cls} />
                                    </div>
                                    <h4 className="text-xs font-bold text-slate-700 dark:text-slate-200 uppercase tracking-wider">{colType}</h4>
                                    <span className="ml-auto bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-500 font-bold px-2 py-0.5 rounded-full text-[10px] shadow-sm">
                                        {colItems.length}
                                    </span>
                                </div>
                                <div className="flex-1 overflow-y-auto pr-1 space-y-3 [&::-webkit-scrollbar]:w-1 [&::-webkit-scrollbar-track]:bg-transparent [&::-webkit-scrollbar-thumb]:bg-slate-300 dark:[&::-webkit-scrollbar-thumb]:bg-neutral-700">
                                    <AnimatePresence mode="popLayout">
                                        {colItems.map((n, i) => (
                                            <motion.div key={n.id} layout initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} transition={{ duration: 0.2 }}
                                                onClick={() => handleViewDetail(n)}
                                                className={cn("p-4 rounded-xl border bg-white dark:bg-neutral-800/80 shadow-sm relative group cursor-pointer hover:shadow-md transition-all",
                                                    !n.read ? "border-blue-300 dark:border-blue-700" : "border-slate-100 dark:border-neutral-700",
                                                    !n.read ? "bg-blue-50/20 dark:bg-blue-900/10" : "")}>

                                                {!n.read && <div className="absolute left-0 top-4 bottom-4 w-1 bg-blue-500 rounded-r-md" />}

                                                <div className="flex items-start justify-between mb-2 gap-2">
                                                    <span className="text-[10px] font-semibold text-slate-400 whitespace-nowrap">{n.timestamp}</span>
                                                    {!n.read && (
                                                        <button onClick={(e) => { e.stopPropagation(); markAsRead(n.id); }} title="Mark as Read"
                                                            className="w-5 h-5 rounded-md bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-400 hover:text-blue-600 hover:border-blue-200 shadow-sm opacity-0 group-hover:opacity-100 transition-all">
                                                            <Check size={10} />
                                                        </button>
                                                    )}
                                                </div>

                                                <h4 className={cn("text-xs font-bold leading-snug mb-1.5 line-clamp-2", !n.read ? "text-slate-900 dark:text-white" : "text-slate-700 dark:text-slate-300")}>{n.title}</h4>

                                                <p className={cn("text-[10px] leading-relaxed mb-3 line-clamp-3", !n.read ? "text-slate-600 dark:text-slate-300 font-medium" : "text-slate-500 dark:text-slate-500")}>
                                                    {n.message}
                                                </p>

                                                <div className="flex items-center justify-between pt-3 border-t border-slate-100 dark:border-neutral-800/80">
                                                    <span className="text-[9px] font-bold text-slate-500 bg-slate-100 dark:bg-neutral-700/50 px-1.5 py-0.5 rounded uppercase tracking-wider truncate max-w-[80px]">
                                                        {n.category}
                                                    </span>
                                                    <div className="flex items-center gap-1.5">
                                                        {n.channel.map(ch => {
                                                            const ChIco = CH_ICONS[ch];
                                                            return <ChIco key={ch} size={11} className="text-slate-400" title={ch} />;
                                                        })}
                                                    </div>
                                                </div>
                                            </motion.div>
                                        ))}
                                        {colItems.length === 0 && (
                                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="py-10 flex flex-col items-center justify-center opacity-40">
                                                <div className={cn("w-10 h-10 rounded-full flex items-center justify-center mb-2", conf.bg)}>
                                                    <CheckCircle2 size={16} className={conf.cls} />
                                                </div>
                                                <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest">All Clear</p>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </motion.div>
        </div>
    );
}
