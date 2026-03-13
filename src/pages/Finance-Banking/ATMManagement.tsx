import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    CreditCard, Building2, MapPin, ChevronRight, ChevronLeft, AlertTriangle,
    Wifi, WifiOff, RefreshCw, Download, Search,
    Activity, Zap, Shield, TrendingUp, ArrowUpRight,
    ArrowDownRight, BarChart3, Bell, Wrench, Eye
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line, PieChart, Pie, Cell,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer
} from 'recharts';
import ATMDetailPage, { type ATMFull } from './ATMDetailPage';

type ATMStatus = 'online' | 'offline' | 'maintenance' | 'low-cash';

interface ATM {
    id: string; branchId: string; branchName: string; city: string; region: string;
    location: string; model: string; status: ATMStatus;
    cashLevel: number; dailyTx: number; weeklyTx: number;
    lastRefill: string; nextRefill: string; uptime: number;
    errorCode: string | null; lastMaintenance: string; installedYear: number;
}

const ATMS: ATM[] = [
    { id: 'ATM-001', branchId: 'BR-001', branchName: 'Head Office â€“ Main', city: 'Mumbai', region: 'West', location: 'Ground Floor Lobby', model: 'NCR SelfServ 90', status: 'online', cashLevel: 86, dailyTx: 312, weeklyTx: 2184, lastRefill: '2025-02-04', nextRefill: '2025-02-11', uptime: 99.4, errorCode: null, lastMaintenance: '2025-01-18', installedYear: 2019 },
    { id: 'ATM-002', branchId: 'BR-001', branchName: 'Head Office â€“ Main', city: 'Mumbai', region: 'West', location: 'Lobby (Exterior)', model: 'Diebold DN 200', status: 'online', cashLevel: 72, dailyTx: 284, weeklyTx: 1988, lastRefill: '2025-02-02', nextRefill: '2025-02-09', uptime: 98.8, errorCode: null, lastMaintenance: '2025-01-20', installedYear: 2020 },
    { id: 'ATM-003', branchId: 'BR-001', branchName: 'Head Office â€“ Main', city: 'Mumbai', region: 'West', location: 'Parking Level B1', model: 'NCR SelfServ 87', status: 'low-cash', cashLevel: 18, dailyTx: 198, weeklyTx: 1386, lastRefill: '2025-01-28', nextRefill: '2025-02-07', uptime: 97.1, errorCode: 'LOW_CASH_001', lastMaintenance: '2025-01-10', installedYear: 2018 },
    { id: 'ATM-004', branchId: 'BR-002', branchName: 'Connaught Place', city: 'New Delhi', region: 'North', location: 'Branch Entrance', model: 'NCR SelfServ 90', status: 'online', cashLevel: 91, dailyTx: 274, weeklyTx: 1918, lastRefill: '2025-02-05', nextRefill: '2025-02-12', uptime: 99.1, errorCode: null, lastMaintenance: '2025-01-22', installedYear: 2021 },
    { id: 'ATM-005', branchId: 'BR-002', branchName: 'Connaught Place', city: 'New Delhi', region: 'North', location: 'Mall Kiosk â€“ CP Metropolitan', model: 'Diebold DN 200', status: 'online', cashLevel: 63, dailyTx: 226, weeklyTx: 1582, lastRefill: '2025-02-03', nextRefill: '2025-02-10', uptime: 98.2, errorCode: null, lastMaintenance: '2025-01-15', installedYear: 2022 },
    { id: 'ATM-006', branchId: 'BR-005', branchName: 'Banjara Hills', city: 'Hyderabad', region: 'South', location: 'Branch Lobby', model: 'GRG H22N', status: 'offline', cashLevel: 0, dailyTx: 0, weeklyTx: 742, lastRefill: '2025-01-30', nextRefill: '2025-02-07', uptime: 71.2, errorCode: 'CARD_JAM_004', lastMaintenance: '2025-01-05', installedYear: 2017 },
    { id: 'ATM-007', branchId: 'BR-003', branchName: 'Koramangala', city: 'Bengaluru', region: 'South', location: 'Street Kiosk', model: 'NCR SelfServ 87', status: 'online', cashLevel: 54, dailyTx: 248, weeklyTx: 1736, lastRefill: '2025-02-01', nextRefill: '2025-02-08', uptime: 96.8, errorCode: null, lastMaintenance: '2025-01-12', installedYear: 2019 },
    { id: 'ATM-008', branchId: 'BR-003', branchName: 'Koramangala', city: 'Bengaluru', region: 'South', location: 'Lobby', model: 'Fujitsu F53', status: 'maintenance', cashLevel: 0, dailyTx: 0, weeklyTx: 984, lastRefill: '2025-01-24', nextRefill: '2025-02-08', uptime: 82.4, errorCode: 'MAINT_SCH_002', lastMaintenance: '2025-02-06', installedYear: 2016 },
    { id: 'ATM-009', branchId: 'BR-008', branchName: 'Airport Road', city: 'Pune', region: 'West', location: 'Branch Lobby', model: 'NCR SelfServ 90', status: 'online', cashLevel: 79, dailyTx: 196, weeklyTx: 1372, lastRefill: '2025-02-03', nextRefill: '2025-02-10', uptime: 98.6, errorCode: null, lastMaintenance: '2025-01-28', installedYear: 2022 },
    { id: 'ATM-010', branchId: 'BR-007', branchName: 'Alwarpet', city: 'Chennai', region: 'South', location: 'Branch Entrance', model: 'GRG H22N', status: 'low-cash', cashLevel: 12, dailyTx: 142, weeklyTx: 994, lastRefill: '2025-01-26', nextRefill: '2025-02-06', uptime: 88.3, errorCode: 'LOW_CASH_001', lastMaintenance: '2025-01-08', installedYear: 2018 },
    { id: 'ATM-011', branchId: 'BR-004', branchName: 'Salt Lake', city: 'Kolkata', region: 'East', location: 'Lobby', model: 'Diebold DN 200', status: 'online', cashLevel: 68, dailyTx: 218, weeklyTx: 1526, lastRefill: '2025-02-02', nextRefill: '2025-02-09', uptime: 95.4, errorCode: null, lastMaintenance: '2025-01-14', installedYear: 2020 },
    { id: 'ATM-012', branchId: 'BR-009', branchName: 'Jubilee Hills', city: 'Hyderabad', region: 'South', location: 'Street Kiosk', model: 'GRG H22N', status: 'offline', cashLevel: 0, dailyTx: 0, weeklyTx: 612, lastRefill: '2025-01-22', nextRefill: '2025-02-05', uptime: 64.1, errorCode: 'NETWORK_ERR_007', lastMaintenance: '2024-12-20', installedYear: 2016 },
];

