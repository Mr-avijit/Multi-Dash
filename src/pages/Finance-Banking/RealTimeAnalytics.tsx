import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    Activity, Zap, TrendingUp, TrendingDown, AlertTriangle,
    ArrowUpRight, ArrowDownRight, Clock, RefreshCw, Circle,
    Wifi, Shield, Server, Database, Globe, CreditCard,
    DollarSign, Users, BarChart3, CheckCircle2, XCircle,
    AlertCircle, Eye, Layers, Cpu, HardDrive, Radio
} from 'lucide-react';
import {
    AreaChart, Area, BarChart, Bar, LineChart, Line,
    XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
    ScatterChart, Scatter, ZAxis, Cell, ComposedChart
} from 'recharts';

// ─── Helpers ────────────────────────────────────────────────────────────────
const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.45, delay, ease: [0.25, 0.46, 0.45, 0.94] as any },
});

function useAnimatedCounter(target: number, duration = 1200) {
    const [value, setValue] = useState(0);
    useEffect(() => {
        let start = 0;
        const step = target / (duration / 16);
        const timer = setInterval(() => {
            start += step;
            if (start >= target) { setValue(target); clearInterval(timer); }
            else setValue(Math.floor(start));
        }, 16);
        return () => clearInterval(timer);
    }, [target, duration]);
    return value;
}

function useLiveData<T>(generate: () => T, interval = 2000) {
    const [data, setData] = useState<T>(generate);
    useEffect(() => {
        const t = setInterval(() => setData(generate()), interval);
        return () => clearInterval(t);
    }, [interval]);
    return data;
}

