import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
    BellRing, ShieldAlert, AlertTriangle, Info,
    CheckCircle2, Search, Filter, MoreVertical,
    ArrowRight, Shield, UserX, DatabaseZap, Clock, X
} from 'lucide-react';
import { cn } from '@/lib/utils';
import CountUp from '@/components/ui/count-up';

// Mock Alert Data
const initialAlerts = [
    {
        id: 'ALRT-001',
        type: 'security',
        severity: 'critical',
        title: 'Multiple Failed Login Attempts',
        description: 'User ID #49281 experienced 15 failed login attempts from 3 different IP addresses within 5 minutes. Account has been temporarily locked.',
        time: '2 mins ago',
        user: 'u/49281',
        status: 'unresolved'
    },
    {
        id: 'ALRT-002',
        type: 'compliance',
        severity: 'warning',
        title: 'Large Withdrawal Flagged',
        description: 'A withdrawal of 24.5 BTC exceeds the user\'s typical daily volume by 400%. Pending manual AML review.',
        time: '14 mins ago',
        user: 'u/18293',
        status: 'investigating'
    },
    {
        id: 'ALRT-003',
        type: 'system',
        severity: 'critical',
        title: 'Matching Engine Latency Spike',
        description: 'Spike in order processing time (>200ms) detected on SOL/USDT pair. Possible DDoS or high market volatility.',
        time: '34 mins ago',
        user: 'system',
        status: 'unresolved'
    },
    {
        id: 'ALRT-004',
        type: 'info',
        severity: 'info',
        title: 'KYC Provider API Degradation',
        description: 'Third-party KYC provider experiencing degraded performance. User verifications may be delayed.',
        time: '1 hour ago',
        user: 'api_gateway',
        status: 'resolved'
    },
    {
        id: 'ALRT-005',
        type: 'security',
        severity: 'warning',
        title: 'New Device Login from Unusual Location',
        description: 'User logged in from an IP in Russia, previous logins exclusively US. 2FA was successful.',
        time: '2 hours ago',
        user: 'u/83712',
        status: 'unresolved'
    },
    {
        id: 'ALRT-006',
        type: 'compliance',
        severity: 'warning',
        title: 'Sanctioned Address Interaction',
        description: 'An incoming deposit of 14,500 USDT originated from an address 2 hops away from a flagged OFAC entity.',
        time: '3 hours ago',
        user: 'u/55122',
        status: 'investigating'
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function AlertsNotifications() {
    const [alerts, setAlerts] = useState(initialAlerts);
    const [activeFilter, setActiveFilter] = useState('all');

    const filteredAlerts = alerts.filter(alert => {
        if (activeFilter === 'all') return true;
        if (activeFilter === 'unresolved') return alert.status === 'unresolved';
        return alert.type === activeFilter;
    });

    const getSeverityStyles = (severity: string) => {
        switch (severity) {
            case 'critical': return "bg-red-50 text-red-600 border-red-500/20 dark:bg-red-500/10 dark:text-red-400";
            case 'warning': return "bg-amber-50 text-amber-600 border-amber-500/20 dark:bg-amber-500/10 dark:text-amber-400";
            case 'info': return "bg-blue-50 text-blue-600 border-blue-500/20 dark:bg-blue-500/10 dark:text-blue-400";
            default: return "bg-slate-50 text-slate-600 border-slate-500/20 dark:bg-slate-500/10 dark:text-slate-400";
        }
    };

    const getSeverityIcon = (severity: string) => {
        switch (severity) {
            case 'critical': return <ShieldAlert size={20} className="text-red-500" />;
            case 'warning': return <AlertTriangle size={20} className="text-amber-500" />;
            case 'info': return <Info size={20} className="text-blue-500" />;
            default: return <BellRing size={20} className="text-slate-500" />;
        }
    };

    const markResolved = (id: string, e: React.MouseEvent) => {
        e.stopPropagation();
        setAlerts(alerts.map(a => a.id === id ? { ...a, status: 'resolved' } : a));
    };

    return (
        <motion.div
            className="space-y-6 pb-10 pt-4"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
        >
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-2">
                <div>
                    <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
                        Alerts & Notifications
                        <span className="flex h-5 w-5 items-center justify-center rounded-full bg-red-100 dark:bg-red-500/20 text-red-600 dark:text-red-400 text-xs font-bold ml-2">
                            3
                        </span>
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 font-medium tracking-tight">System incidents, security breaches, and compliance flags.</p>
                </div>
                <div className="flex gap-3 w-full md:w-auto">
                    <div className="relative flex-1 md:flex-none">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search incidents..."
                            className="w-full bg-white dark:bg-[#0a0a0a] border border-slate-200 dark:border-neutral-800 rounded-xl pl-9 pr-4 py-2 text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-blue-500/50"
                        />
                    </div>
                    <button className="flex items-center justify-center gap-2 bg-slate-900 hover:bg-slate-800 dark:bg-white dark:hover:bg-slate-100 text-white dark:text-slate-900 px-5 py-2.5 rounded-xl font-bold transition-all text-sm shadow-md">
                        <CheckCircle2 size={16} /> Mark All Read
                    </button>
                </div>
            </div>

            {/* Triage Stats Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                    { title: "Critical Action Required", value: 3, icon: ShieldAlert, color: "text-red-500", bg: "bg-red-50 dark:bg-red-500/10", pulse: true },
                    { title: "Pending AML Review", value: 14, icon: UserX, color: "text-amber-500", bg: "bg-amber-50 dark:bg-amber-500/10" },
                    { title: "System Warnings", value: 2, icon: DatabaseZap, color: "text-purple-500", bg: "bg-purple-50 dark:bg-purple-500/10" },
                    { title: "Resolved (24h)", value: 128, icon: Shield, color: "text-emerald-500", bg: "bg-emerald-50 dark:bg-emerald-500/10" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        variants={itemVariants}
                        className="bg-white dark:bg-[#0a0a0a] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300"
                    >
                        <div className="flex justify-between items-start mb-4 relative z-10">
                            <div className={cn("p-3 rounded-2xl relative", stat.bg)}>
                                {stat.pulse && <span className="absolute top-0 right-0 -mt-1 -mr-1 flex h-3 w-3">
                                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500"></span>
                                </span>}
                                <stat.icon size={20} className={stat.color} />
                            </div>
                            <h3 className="text-3xl font-black text-slate-900 dark:text-white flex items-baseline tracking-tight">
                                <CountUp to={stat.value} decimals={0} />
                            </h3>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-xs font-bold tracking-widest uppercase relative z-10">{stat.title}</p>

                        <div className={cn("absolute -bottom-10 -right-10 w-32 h-32 rounded-full blur-3xl opacity-20 pointer-events-none transition-opacity group-hover:opacity-40", stat.bg.split(' ')[0])}></div>
                    </motion.div>
                ))}
            </div>

            <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">

                {/* Main Incident Feed */}
                <motion.div variants={itemVariants} className="xl:col-span-3 bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] overflow-hidden flex flex-col h-[700px]">
                    {/* Filter Tabs */}
                    <div className="p-6 border-b border-slate-100 dark:border-neutral-800/80 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-slate-50/50 dark:bg-[#0c0c0c]">
                        <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
                            <BellRing size={20} className="text-blue-500" />
                            Incident Queue
                        </h3>
                        <div className="flex bg-slate-100 dark:bg-neutral-900 p-1 rounded-xl w-full sm:w-auto overflow-x-auto no-scrollbar">
                            {['all', 'unresolved', 'security', 'compliance', 'system'].map((filter) => (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={cn(
                                        "px-4 py-1.5 text-xs font-bold rounded-lg transition-all capitalize whitespace-nowrap",
                                        activeFilter === filter
                                            ? "bg-white dark:bg-[#0c0c0c] text-slate-900 dark:text-white shadow-sm"
                                            : "text-slate-500 hover:text-slate-700 dark:text-slate-400"
                                    )}
                                >
                                    {filter}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Alert List */}
                    <div className="flex-1 overflow-y-auto p-4 space-y-3">
                        <AnimatePresence>
                            {filteredAlerts.map((alert) => (
                                <motion.div
                                    key={alert.id}
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, height: 0, margin: 0 }}
                                    className={cn(
                                        "group border rounded-2xl p-5 transition-all cursor-pointer relative overflow-hidden",
                                        alert.status === 'resolved' ? "bg-slate-50/50 border-slate-200/50 dark:bg-neutral-900/20 dark:border-neutral-800/50 opacity-60" :
                                            alert.severity === 'critical' ? "bg-white dark:bg-[#0c0c0c] border-red-200 dark:border-red-500/30 hover:shadow-lg hover:shadow-red-500/5" :
                                                "bg-white dark:bg-[#0c0c0c] border-slate-200 dark:border-neutral-800 hover:shadow-md"
                                    )}
                                >
                                    {/* Flashing edge for critical unresolved */}
                                    {alert.severity === 'critical' && alert.status === 'unresolved' && (
                                        <div className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-red-500 to-rose-600 animate-pulse"></div>
                                    )}

                                    <div className="flex gap-4">
                                        <div className="pt-1">
                                            <div className={cn("p-2.5 rounded-xl border", getSeverityStyles(alert.severity))}>
                                                {getSeverityIcon(alert.severity)}
                                            </div>
                                        </div>

                                        <div className="flex-1">
                                            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-start gap-2 mb-2">
                                                <div>
                                                    <div className="flex items-center gap-2 mb-1">
                                                        <span className={cn(
                                                            "text-[10px] font-black uppercase tracking-widest px-2 py-0.5 rounded-md border",
                                                            alert.type === 'security' ? "text-red-600 bg-red-50 border-red-200 dark:bg-red-500/10 dark:text-red-400 dark:border-red-500/20" :
                                                                alert.type === 'compliance' ? "text-amber-600 bg-amber-50 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-500/20" :
                                                                    "text-blue-600 bg-blue-50 border-blue-200 dark:bg-blue-500/10 dark:text-blue-400 dark:border-blue-500/20"
                                                        )}>{alert.type}</span>
                                                        <span className="text-xs font-bold text-slate-400 dark:text-slate-500 ml-1">ID: {alert.id}</span>
                                                    </div>
                                                    <h4 className={cn("text-base font-bold", alert.status === 'resolved' ? "text-slate-500 dark:text-slate-400 line-through decoration-slate-300 dark:decoration-neutral-700" : "text-slate-900 dark:text-white")}>
                                                        {alert.title}
                                                    </h4>
                                                </div>
                                                <span className="flex items-center text-xs font-semibold text-slate-400 dark:text-slate-500 whitespace-nowrap">
                                                    <Clock size={12} className="mr-1" /> {alert.time}
                                                </span>
                                            </div>

                                            <p className="text-sm text-slate-600 dark:text-slate-400 mb-4 leading-relaxed pr-8">
                                                {alert.description}
                                            </p>

                                            <div className="flex flex-wrap items-center justify-between gap-4">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-xs font-bold text-slate-500 dark:text-slate-400 uppercase">Entity:</span>
                                                    <span className="text-xs font-bold bg-slate-100 dark:bg-neutral-900 text-slate-700 dark:text-slate-300 px-2 py-1 rounded-md">{alert.user}</span>
                                                </div>

                                                <div className="flex items-center gap-2">
                                                    {alert.status === 'unresolved' || alert.status === 'investigating' ? (
                                                        <>
                                                            <button className="px-4 py-1.5 bg-blue-50 hover:bg-blue-100 text-blue-600 dark:bg-blue-500/10 dark:hover:bg-blue-500/20 dark:text-blue-400 text-xs font-bold rounded-lg transition-colors">
                                                                Investigate
                                                            </button>
                                                            <button
                                                                onClick={(e) => markResolved(alert.id, e)}
                                                                className="px-4 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-600 dark:bg-emerald-500/10 dark:hover:bg-emerald-500/20 dark:text-emerald-400 text-xs font-bold rounded-lg transition-colors flex items-center gap-1"
                                                            >
                                                                <CheckCircle2 size={14} /> Resolve
                                                            </button>
                                                        </>
                                                    ) : (
                                                        <span className="text-xs font-bold text-emerald-500 dark:text-emerald-400 flex items-center gap-1">
                                                            <CheckCircle2 size={14} /> Resolved
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                            {filteredAlerts.length === 0 && (
                                <div className="flex flex-col items-center justify-center p-12 text-center h-full">
                                    <div className="w-16 h-16 bg-slate-50 dark:bg-neutral-900 rounded-full flex items-center justify-center mb-4 text-slate-400">
                                        <CheckCircle2 size={32} />
                                    </div>
                                    <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Inbox Zero</h4>
                                    <p className="text-sm text-slate-500 dark:text-slate-400">No {activeFilter !== 'all' ? activeFilter : ''} incidents require your attention.</p>
                                </div>
                            )}
                        </AnimatePresence>
                    </div>
                </motion.div>

                {/* Right Sidebar: Rules & Protocols */}
                <div className="xl:col-span-1 space-y-6">
                    <motion.div variants={itemVariants} className="bg-gradient-to-br from-slate-900 to-slate-800 dark:from-[#0c0c0c] border border-slate-800 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-xl relative overflow-hidden group text-white">
                        <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -mr-10 -mt-10 pointer-events-none"></div>

                        <h3 className="text-sm font-bold text-slate-300 mb-6 uppercase tracking-widest flex items-center gap-2">
                            <Shield size={16} className="text-blue-400" /> Active Triage Rules
                        </h3>

                        <div className="space-y-4">
                            {[
                                { title: 'Withdrawal Limits', desc: '>50k USD requires 2FA + Manual Admin Approval', active: true },
                                { title: 'Auto-Lock Protocol', desc: '10 failed logins strictly freezes asset transfers for 24h', active: true },
                                { title: 'DDoS Mitigation', desc: 'Cloudflare strict mode engaged at >500req/sec', active: true },
                                { title: 'KYC Override', desc: 'Fast-track enabled for institutional partners', active: false },
                            ].map((rule, i) => (
                                <div key={i} className="flex gap-3 items-start border-b border-white/5 pb-4 last:border-0 last:pb-0">
                                    <div className={cn("mt-1 w-2 h-2 rounded-full flex-shrink-0", rule.active ? "bg-emerald-400" : "bg-slate-600")}></div>
                                    <div>
                                        <h4 className={cn("text-sm font-bold mb-1", rule.active ? "text-white" : "text-slate-500")}>{rule.title}</h4>
                                        <p className="text-xs text-slate-400 leading-relaxed font-medium">{rule.desc}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <button className="w-full mt-6 py-3 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-sm font-bold transition-all flex items-center justify-center gap-2">
                            Manage Rules <ArrowRight size={14} />
                        </button>
                    </motion.div>

                    {/* Quick Audit Log */}
                    <motion.div variants={itemVariants} className="bg-white dark:bg-[#0c0c0c] border border-slate-100 dark:border-neutral-800/80 rounded-[2rem] p-6 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.1)] flex flex-col h-[300px]">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-widest flex items-center gap-2">
                                Recent Admin Actions
                            </h3>
                        </div>

                        <div className="flex-1 overflow-y-auto pr-2 no-scrollbar space-y-4">
                            {[
                                { admin: 'admin_sys', action: 'Approved large withdrawal', target: 'TX-8921', time: '10m ago' },
                                { admin: 'sarah_aml', action: 'Requested KYC Update', target: 'u/7381', time: '1h ago' },
                                { admin: 'auto_scale', action: 'Spun up 5 match engine nodes', target: 'Cluster_EU', time: '2h ago' },
                                { admin: 'admin_sys', action: 'Resolved DDoS alert', target: 'ALRT-91', time: '5h ago' },
                                { admin: 'risk_team', action: 'Updated margin requirements', target: 'Global', time: '1d ago' },
                            ].map((log, i) => (
                                <div key={i} className="relative pl-4 border-l border-slate-200 dark:border-neutral-800 pb-1">
                                    <div className="absolute -left-[5px] top-1.5 w-2 h-2 rounded-full bg-slate-300 dark:bg-neutral-600"></div>
                                    <div className="flex justify-between items-start mb-0.5">
                                        <span className="font-bold text-slate-900 dark:text-white text-xs">{log.admin}</span>
                                        <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500">{log.time}</span>
                                    </div>
                                    <p className="text-xs font-semibold text-slate-600 dark:text-slate-400">{log.action}</p>
                                    <span className="text-[10px] font-bold text-blue-500">{log.target}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>

            </div>
        </motion.div>
    );
}