const DAILY_TX = [
    { day: 'Mon', tx: 2420, cash: 8200000 },
    { day: 'Tue', tx: 2680, cash: 9100000 },
    { day: 'Wed', tx: 2980, cash: 10200000 },
    { day: 'Thu', tx: 2540, cash: 8600000 },
    { day: 'Fri', tx: 3280, cash: 11000000 },
    { day: 'Sat', tx: 3640, cash: 12400000 },
    { day: 'Sun', tx: 2890, cash: 9800000 },
];

const UPTIME_TREND = [
    { m: 'Sep', avg: 91.2 }, { m: 'Oct', avg: 92.8 }, { m: 'Nov', avg: 93.4 },
    { m: 'Dec', avg: 94.1 }, { m: 'Jan', avg: 95.2 }, { m: 'Feb', avg: 93.8 },
];

const REGION_ATM = [
    { region: 'West', total: 5, online: 4, color: '#6366f1' },
    { region: 'South', total: 4, online: 2, color: '#10b981' },
    { region: 'North', total: 2, online: 2, color: '#f59e0b' },
    { region: 'East', total: 1, online: 1, color: '#3b82f6' },
];

const STATUS_CFG: Record<ATMStatus, { label: string; dot: string; badge: string; bg: string }> = {
    online: { label: 'Online', dot: 'bg-emerald-500', badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/10 border-emerald-200 dark:border-emerald-900/30' },
    offline: { label: 'Offline', dot: 'bg-rose-500 animate-pulse', badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/10 border-rose-200 dark:border-rose-900/30' },
    maintenance: { label: 'Maintenance', dot: 'bg-indigo-500 animate-pulse', badge: 'bg-indigo-50 text-indigo-700 ring-1 ring-indigo-200 dark:bg-indigo-900/20 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/10 border-indigo-200 dark:border-indigo-900/30' },
    'low-cash': { label: 'Low Cash', dot: 'bg-amber-500 animate-pulse', badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/10 border-amber-200 dark:border-amber-900/30' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const ChartTip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl shadow-xl px-3 py-2 text-xs">
            <p className="font-bold text-slate-500 mb-1">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex gap-1.5 items-center mt-0.5">
                    <div className="w-1.5 h-1.5 rounded-full" style={{ background: p.fill ?? p.stroke ?? '#888' }} />
                    <span className="text-slate-400">{p.name}:</span>
                    <span className="font-bold text-slate-700 dark:text-slate-200">{p.value}</span>
                </div>
            ))}
        </div>
    );
};