function Card({ children, className = '', delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
    return (
        <div {...fadeUp(delay)} className={cn(
            'bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm shadow-slate-200/50 dark:shadow-none transition-shadow duration-300 hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50',
            className
        )}>
            {children}
        </div>
    );
}

const LiveBadge = () => (
    <span className="flex items-center gap-1.5 text-[10px] font-semibold text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/20 px-2.5 py-1 rounded-full">
        <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />LIVE
    </span>
);

const ChartTooltip = ({ active, payload, label }: any) => {
    if (!active || !payload?.length) return null;
    return (
        <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-xl shadow-xl px-4 py-3 text-xs">
            <p className="font-semibold text-slate-800 dark:text-white mb-1.5">{label}</p>
            {payload.map((p: any, i: number) => (
                <div key={i} className="flex items-center gap-2 py-0.5">
                    <div className="w-2 h-2 rounded-full" style={{ backgroundColor: p.color }} />
                    <span className="text-slate-500 dark:text-slate-400 capitalize">{p.name}:</span>
                    <span className="font-semibold text-slate-800 dark:text-white">{p.value?.toLocaleString()}</span>
                </div>
            ))}
        </div>
    );
};

// ─── Data Generators ─────────────────────────────────────────────────────────
const TIMES = Array.from({ length: 30 }, (_, i) => {
    const d = new Date(); d.setSeconds(d.getSeconds() - (29 - i) * 2);
    return `${d.getHours().toString().padStart(2, '0')}:${d.getMinutes().toString().padStart(2, '0')}:${d.getSeconds().toString().padStart(2, '0')}`;
});

function makeStreamSeries(base: number, variance: number) {
    return TIMES.map(t => ({ t, v: Math.max(0, base + (Math.random() - 0.5) * variance) }));
}

const initialTpsData = makeStreamSeries(1240, 400);
const initialSuccData = makeStreamSeries(97.8, 1.5);
const initialLatency = makeStreamSeries(42, 18);
const initialVolume = makeStreamSeries(8200000, 2000000);

const txnChannels = [
    { channel: 'Mobile App', tps: 412, share: 33, color: '#6366f1' },
    { channel: 'Net Banking', tps: 318, share: 26, color: '#8b5cf6' },
    { channel: 'ATM', tps: 224, share: 18, color: '#10b981' },
    { channel: 'Branch Teller', tps: 148, share: 12, color: '#f59e0b' },
    { channel: 'POS/Card', tps: 138, share: 11, color: '#3b82f6' },
];

const fraudAlerts = [
    { id: 'FR-9921', type: 'Velocity Breach', account: '****4821', amount: '₹4,80,000', risk: 94, status: 'blocked', time: '12s ago' },
    { id: 'FR-9920', type: 'Geo Anomaly', account: '****2134', amount: '₹1,20,000', risk: 78, status: 'flagged', time: '48s ago' },
    { id: 'FR-9919', type: 'AML Pattern', account: '****8842', amount: '₹19,50,000', risk: 88, status: 'under-review', time: '1m 12s ago' },
    { id: 'FR-9918', type: 'Card Clone Attempt', account: '****3312', amount: '₹67,000', risk: 72, status: 'flagged', time: '2m ago' },
    { id: 'FR-9917', type: 'Night Transfer', account: '****9901', amount: '₹2,30,000', risk: 61, status: 'cleared', time: '3m ago' },
    { id: 'FR-9916', type: 'Duplicate TXN', account: '****1155', amount: '₹45,000', risk: 55, status: 'cleared', time: '4m ago' },
];

const systemHealth = [
    { name: 'Core Banking Engine', cpu: 38, mem: 61, status: 'healthy', uptime: '99.97%', latency: '12ms' },
    { name: 'Payment Gateway', cpu: 52, mem: 74, status: 'healthy', uptime: '99.99%', latency: '8ms' },
    { name: 'Mobile API Gateway', cpu: 71, mem: 68, status: 'warn', uptime: '99.95%', latency: '24ms' },
    { name: 'Fraud Detection ML', cpu: 84, mem: 82, status: 'warn', uptime: '99.92%', latency: '31ms' },
    { name: 'KYC Service', cpu: 29, mem: 44, status: 'healthy', uptime: '99.99%', latency: '6ms' },
    { name: 'Database Cluster', cpu: 45, mem: 78, status: 'healthy', uptime: '99.98%', latency: '4ms' },
];

const recentTxns = [
    { id: 'T-98821', type: 'NEFT', from: 'Rajan Sharma', to: 'Meena Exports', amount: 480000, ch: 'Net Banking', status: 'success', ms: 210 },
    { id: 'T-98820', type: 'IMPS', from: 'Star Corp', to: 'Deepak Textiles', amount: 175000, ch: 'Mobile App', status: 'success', ms: 145 },
    { id: 'T-98819', type: 'RTGS', from: 'Infra Build', to: 'Cement Corp', amount: 4800000, ch: 'Branch', status: 'processing', ms: 820 },
    { id: 'T-98818', type: 'UPI', from: 'Priya M.', to: 'Zomato Foods', amount: 840, ch: 'Mobile App', status: 'success', ms: 88 },
    { id: 'T-98817', type: 'SWIFT', from: 'Global Traders', to: 'US Supplier LLC', amount: 12400000, ch: 'Branch', status: 'success', ms: 1240 },
    { id: 'T-98816', type: 'UPI', from: 'Ankit B.', to: 'Amazon India', amount: 1299, ch: 'Mobile App', status: 'failed', ms: 320 },
    { id: 'T-98815', type: 'NEFT', from: 'Tech Startup', to: 'Vendor Payments', amount: 285000, ch: 'Net Banking', status: 'success', ms: 198 },
];

const hourlyVolume = [
    { h: '00', v: 1.2 }, { h: '01', v: 0.8 }, { h: '02', v: 0.5 },
    { h: '03', v: 0.4 }, { h: '04', v: 0.6 }, { h: '05', v: 1.1 },
    { h: '06', v: 2.4 }, { h: '07', v: 4.8 }, { h: '08', v: 8.2 },
    { h: '09', v: 11.6 }, { h: '10', v: 14.2 }, { h: '11', v: 16.8 },
    { h: '12', v: 18.4 }, { h: '13', v: 17.1 }, { h: '14', v: 15.6 },
    { h: '15', v: 16.2 }, { h: '16', v: 19.4 }, { h: '17', v: 22.1 },
    { h: '18', v: 20.8 }, { h: '19', v: 17.4 }, { h: '20', v: 13.2 },
    { h: '21', v: 9.8 }, { h: '22', v: 6.4 }, { h: '23', v: 3.2 },
];

// ─── Sub-components ──────────────────────────────────────────────────────────
function SparklineCard({
    title, value, unit, change, trend, data, color, delay = 0
}: {
    title: string; value: string; unit: string;
    change: string; trend: 'up' | 'down' | 'neutral';
    data: { t: string; v: number }[];
    color: string; delay?: number;
}) {
    return (
        <Card delay={delay} className="p-4">
            <div className="flex items-center justify-between mb-2">
                <p className="text-xs font-medium text-slate-500 dark:text-slate-400">{title}</p>
                <LiveBadge />
            </div>
            <div className="flex items-end gap-2 mb-1">
                <span className="text-2xl font-bold text-slate-900 dark:text-white leading-none">{value}</span>
                <span className="text-xs text-slate-400 dark:text-slate-500 mb-0.5">{unit}</span>
            </div>
            <div className={cn('flex items-center gap-1 text-xs font-semibold mb-3',
                trend === 'up' ? 'text-emerald-600 dark:text-emerald-400' :
                    trend === 'down' ? 'text-red-500 dark:text-red-400' :
                        'text-slate-500 dark:text-slate-400'
            )}>
                {trend === 'up' ? <ArrowUpRight size={12} /> : trend === 'down' ? <ArrowDownRight size={12} /> : null}
                {change}
            </div>
            <div className="h-16">
                <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={data} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
                        <defs>
                            <linearGradient id={`spark-${title}`} x1="0" y1="0" x2="0" y2="1">
                                <stop offset="0%" stopColor={color} stopOpacity={0.25} />
                                <stop offset="100%" stopColor={color} stopOpacity={0} />
                            </linearGradient>
                        </defs>
                        <Area isAnimationActive={false} type="monotone" dataKey="v" stroke={color} strokeWidth={2}
                            fill={`url(#spark-${title})`} dot={false} activeDot={{ r: 3, fill: color }} />
                        <Tooltip
                            content={({ active, payload }) => active && payload?.length ? (
                                <div className="bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 rounded-lg shadow-lg px-2 py-1 text-[10px] font-semibold" style={{ color }}>
                                    {Number(payload[0].value).toFixed(1)} {unit}
                                </div>
                            ) : null}
                        />
                    </AreaChart>
                </ResponsiveContainer>
            </div>
        </Card>
    );
}

function GaugeArc({ value, max, color, size = 120 }: { value: number; max: number; color: string; size?: number }) {
    const pct = value / max;
    const r = 44;
    const c = Math.PI * r;
    const strokeDashoffset = c * (1 - pct);
    return (
        <svg width={size} height={size * 0.6} viewBox="0 0 100 55">
            <path d="M 10 50 A 40 40 0 0 1 90 50" fill="none" stroke="#e2e8f0" strokeWidth="8" strokeLinecap="round" className="dark:stroke-neutral-700" />
            <path
                d="M 10 50 A 40 40 0 0 1 90 50"
                fill="none" stroke={color} strokeWidth="8" strokeLinecap="round"
                strokeDasharray={`${c * 0.5}`}
            />
            <text x="50" y="48" textAnchor="middle" fontSize="14" fontWeight="700" fill="currentColor" className="fill-slate-800 dark:fill-white">
                {value}
            </text>
            <text x="50" y="56" textAnchor="middle" fontSize="6" fill="#94a3b8">/ {max}</text>
        </svg>
    );
}

// ─── Main Component ───────────────────────────────────────────────────────────
export default function RealTimeAnalytics() {
    // Simulated "live" counters that tick up
    const [tick, setTick] = useState(0);
    const [tpsHistory, setTpsHistory] = useState(initialTpsData);
    const [succHistory, setSuccHistory] = useState(initialSuccData);
    const [latHistory, setLatHistory] = useState(initialLatency);
    const [currentTime, setCurrentTime] = useState('');

    // Live TPS, success-rate, latency values
    const [liveTps, setLiveTps] = useState(1242);
    const [liveSucc, setLiveSucc] = useState(98.1);
    const [liveLat, setLiveLat] = useState(41);
    const [todayTxnCount, setTodayTxnCount] = useState(1_284_720);
    const [todayVolume, setTodayVolume] = useState(824_300_000);
    const [activeUsers, setActiveUsers] = useState(38_412);
    const [fraudBlocked, setFraudBlocked] = useState(47);

    useEffect(() => {
        const interval = setInterval(() => {
            const now = new Date();
            setCurrentTime(`${now.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })} · ${now.toLocaleTimeString('en-IN', { hour12: false })}`);

            const newTps = Math.max(800, liveTps + Math.floor((Math.random() - 0.48) * 80));
            const newSucc = Math.min(99.9, Math.max(95, liveSucc + (Math.random() - 0.5) * 0.4));
            const newLat = Math.max(20, Math.min(90, liveLat + Math.floor((Math.random() - 0.5) * 8)));

            setLiveTps(newTps);
            setLiveSucc(parseFloat(newSucc.toFixed(1)));
            setLiveLat(newLat);
            setTodayTxnCount(c => c + Math.floor(Math.random() * 12 + 6));
            setTodayVolume(v => v + Math.floor(Math.random() * 80000 + 20000));
            setActiveUsers(u => Math.max(35000, u + Math.floor((Math.random() - 0.5) * 200)));
            if (Math.random() < 0.05) setFraudBlocked(f => f + 1);

            const nowStr = now.toLocaleTimeString('en-IN', { hour12: false });
            setTpsHistory(h => [...h.slice(1), { t: nowStr, v: newTps }]);
            setSuccHistory(h => [...h.slice(1), { t: nowStr, v: newSucc }]);
            setLatHistory(h => [...h.slice(1), { t: nowStr, v: newLat }]);
            setTick(t => t + 1);
        }, 1500);
        return () => clearInterval(interval);
    }, [liveTps, liveSucc, liveLat]);

    // Animated counters
    const txnCountDisplay = todayTxnCount.toLocaleString('en-IN');
    const volumeDisplay = `₹${(todayVolume / 1_00_00_000).toFixed(1)}Cr`;

    const statusMeta = (s: string) => ({
        blocked: { label: 'Blocked', cls: 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' },
        flagged: { label: 'Flagged', cls: 'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400' },
        'under-review': { label: 'In Review', cls: 'bg-sky-50 text-sky-700 dark:bg-sky-900/20 dark:text-sky-400' },
        cleared: { label: 'Cleared', cls: 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' },
    }[s] ?? { label: s, cls: '' });

    const txnStatusColor = (s: string) =>
        s === 'success' ? 'text-emerald-600 dark:text-emerald-400' :
            s === 'failed' ? 'text-red-600 dark:text-red-400' :
                'text-amber-600 dark:text-amber-400';

    const healthColor = (cpu: number) =>
        cpu > 80 ? '#ef4444' : cpu > 65 ? '#f59e0b' : '#10b981';

    return (
        <div className="space-y-6 pb-8">

            {/* ── Page Header ─────────────────────────────────────────────────────── */}
            <div {...fadeUp(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 mb-1">
                        <LiveBadge />
                        <span className="text-xs text-slate-400 dark:text-slate-500 flex items-center gap-1 font-mono">
                            <Clock size={11} />{currentTime || 'Loading...'}
                        </span>
                    </div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">Real-Time Analytics</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Live transaction monitoring, system health & fraud surveillance</p>
                </div>
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-2 bg-slate-100 dark:bg-neutral-800 rounded-xl px-3 py-2 text-xs text-slate-600 dark:text-slate-400">
                        <Radio size={13} className="text-emerald-500 animate-pulse" />
                        Auto-refresh every 1.5s
                    </div>
                    <button className="p-2 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-500 hover:text-indigo-600 transition-colors shadow-sm">
                        <RefreshCw size={15} />
                    </button>
                </div>
            </div>

            {/* ── Top Metric Ticker Row ────────────────────────────────────────────── */}
            <div className="grid grid-cols-2 sm:grid-cols-4 xl:grid-cols-7 gap-3">
                {[
                    { label: "Today's Transactions", value: txnCountDisplay, icon: <Activity size={16} />, color: 'text-indigo-600 dark:text-indigo-400', bg: 'bg-indigo-50 dark:bg-indigo-900/20', sub: 'since midnight', live: true },
                    { label: "Volume Processed", value: volumeDisplay, icon: <DollarSign size={16} />, color: 'text-emerald-600 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-900/20', sub: 'total today', live: true },
                    { label: "Current TPS", value: `${liveTps.toLocaleString()}`, icon: <Zap size={16} />, color: 'text-amber-600 dark:text-amber-400', bg: 'bg-amber-50 dark:bg-amber-900/20', sub: 'transactions/sec', live: true },
                    { label: "Success Rate", value: `${liveSucc}%`, icon: <CheckCircle2 size={16} />, color: 'text-sky-600 dark:text-sky-400', bg: 'bg-sky-50 dark:bg-sky-900/20', sub: 'last 100 txns', live: true },
                    { label: "Avg Latency", value: `${liveLat}ms`, icon: <BarChart3 size={16} />, color: 'text-purple-600 dark:text-purple-400', bg: 'bg-purple-50 dark:bg-purple-900/20', sub: 'end-to-end', live: true },
                    { label: "Active Users", value: activeUsers.toLocaleString('en-IN'), icon: <Users size={16} />, color: 'text-rose-600 dark:text-rose-400', bg: 'bg-rose-50 dark:bg-rose-900/20', sub: 'online now', live: true },
                    { label: "Fraud Blocked", value: fraudBlocked.toString(), icon: <Shield size={16} />, color: 'text-orange-600 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-900/20', sub: 'txns today', live: false },
                ].map((m, i) => (
                    <div key={m.label} {...fadeUp(0.04 * i)}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 p-4 shadow-sm shadow-slate-200/50 dark:shadow-none hover:shadow-lg hover:shadow-slate-200/60 dark:hover:shadow-neutral-900/50 transition-all duration-300">
                        <div className="flex items-center justify-between mb-2">
                            <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center', m.bg)}>
                                <span className={m.color}>{m.icon}</span>
                            </div>
                            {m.live && <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />}
                        </div>
                        <AnimatePresence mode="wait">
                            <motion.p key={m.value}
                                className="text-lg font-bold text-slate-900 dark:text-white font-mono leading-tight">
                                {m.value}
                            </motion.p>
                        </AnimatePresence>
                        <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-0.5 leading-tight">{m.label}</p>
                        <p className="text-[10px] text-slate-300 dark:text-slate-600 mt-0.5">{m.sub}</p>
                    </div>
                ))}
            </div>

            {/* ── Live Sparkline Row ───────────────────────────────────────────────── */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <SparklineCard title="Live TPS (last 60s)" value={liveTps.toLocaleString()} unit="txn/s"
                    change={`${liveTps > 1200 ? '+' : ''}${((liveTps - 1200) / 12).toFixed(1)}% vs avg`}
                    trend={liveTps > 1200 ? 'up' : 'down'} data={tpsHistory} color="#6366f1" delay={0.08} />
                <SparklineCard title="Success Rate (rolling)" value={liveSucc.toString()} unit="%"
                    change={liveSucc >= 98 ? 'Healthy' : 'Degraded'}
                    trend={liveSucc >= 98 ? 'up' : 'down'} data={succHistory} color="#10b981" delay={0.12} />
                <SparklineCard title="Avg Latency (ms)" value={liveLat.toString()} unit="ms"
                    change={liveLat < 50 ? 'Normal' : liveLat < 70 ? 'Elevated' : 'High'}
                    trend={liveLat < 50 ? 'neutral' : 'down'} data={latHistory} color={liveLat < 50 ? '#10b981' : liveLat < 70 ? '#f59e0b' : '#ef4444'} delay={0.16} />
            </div>

            {/* ── Row: Hourly Volume + Channel TPS ────────────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* 24h Volume Heatmap-bar */}
                <Card delay={0.18}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">24-Hour Transaction Volume</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Volume in lakhs per hour — today</p>
                        </div>
                        <LiveBadge />
                    </div>
                    <div className="px-3 pb-5 h-[240px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={hourlyVolume} margin={{ top: 5, right: 5, left: -15, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.05)" vertical={false} />
                                <XAxis dataKey="h" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false}
                                    tickFormatter={h => parseInt(h) % 4 === 0 ? `${h}:00` : ''} />
                                <YAxis tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} tickFormatter={v => `${v}L`} />
                                <Tooltip
                                    contentStyle={{ background: 'white', border: '1px solid #e2e8f0', borderRadius: 12, fontSize: 11, boxShadow: '0 10px 30px rgba(0,0,0,0.08)' }}
                                    formatter={(v: number) => [`₹${v}L`, 'Volume']}
                                    labelFormatter={h => `Hour ${h}:00`}
                                />
                                <Bar isAnimationActive={false} dataKey="v" radius={[4, 4, 0, 0]} barSize={18}>
                                    {hourlyVolume.map((entry, i) => {
                                        const isCurrent = parseInt(entry.h) === new Date().getHours();
                                        const intensity = entry.v / 25;
                                        const r = Math.round(99 + (51 * intensity));
                                        const g = Math.round(102 - (52 * intensity));
                                        const b = Math.round(241 - (41 * intensity));
                                        return <Cell key={i} fill={isCurrent ? '#f59e0b' : `rgb(${r},${g},${b})`} opacity={isCurrent ? 1 : 0.7 + intensity * 0.3} />;
                                    })}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                    <div className="px-5 pb-4 flex items-center gap-4 text-xs">
                        <div className="flex items-center gap-1.5"><div className="w-3 h-3 rounded bg-amber-400" /><span className="text-slate-500 dark:text-slate-400">Current hour</span></div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] text-slate-400">Peak: 5PM (₹22.1L)</span>
                            <span className="text-[10px] text-slate-400">•</span>
                            <span className="text-[10px] text-slate-400">Low: 3AM (₹0.4L)</span>
                        </div>
                    </div>
                </Card>

                {/* Channel TPS Breakdown */}
                <Card delay={0.22}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">TPS by Channel</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Live transaction split across all channels</p>
                        </div>
                        <LiveBadge />
                    </div>
                    <div className="px-5 pb-5 space-y-4">
                        {txnChannels.map((ch, i) => (
                            <div key={ch.channel}
                            >
                                <div className="flex items-center justify-between mb-1.5">
                                    <div className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full" style={{ backgroundColor: ch.color }} />
                                        <span className="text-xs font-medium text-slate-700 dark:text-slate-300">{ch.channel}</span>
                                    </div>
                                    <div className="flex items-center gap-3 text-xs">
                                        <span className="text-slate-400 dark:text-slate-500">{ch.share}%</span>
                                        <span className="font-bold text-slate-800 dark:text-white font-mono">{(ch.tps + Math.floor((Math.random() - 0.5) * 20)).toLocaleString()} TPS</span>
                                    </div>
                                </div>
                                <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                    <div className="h-full rounded-full"
                                        style={{  backgroundColor: ch.color  }}
                                    />
                                </div>
                            </div>
                        ))}
                        {/* Total TPS mini display */}
                        <div className="mt-4 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-100 dark:border-indigo-900/30 flex items-center justify-between">
                            <span className="text-xs font-medium text-indigo-700 dark:text-indigo-300">Total Network TPS</span>
                            <AnimatePresence mode="wait">
                                <motion.span key={liveTps}
                                    className="text-lg font-bold text-indigo-600 dark:text-indigo-400 font-mono">
                                    {liveTps.toLocaleString()}
                                </motion.span>
                            </AnimatePresence>
                        </div>
                    </div>
                </Card>
            </div>

            {/* ── Row: Fraud Alerts + Live Transactions ───────────────────────────── */}
            <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">

                {/* Fraud Surveillance */}
                <Card delay={0.26}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Fraud Surveillance</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">{fraudBlocked} alerts generated today</p>
                        </div>
                        <div className="flex items-center gap-2">
                            <span className="text-[10px] font-semibold text-red-600 dark:text-red-400 bg-red-50 dark:bg-red-900/20 px-2.5 py-1 rounded-full animate-pulse">
                                ● {fraudAlerts.filter(f => f.status === 'blocked' || f.status === 'flagged').length} Active
                            </span>
                        </div>
                    </div>
                    <div className="px-5 pb-5 space-y-2">
                        {fraudAlerts.map((fr, i) => {
                            const sm = statusMeta(fr.status);
                            return (
                                <div key={fr.id}
                                    className="flex items-center gap-3 p-3 rounded-xl border border-slate-100 dark:border-neutral-800 bg-slate-50/60 dark:bg-neutral-800/30 hover:bg-slate-100/60 dark:hover:bg-neutral-800/60 transition-colors cursor-pointer">
                                    {/* Risk Score Ring */}
                                    <div className="relative w-10 h-10 flex-shrink-0">
                                        <svg viewBox="0 0 36 36" className="w-full h-full -rotate-90">
                                            <circle cx="18" cy="18" r="15" fill="none" stroke="#e2e8f0" strokeWidth="3" className="dark:stroke-neutral-700" />
                                            <circle cx="18" cy="18" r="15" fill="none"
                                                stroke={fr.risk > 85 ? '#ef4444' : fr.risk > 70 ? '#f59e0b' : '#10b981'}
                                                strokeWidth="3" strokeLinecap="round"
                                                strokeDasharray={`${94.2}`}
                                            />
                                        </svg>
                                        <div className="absolute inset-0 flex items-center justify-center">
                                            <span className="text-[9px] font-bold text-slate-700 dark:text-slate-300">{fr.risk}</span>
                                        </div>
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-center gap-2 flex-wrap">
                                            <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{fr.id}</span>
                                            <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{fr.type}</span>
                                        </div>
                                        <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                                            <span className="text-[10px] text-slate-400 font-mono">{fr.account}</span>
                                            <span className="text-[10px] font-semibold text-slate-600 dark:text-slate-400">{fr.amount}</span>
                                            <span className="text-[10px] text-slate-400">{fr.time}</span>
                                        </div>
                                    </div>
                                    <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full flex-shrink-0', sm.cls)}>
                                        {sm.label}
                                    </span>
                                </div>
                            );
                        })}
                    </div>
                </Card>

                {/* Live Transaction Feed */}
                <Card delay={0.3}>
                    <div className="flex items-center justify-between px-5 pt-5 pb-3">
                        <div>
                            <h3 className="text-sm font-semibold text-slate-800 dark:text-white">Live Transaction Feed</h3>
                            <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Most recent transactions across all channels</p>
                        </div>
                        <LiveBadge />
                    </div>
                    <div className="overflow-x-auto px-5 pb-5">
                        <table className="w-full text-left min-w-[520px]">
                            <thead>
                                <tr className="border-b border-slate-100 dark:border-neutral-800">
                                    {['TXN ID', 'Parties', 'Amount', 'Channel', 'Latency', 'Status'].map(h => (
                                        <th key={h} className="text-[10px] font-medium text-slate-400 dark:text-slate-500 pb-2.5 pr-3">{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {recentTxns.map((txn, i) => (
                                    <tr key={txn.id}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-slate-50/50 dark:hover:bg-neutral-800/30 transition-colors">
                                        <td className="py-2.5 pr-3">
                                            <div>
                                                <p className="text-[10px] font-mono font-semibold text-indigo-600 dark:text-indigo-400">{txn.id}</p>
                                                <p className="text-[9px] text-slate-400">{txn.type}</p>
                                            </div>
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            <div>
                                                <p className="text-[10px] font-medium text-slate-700 dark:text-slate-300 truncate max-w-[90px]">{txn.from}</p>
                                                <p className="text-[9px] text-slate-400 truncate max-w-[90px]">→ {txn.to}</p>
                                            </div>
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            <span className="text-xs font-bold text-slate-800 dark:text-white font-mono">
                                                ₹{txn.amount >= 100000 ? `${(txn.amount / 100000).toFixed(1)}L` : txn.amount.toLocaleString('en-IN')}
                                            </span>
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            <span className="text-[10px] text-slate-500 dark:text-slate-400">{txn.ch}</span>
                                        </td>
                                        <td className="py-2.5 pr-3">
                                            <span className={cn('text-[10px] font-mono font-semibold',
                                                txn.ms < 200 ? 'text-emerald-600 dark:text-emerald-400' :
                                                    txn.ms < 500 ? 'text-amber-600 dark:text-amber-400' :
                                                        'text-red-600 dark:text-red-400'
                                            )}>{txn.ms}ms</span>
                                        </td>
                                        <td className="py-2.5">
                                            <span className={cn('text-[10px] font-semibold px-2 py-0.5 rounded-full capitalize',
                                                txn.status === 'success' ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-900/20 dark:text-emerald-400' :
                                                    txn.status === 'failed' ? 'bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400' :
                                                        'bg-amber-50 text-amber-700 dark:bg-amber-900/20 dark:text-amber-400'
                                            )}>{txn.status}</span>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </Card>
            </div>

            {/* ── System Health ────────────────────────────────────────────────────── */}
            <Card delay={0.36}>
                <div className="flex items-center justify-between px-5 pt-5 pb-3">
                    <div>
                        <h3 className="text-sm font-semibold text-slate-800 dark:text-white">System Infrastructure Health</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 mt-0.5">Real-time CPU, memory & latency for all banking services</p>
                    </div>
                    <div className="flex items-center gap-3 text-xs">
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-emerald-500" /><span className="text-slate-500 dark:text-slate-400">Healthy</span></div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-amber-500" /><span className="text-slate-500 dark:text-slate-400">Warn</span></div>
                        <div className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full bg-red-500" /><span className="text-slate-500 dark:text-slate-400">Critical</span></div>
                    </div>
                </div>
                <div className="px-5 pb-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {systemHealth.map((svc, i) => (
                        <div key={svc.name}
                            className={cn(
                                'p-4 rounded-xl border transition-all hover:shadow-sm cursor-pointer',
                                svc.status === 'healthy' ? 'bg-emerald-50/30 dark:bg-emerald-900/5 border-emerald-100 dark:border-emerald-900/20' :
                                    'bg-amber-50/30 dark:bg-amber-900/5 border-amber-100 dark:border-amber-900/20'
                            )}>
                            <div className="flex items-center justify-between mb-3">
                                <div className="flex items-center gap-2">
                                    <div className={cn('w-2 h-2 rounded-full', svc.status === 'healthy' ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500 animate-pulse')} />
                                    <span className="text-xs font-semibold text-slate-700 dark:text-slate-300">{svc.name}</span>
                                </div>
                                <div className="text-right">
                                    <span className="text-[10px] text-slate-400">{svc.latency}</span>
                                </div>
                            </div>
                            <div className="grid grid-cols-2 gap-3">
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-[10px] text-slate-400 flex items-center gap-1"><Cpu size={9} />CPU</span>
                                        <span className="text-[10px] font-bold" style={{ color: healthColor(svc.cpu) }}>{svc.cpu}%</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full"
                                            style={{  backgroundColor: healthColor(svc.cpu)  }}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-[10px] text-slate-400 flex items-center gap-1"><HardDrive size={9} />MEM</span>
                                        <span className="text-[10px] font-bold" style={{ color: healthColor(svc.mem) }}>{svc.mem}%</span>
                                    </div>
                                    <div className="h-1.5 bg-slate-200 dark:bg-neutral-700 rounded-full overflow-hidden">
                                        <div className="h-full rounded-full"
                                            style={{  backgroundColor: healthColor(svc.mem)  }}
                                        />
                                    </div>
                                </div>
                            </div>
                            <div className="flex items-center justify-between mt-2.5">
                                <span className="text-[10px] text-slate-400">Uptime</span>
                                <span className="text-[10px] font-semibold text-emerald-600 dark:text-emerald-400">{svc.uptime}</span>
                            </div>
                        </div>
                    ))}
                </div>
            </Card>

        </div>
    );
}