function CashBar({ level }: { level: number }) {
    const color = level > 50 ? '#10b981' : level > 20 ? '#f59e0b' : '#ef4444';
    return (
        <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                <motion.div className="h-full rounded-full" initial={{ width: 0 }}
                    animate={{ width: `${level}%` }} transition={{ duration: 0.8 }}
                    style={{ background: color }} />
            </div>
            <span className="text-[10px] font-bold w-7 text-right" style={{ color }}>{level}%</span>
        </div>
    );
}

const PAGE_SIZE = 6;

export default function ATMManagement() {
    const [statusFilter, setStatusFilter] = useState<ATMStatus | 'all'>('all');
    const [search, setSearch] = useState('');
    const [selectedATM, setSelectedATM] = useState<ATMFull | null>(null);
    const [page, setPage] = useState(1);

    const online = ATMS.filter(a => a.status === 'online').length;
    const offline = ATMS.filter(a => a.status === 'offline').length;
    const maintenance = ATMS.filter(a => a.status === 'maintenance').length;
    const lowCash = ATMS.filter(a => a.status === 'low-cash').length;
    const avgUptime = (ATMS.reduce((s, a) => s + a.uptime, 0) / ATMS.length).toFixed(1);
    const totalDailyTx = ATMS.reduce((s, a) => s + a.dailyTx, 0).toLocaleString('en-IN');

    const filtered = ATMS.filter(a =>
        (statusFilter === 'all' || a.status === statusFilter) &&
        (!search || a.id.toLowerCase().includes(search.toLowerCase()) ||
            a.branchName.toLowerCase().includes(search.toLowerCase()) ||
            a.city.toLowerCase().includes(search.toLowerCase()))
    );

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    const handleFilter = (v: ATMStatus | 'all') => { setStatusFilter(v); setPage(1); };
    const handleSearch = (v: string) => { setSearch(v); setPage(1); };

    const pieData = [
        { name: 'Online', value: online, color: '#10b981' },
        { name: 'Offline', value: offline, color: '#ef4444' },
        { name: 'Maintenance', value: maintenance, color: '#6366f1' },
        { name: 'Low Cash', value: lowCash, color: '#f59e0b' },
    ];

    // â”€â”€ Early return AFTER all hooks â”€â”€
    if (selectedATM) return <ATMDetailPage atm={selectedATM} onBack={() => setSelectedATM(null)} />;

    return (
        <div className="space-y-6 pb-12">
            {/* â”€â”€ Header â”€â”€ */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                        <Building2 size={11} /><span className="font-medium text-slate-500">Branch Management</span>
                        <ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">ATM Management</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                            <CreditCard size={18} />
                        </div>
                        ATM Management
                    </h1>
                    <p className="text-xs text-slate-400 mt-1">
                        <span className="font-semibold text-emerald-600">{online} online</span> Â·
                        <span className="text-rose-500 font-semibold"> {offline} offline</span> Â·
                        <span className="text-amber-500 font-semibold"> {lowCash} low cash</span>
                        <span className="ml-2 text-[10px] bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">Live Â· {new Date().toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</span>
                    </p>
                </div>
                <div className="flex gap-2 flex-wrap items-center">
                    {[{ l: 'Export', i: <Download size={12} /> }, { l: 'Refresh', i: <RefreshCw size={12} /> }].map(b => (
                        <motion.button key={b.l} whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                            className="flex items-center gap-1.5 px-3.5 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm transition-all">
                            {b.i} {b.l}
                        </motion.button>
                    ))}
                    <motion.button whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.97 }}
                        className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                        <Wrench size={12} /> Schedule Maintenance
                    </motion.button>
                </div>
            </motion.div>

            {/* â”€â”€ KPI Cards â”€â”€ */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { label: 'Total ATMs', value: ATMS.length.toString(), delta: '+2 this FY', up: true, grad: 'from-indigo-500 to-indigo-700', icon: <CreditCard size={14} /> },
                    { label: 'Online', value: online.toString(), delta: `${((online / ATMS.length) * 100).toFixed(0)}% active`, up: true, grad: 'from-emerald-500 to-teal-600', icon: <Wifi size={14} /> },
                    { label: 'Offline', value: offline.toString(), delta: 'Immediate action', up: false, grad: 'from-rose-500 to-red-600', icon: <WifiOff size={14} /> },
                    { label: 'Low Cash', value: lowCash.toString(), delta: 'Refill needed', up: false, grad: 'from-amber-500 to-orange-600', icon: <AlertTriangle size={14} /> },
                    { label: 'Avg Uptime', value: `${avgUptime}%`, delta: 'â†‘ +1.2pp MoM', up: true, grad: 'from-sky-500 to-blue-600', icon: <Activity size={14} /> },
                    { label: 'Daily Txns', value: totalDailyTx, delta: '+8.4% vs last week', up: true, grad: 'from-violet-500 to-purple-600', icon: <BarChart3 size={14} /> },
                ].map((k, i) => (
                    <motion.div key={k.label} {...fd(0.04 + i * 0.028)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all duration-300 p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.grad)}>{k.icon}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5',
                                k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
                                {k.up ? <ArrowUpRight size={8} /> : <ArrowDownRight size={8} />}{k.delta}
                            </span>
                        </div>
                        <p className="text-lg font-black text-slate-800 dark:text-white">{k.value}</p>
                        <p className="text-[10px] text-slate-400 uppercase tracking-wide mt-0.5">{k.label}</p>
                    </motion.div>
                ))}
            </div>

            {/* â”€â”€ Alert Banner â”€â”€ */}
            {(offline > 0 || lowCash > 0) && (
                <motion.div {...fd(0.16)} className="rounded-2xl border border-amber-200 dark:border-amber-900/40 bg-amber-50 dark:bg-amber-900/10 p-4 flex flex-wrap items-center gap-3">
                    <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-900/30 flex items-center justify-center flex-shrink-0">
                        <Bell size={15} className="text-amber-600" />
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-amber-800 dark:text-amber-400">âš ï¸ Immediate Attention Required</p>
                        <p className="text-[11px] text-amber-600 dark:text-amber-500 mt-0.5">
                            {offline > 0 && <span><strong>{offline} ATM(s) offline</strong> â€” card jam / network error detected. </span>}
                            {lowCash > 0 && <span><strong>{lowCash} ATM(s) critically low on cash</strong> â€” schedule refill immediately.</span>}
                        </p>
                    </div>
                    <button className="text-[11px] font-bold text-amber-700 dark:text-amber-400 px-3 py-1.5 rounded-xl border border-amber-300 dark:border-amber-800 hover:bg-amber-100 dark:hover:bg-amber-900/30 transition-all flex-shrink-0">
                        View All Alerts
                    </button>
                </motion.div>
            )}

            {/* â”€â”€ Charts Row 1 â”€â”€ */}
            <div className="grid lg:grid-cols-3 gap-4">
                {/* Status Donut */}
                <motion.div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Network Status</p>
                    <p className="text-[11px] text-slate-400 mb-4">ATM distribution by status</p>
                    <div className="h-[170px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie data={pieData} cx="50%" cy="50%" innerRadius={52} outerRadius={72} dataKey="value" paddingAngle={3}>
                                    {pieData.map((e, i) => <Cell key={i} fill={e.color} />)}
                                </Pie>
                                <Tooltip formatter={(v: any, n: any) => [`${v} ATMs`, n]} />
                            </PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                            <span className="text-2xl font-black text-slate-800 dark:text-white">{ATMS.length}</span>
                            <span className="text-[10px] text-slate-400">Total ATMs</span>
                        </div>
                    </div>
                    <div className="grid grid-cols-2 gap-2 mt-3">
                        {pieData.map(d => (
                            <div key={d.name} className="flex items-center gap-1.5">
                                <div className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: d.color }} />
                                <span className="text-[10px] text-slate-400">{d.name}</span>
                                <span className="text-[10px] font-black text-slate-700 dark:text-slate-300 ml-auto">{d.value}</span>
                            </div>
                        ))}
                    </div>
                </motion.div>

                {/* Daily Transaction Volume */}
                <motion.div {...fd(0.2)} className="lg:col-span-2 bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Daily Transaction Volume</p>
                    <p className="text-[11px] text-slate-400 mb-4">This week â€” total ATM txns across network</p>
                    <div className="h-[200px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={DAILY_TX} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                <defs>
                                    <linearGradient id="gTx" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.22} />
                                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="day" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <Tooltip content={<ChartTip />} />
                                <Area isAnimationActive dataKey="tx" name="Transactions" stroke="#6366f1" strokeWidth={2.5} fill="url(#gTx)" dot={{ fill: '#6366f1', r: 3 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* â”€â”€ Charts Row 2 â”€â”€ */}
            <div className="grid lg:grid-cols-2 gap-4">
                {/* Uptime Trend */}
                <motion.div {...fd(0.22)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Network Uptime Trend</p>
                    <p className="text-[11px] text-slate-400 mb-4">Avg ATM uptime % â€” Sep to Feb 2025</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <LineChart data={UPTIME_TREND} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[85, 100]} unit="%" />
                                <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}%`, 'Uptime']} />
                                <Line isAnimationActive dataKey="avg" name="Avg Uptime" stroke="#10b981" strokeWidth={2.5} dot={{ fill: '#10b981', r: 3 }} />
                            </LineChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Region-wise ATM */}
                <motion.div {...fd(0.24)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">ATMs by Region</p>
                    <p className="text-[11px] text-slate-400 mb-4">Online vs total deployed by region</p>
                    <div className="space-y-4 mt-2">
                        {REGION_ATM.map(r => (
                            <div key={r.region}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{r.region}</span>
                                    <span className="text-[10px] font-bold" style={{ color: r.color }}>{r.online}/{r.total} online</span>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <motion.div className="h-full rounded-full" initial={{ width: 0 }}
                                        animate={{ width: `${(r.online / r.total) * 100}%` }}
                                        transition={{ duration: 0.9 }} style={{ background: r.color }} />
                                </div>
                                <div className="flex gap-1 mt-1.5">
                                    {Array.from({ length: r.total }).map((_, i) => (
                                        <div key={i} className={cn('flex-1 h-1.5 rounded-full',
                                            i < r.online ? '' : 'bg-slate-200 dark:bg-neutral-700')}
                                            style={i < r.online ? { background: r.color } : {}} />
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </motion.div>
            </div>

            {/* â”€â”€ ATM Grid Cards â”€â”€ */}
            <motion.div {...fd(0.26)}>
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 mb-4">
                    <div className="flex items-center gap-2 flex-1 min-w-0 bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-3 py-2 shadow-sm">
                        <Search size={13} className="text-slate-400 flex-shrink-0" />
                        <input className="flex-1 bg-transparent text-xs text-slate-700 dark:text-slate-300 placeholder-slate-400 outline-none"
                            placeholder="Search ATM ID, branch, city..." value={search} onChange={e => handleSearch(e.target.value)} />
                    </div>
                    <div className="flex gap-1.5 flex-wrap">
                        {([['all', 'All'], ['online', 'Online'], ['offline', 'Offline'], ['low-cash', 'Low Cash'], ['maintenance', 'Maintenance']] as const).map(([v, l]) => (
                            <button key={v} onClick={() => handleFilter(v as any)}
                                className={cn('px-3 py-1.5 text-[10px] font-bold rounded-xl transition-all border',
                                    statusFilter === v
                                        ? 'bg-indigo-600 text-white border-indigo-600 shadow-sm'
                                        : 'border-slate-200 dark:border-neutral-700 text-slate-500 bg-white dark:bg-neutral-800 hover:bg-slate-50')}>
                                {l}
                            </button>
                        ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">{filtered.length} ATMs</span>
                </div>

                {/* Cards */}
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <AnimatePresence mode="popLayout">
                        {paginated.map((atm, i) => {
                            const sc = STATUS_CFG[atm.status];
                            return (
                                <motion.div key={atm.id} layout initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.95 }} transition={{ delay: i * 0.04, duration: 0.28 }}
                                    onClick={() => setSelectedATM(atm as ATMFull)}
                                    className={cn('cursor-pointer rounded-2xl border-2 p-5 hover:shadow-lg transition-all duration-300 group', sc.bg)}>
                                    {/* Header */}
                                    <div className="flex items-start justify-between mb-3">
                                        <div className="flex items-center gap-2.5">
                                            <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white text-xs font-black shadow-sm flex-shrink-0"
                                                style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                                                <CreditCard size={16} />
                                            </div>
                                            <div>
                                                <p className="text-xs font-black text-slate-800 dark:text-white">{atm.id}</p>
                                                <p className="text-[10px] text-slate-500 font-mono">{atm.model}</p>
                                            </div>
                                        </div>
                                        <span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1', sc.badge)}>
                                            <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{sc.label}
                                        </span>
                                    </div>
                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 truncate mb-0.5">{atm.branchName}</p>
                                    <p className="text-[10px] text-slate-400 flex items-center gap-1 mb-4"><MapPin size={9} />{atm.location} Â· {atm.city}</p>
                                    <div className="mb-3">
                                        <div className="flex justify-between mb-1">
                                            <span className="text-[10px] text-slate-400 font-semibold">Cash Level</span>
                                            {(atm.status === 'offline' || atm.status === 'maintenance') && <span className="text-[10px] text-slate-400">N/A</span>}
                                        </div>
                                        {atm.status !== 'offline' && atm.status !== 'maintenance'
                                            ? <CashBar level={atm.cashLevel} />
                                            : <div className="h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full" />}
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 mb-4">
                                        {[
                                            { l: 'Daily Txns', v: atm.dailyTx > 0 ? atm.dailyTx.toLocaleString() : 'â€”' },
                                            { l: 'Uptime', v: `${atm.uptime}%` },
                                            { l: 'Weekly Txns', v: atm.weeklyTx.toLocaleString() },
                                        ].map(s => (
                                            <div key={s.l} className="bg-white/60 dark:bg-neutral-900/40 rounded-xl p-2 text-center">
                                                <p className="text-[9px] text-slate-400">{s.l}</p>
                                                <p className="text-[11px] font-black text-slate-800 dark:text-white">{s.v}</p>
                                            </div>
                                        ))}
                                    </div>
                                    {atm.errorCode && (
                                        <div className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-rose-50 dark:bg-rose-900/20 border border-rose-100 dark:border-rose-900/30 mb-3">
                                            <AlertTriangle size={11} className="text-rose-500 flex-shrink-0" />
                                            <span className="text-[10px] font-mono text-rose-600 dark:text-rose-400">{atm.errorCode}</span>
                                        </div>
                                    )}
                                    <div className="flex items-center justify-between pt-3 border-t border-black/5 dark:border-white/5">
                                        <p className="text-[10px] text-slate-400">Refill: <span className="font-semibold text-slate-600 dark:text-slate-400">{atm.nextRefill}</span></p>
                                        <span className="text-[10px] font-bold text-indigo-600 flex items-center gap-0.5 opacity-0 group-hover:opacity-100 transition-all">
                                            <Eye size={10} /> View Details
                                        </span>
                                    </div>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>

                {/* â”€â”€ Pagination â”€â”€ */}
                {totalPages > 1 && (
                    <div className="flex items-center justify-between mt-6 pt-4 border-t border-slate-100 dark:border-neutral-800">
                        <p className="text-xs text-slate-400">
                            Showing <span className="font-bold text-slate-600 dark:text-slate-300">{(safePage - 1) * PAGE_SIZE + 1}â€“{Math.min(safePage * PAGE_SIZE, filtered.length)}</span> of <span className="font-bold text-slate-600 dark:text-slate-300">{filtered.length}</span> ATMs
                        </p>
                        <div className="flex items-center gap-2">
                            <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={safePage === 1}
                                className={cn('flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border transition-all',
                                    safePage === 1
                                        ? 'border-slate-100 dark:border-neutral-800 text-slate-300 dark:text-neutral-700 cursor-not-allowed'
                                        : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 bg-white dark:bg-neutral-900')}>
                                <ChevronLeft size={13} /> Previous
                            </button>
                            <div className="flex gap-1">
                                {Array.from({ length: totalPages }).map((_, i) => (
                                    <button key={i} onClick={() => setPage(i + 1)}
                                        className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all',
                                            safePage === i + 1
                                                ? 'bg-indigo-600 text-white shadow-sm'
                                                : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>
                                        {i + 1}
                                    </button>
                                ))}
                            </div>
                            <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={safePage === totalPages}
                                className={cn('flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold rounded-xl border transition-all',
                                    safePage === totalPages
                                        ? 'border-slate-100 dark:border-neutral-800 text-slate-300 dark:text-neutral-700 cursor-not-allowed'
                                        : 'border-slate-200 dark:border-neutral-700 text-slate-600 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-neutral-800 bg-white dark:bg-neutral-900')}>
                                Next <ChevronRight size={13} />
                            </button>
                        </div>
                    </div>
                )}
            </motion.div>
        </div>
    );
}
