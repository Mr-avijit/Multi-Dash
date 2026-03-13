import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import { ArrowLeft, ChevronRight, MapPin, Star, Award, Clock, TrendingUp, Download, RefreshCw, CheckCircle2, Calendar, Briefcase, Phone, Mail, Shield, Zap, MessageSquare, FileText, Settings, BarChart3, Activity, UserCheck } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, LineChart, Line, RadarChart, Radar, PolarGrid, PolarAngleAxis, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';

export interface StaffFull {
    id: string; name: string; role: string; dept: string; branch: string; region: string;
    status: string; attendance: number; performance: number; salary: number; exp: number;
    rating: number; joined: string; phone: string; email: string;
}

interface Props { staff: StaffFull; onBack: () => void; }
type Tab = 'overview' | 'performance' | 'attendance' | 'actions';

const DEPT_COLORS: Record<string, string> = { Management: '#6366f1', Loans: '#10b981', Operations: '#f59e0b', Customer: '#3b82f6', Compliance: '#ec4899', IT: '#8b5cf6' };
const ST: Record<string, { badge: string; dot: string; label: string }> = {
    active: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', label: 'Active' },
    'on-leave': { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500 animate-pulse', label: 'On Leave' },
    inactive: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500', label: 'Inactive' },
};

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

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

function Stars({ r }: { r: number }) {
    return <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={12} className={s <= Math.round(r) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-neutral-700'} />)}</div>;
}

export default function StaffDetailPage({ staff, onBack }: Props) {
    const [tab, setTab] = useState<Tab>('overview');
    const [actionDone, setActionDone] = useState<string | null>(null);

    const color = DEPT_COLORS[staff.dept] ?? '#6366f1';
    const sc = ST[staff.status] ?? ST['active'];
    const initials = staff.name.split(' ').map(n => n[0]).join('');

    const monthlyPerf = [
        { m: 'Sep', score: +(staff.performance - 7).toFixed(0) },
        { m: 'Oct', score: +(staff.performance - 5).toFixed(0) },
        { m: 'Nov', score: +(staff.performance - 4).toFixed(0) },
        { m: 'Dec', score: +(staff.performance - 6).toFixed(0) },
        { m: 'Jan', score: +(staff.performance - 2).toFixed(0) },
        { m: 'Feb', score: staff.performance },
    ];

    const monthlyAtt = [
        { m: 'Sep', pct: +(staff.attendance - 4).toFixed(0) },
        { m: 'Oct', pct: +(staff.attendance - 3).toFixed(0) },
        { m: 'Nov', pct: +(staff.attendance - 2).toFixed(0) },
        { m: 'Dec', pct: +(staff.attendance - 5).toFixed(0) },
        { m: 'Jan', pct: +(staff.attendance - 1).toFixed(0) },
        { m: 'Feb', pct: staff.attendance },
    ];

    const weeklyHours = [
        { d: 'Mon', hrs: 8.5 }, { d: 'Tue', hrs: 9.0 }, { d: 'Wed', hrs: 8.0 },
        { d: 'Thu', hrs: 9.5 }, { d: 'Fri', hrs: 8.5 }, { d: 'Sat', hrs: 4.0 },
    ];

    const skillsRadar = [
        { skill: 'Communication', val: Math.min(100, staff.performance + 5) },
        { skill: 'Technical', val: Math.min(100, staff.performance - 3) },
        { skill: 'Leadership', val: Math.min(100, staff.performance - 8) },
        { skill: 'Compliance', val: Math.min(100, staff.performance + 3) },
        { skill: 'Customer Focus', val: Math.min(100, staff.performance - 2) },
    ];

    const tabs: { key: Tab; label: string; icon: React.ReactNode }[] = [
        { key: 'overview', label: 'Overview', icon: <UserCheck size={13} /> },
        { key: 'performance', label: 'Performance', icon: <BarChart3 size={13} /> },
        { key: 'attendance', label: 'Attendance', icon: <Activity size={13} /> },
        { key: 'actions', label: 'Actions', icon: <Zap size={13} /> },
    ];

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-3">
                    <motion.button whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={onBack}
                        className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-indigo-600 shadow-sm transition-all">
                        <ArrowLeft size={16} />
                    </motion.button>
                    <div>
                        <div className="flex items-center gap-1.5 text-xs text-slate-400 mb-0.5">
                            <span className="cursor-pointer hover:text-indigo-600 transition-colors" onClick={onBack}>Branch Staff</span>
                            <ChevronRight size={10} />
                            <span className="font-semibold text-slate-700 dark:text-slate-300">Employee Detail</span>
                        </div>
                        <h1 className="text-xl font-black text-slate-900 dark:text-white">{staff.name}</h1>
                    </div>
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                    <span className={cn('text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1', sc.badge)}>
                        <div className={cn('w-1.5 h-1.5 rounded-full', sc.dot)} />{sc.label}
                    </span>
                    <span className="text-[10px] font-bold px-2.5 py-1 rounded-full text-white" style={{ background: color }}>{staff.dept}</span>
                    {[{ l: 'Export', i: <Download size={12} /> }, { l: 'Refresh', i: <RefreshCw size={12} /> }].map(b => (
                        <button key={b.l} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm">{b.i}{b.l}</button>
                    ))}
                </div>
            </motion.div>

            {/* Hero Banner */}
            <motion.div {...fd(0.04)} className="relative rounded-2xl overflow-hidden shadow-xl p-6" style={{ background: `linear-gradient(135deg,${color}ee,${color}77)` }}>
                <div className="absolute inset-0 opacity-10">
                    {[...Array(3)].map((_, i) => (
                        <div key={i} className="absolute rounded-full border-2 border-white" style={{ width: 80 + i * 100, height: 80 + i * 100, bottom: -30, right: -10 + i * 20 }} />
                    ))}
                </div>
                <div className="relative grid sm:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
                    <div className="lg:col-span-2 flex items-center gap-4">
                        <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center text-2xl font-black text-white flex-shrink-0">{initials}</div>
                        <div>
                            <p className="text-white font-black text-xl">{staff.name}</p>
                            <p className="text-white/80 text-sm">{staff.role}</p>
                            <p className="text-white/60 text-xs mt-0.5 flex items-center gap-1"><MapPin size={10} />{staff.branch} · {staff.region}</p>
                        </div>
                    </div>
                    {[
                        { l: 'Attendance', v: `${staff.attendance}%` },
                        { l: 'Performance', v: `${staff.performance}%` },
                        { l: 'Rating', v: `${staff.rating}/5` },
                        { l: 'Salary', v: `₹${(staff.salary / 1000).toFixed(0)}K/mo` },
                    ].map(k => (
                        <div key={k.l} className="text-center">
                            <p className="text-white/60 text-xs">{k.l}</p>
                            <p className="text-white font-black text-2xl">{k.v}</p>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* KPI Strip */}
            <motion.div {...fd(0.07)} className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {[
                    { l: 'Employee ID', v: staff.id, c: 'text-slate-700 dark:text-slate-300' },
                    { l: 'Experience', v: `${staff.exp} Yrs`, c: 'text-indigo-600' },
                    { l: 'Joined', v: staff.joined, c: 'text-slate-700 dark:text-slate-300' },
                    { l: 'Department', v: staff.dept, c: 'text-slate-700 dark:text-slate-300' },
                    { l: 'Branch', v: staff.branch, c: 'text-slate-600 dark:text-slate-400' },
                    { l: 'Region', v: staff.region, c: 'text-slate-600 dark:text-slate-400' },
                    { l: 'Performance', v: `${staff.performance}%`, c: staff.performance > 85 ? 'text-emerald-600' : 'text-amber-600' },
                    { l: 'Attendance', v: `${staff.attendance}%`, c: staff.attendance > 90 ? 'text-emerald-600' : 'text-amber-600' },
                ].map(k => (
                    <div key={k.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-3">
                        <p className="text-[9px] text-slate-400 uppercase tracking-wide mb-0.5">{k.l}</p>
                        <p className={cn('text-xs font-black truncate', k.c)}>{k.v}</p>
                    </div>
                ))}
            </motion.div>

            {/* Tabs */}
            <motion.div {...fd(0.09)} className="flex gap-1 p-1 bg-slate-100 dark:bg-neutral-800 rounded-2xl w-fit overflow-x-auto">
                {tabs.map(t => (
                    <button key={t.key} onClick={() => setTab(t.key)}
                        className={cn('flex items-center gap-1.5 px-4 py-2 text-xs font-semibold rounded-xl whitespace-nowrap transition-all',
                            tab === t.key ? 'bg-white dark:bg-neutral-900 text-slate-800 dark:text-white shadow-sm' : 'text-slate-500 hover:text-slate-700 dark:hover:text-slate-300')}>
                        {t.icon}{t.label}
                    </button>
                ))}
            </motion.div>

            {/* OVERVIEW TAB */}
            {tab === 'overview' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                        {/* Contact Info */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Contact Information</p>
                            <div className="space-y-3">
                                {[
                                    { icon: <Phone size={13} className="text-indigo-500" />, l: 'Phone', v: staff.phone },
                                    { icon: <Mail size={13} className="text-emerald-500" />, l: 'Email', v: staff.email },
                                    { icon: <MapPin size={13} className="text-amber-500" />, l: 'Branch', v: staff.branch },
                                    { icon: <Shield size={13} className="text-rose-500" />, l: 'Department', v: staff.dept },
                                    { icon: <Briefcase size={13} className="text-sky-500" />, l: 'Role', v: staff.role },
                                    { icon: <Calendar size={13} className="text-violet-500" />, l: 'Joined', v: staff.joined },
                                ].map(r => (
                                    <div key={r.l} className="flex items-center gap-3 p-2.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50">
                                        <div className="w-7 h-7 rounded-lg bg-white dark:bg-neutral-800 flex items-center justify-center flex-shrink-0 shadow-sm">{r.icon}</div>
                                        <div className="min-w-0">
                                            <p className="text-[9px] text-slate-400 uppercase tracking-wide">{r.l}</p>
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 truncate">{r.v}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Metrics */}
                        <div className="space-y-4">
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">Performance Metrics</p>
                                {[
                                    { l: 'Attendance', v: staff.attendance, c: staff.attendance > 90 ? '#10b981' : '#f59e0b' },
                                    { l: 'Performance Score', v: staff.performance, c: staff.performance > 85 ? '#6366f1' : '#f59e0b' },
                                ].map(m => (
                                    <div key={m.l} className="mb-3">
                                        <div className="flex justify-between mb-1"><span className="text-xs text-slate-500">{m.l}</span><span className="text-xs font-bold" style={{ color: m.c }}>{m.v}%</span></div>
                                        <div className="h-2.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <motion.div className="h-full rounded-full" initial={{ width: 0 }} animate={{ width: `${m.v}%` }} transition={{ duration: 0.9 }} style={{ background: m.c }} />
                                        </div>
                                    </div>
                                ))}
                                <div className="flex items-center gap-2 mt-3"><Stars r={staff.rating} /><span className="text-sm font-black text-amber-600">{staff.rating}</span><span className="text-xs text-slate-400">/5.0</span></div>
                            </div>
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">Compensation</p>
                                <p className="text-2xl font-black text-indigo-600">₹{staff.salary.toLocaleString('en-IN')}</p>
                                <p className="text-xs text-slate-400">Monthly CTC</p>
                                <div className="mt-3 pt-3 border-t border-slate-100 dark:border-neutral-800">
                                    <p className="text-[10px] text-slate-400">Annual: <span className="font-bold text-slate-600 dark:text-slate-300">₹{(staff.salary * 12).toLocaleString('en-IN')}</span></p>
                                    <p className="text-[10px] text-slate-400 mt-1">Experience: <span className="font-bold text-slate-600 dark:text-slate-300">{staff.exp} Years</span></p>
                                </div>
                            </div>
                        </div>

                        {/* Skills Radar */}
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Skill Assessment</p>
                            <p className="text-[11px] text-slate-400 mb-3">Q1 2025 Evaluation</p>
                            <div className="h-[200px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <RadarChart data={skillsRadar}>
                                        <PolarGrid stroke="rgba(0,0,0,0.06)" />
                                        <PolarAngleAxis dataKey="skill" tick={{ fontSize: 9, fill: '#94a3b8' }} />
                                        <Radar isAnimationActive dataKey="val" stroke={color} fill={color} fillOpacity={0.18} strokeWidth={2} />
                                    </RadarChart>
                                </ResponsiveContainer>
                            </div>
                            <div className="grid grid-cols-1 gap-1.5 mt-1">
                                {skillsRadar.map(s => (
                                    <div key={s.skill} className="flex items-center gap-2">
                                        <span className="text-[10px] text-slate-500 w-28 flex-shrink-0">{s.skill}</span>
                                        <div className="flex-1 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                                            <div className="h-full rounded-full" style={{ width: `${s.val}%`, background: color }} />
                                        </div>
                                        <span className="text-[10px] font-bold text-slate-500 w-6 text-right">{s.val}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* PERFORMANCE TAB */}
            {tab === 'performance' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { l: 'Current Score', v: `${staff.performance}%`, c: staff.performance > 85 ? 'text-emerald-600' : 'text-amber-600', sub: 'Feb 2025' },
                            { l: 'Best Month', v: `${staff.performance + 2}%`, c: 'text-indigo-600', sub: 'Jan 2025' },
                            { l: 'Rating', v: `${staff.rating}/5`, c: 'text-amber-600', sub: 'Peer rated' },
                        ].map(s => (
                            <div key={s.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 text-center">
                                <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{s.l}</p>
                                <p className={cn('text-3xl font-black', s.c)}>{s.v}</p>
                                <p className="text-[10px] text-slate-400 mt-1">{s.sub}</p>
                            </div>
                        ))}
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Performance Trend — Sep to Feb 2025</p>
                        <p className="text-[11px] text-slate-400 mb-4">Monthly performance score (%)</p>
                        <div className="h-[180px]">
                            <ResponsiveContainer width="100%" height="100%">
                                <LineChart data={monthlyPerf} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                    <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                    <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[50, 100]} unit="%" />
                                    <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}%`, 'Score']} />
                                    <Line isAnimationActive dataKey="score" name="Score" stroke={color} strokeWidth={2.5} dot={{ fill: color, r: 4 }} />
                                </LineChart>
                            </ResponsiveContainer>
                        </div>
                    </div>
                    {/* Review History */}
                    <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Review History</p>
                        <div className="space-y-2">
                            {[
                                { date: 'Jan 2025', reviewer: 'Zone Manager', score: staff.performance + 1, comment: 'Excellent consistency, target-driven mindset.' },
                                { date: 'Oct 2024', reviewer: 'Branch Head', score: staff.performance - 2, comment: 'Good team player. Improve loan closure rate.' },
                                { date: 'Jul 2024', reviewer: 'HR Panel', score: staff.performance - 5, comment: 'On track. Attend advanced compliance training.' },
                            ].map((r, i) => (
                                <div key={i} className="flex gap-3 p-3.5 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <div className={cn('w-1 rounded-full flex-shrink-0', r.score > 85 ? 'bg-emerald-500' : 'bg-amber-500')} />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex justify-between mb-0.5">
                                            <span className="text-xs font-bold text-slate-700 dark:text-slate-300">{r.date} Review</span>
                                            <span className="text-xs font-black text-indigo-600">{r.score}%</span>
                                        </div>
                                        <p className="text-[10px] text-slate-400">By: {r.reviewer}</p>
                                        <p className="text-[11px] text-slate-500 mt-1 italic">"{r.comment}"</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ATTENDANCE TAB */}
            {tab === 'attendance' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <div className="grid sm:grid-cols-3 gap-4">
                        {[
                            { l: 'Feb Attendance', v: `${staff.attendance}%`, c: staff.attendance > 90 ? 'text-emerald-600' : 'text-amber-600', sub: '22/24 working days' },
                            { l: 'Leaves Used', v: '5', c: 'text-amber-600', sub: 'of 24 annual leaves' },
                            { l: 'Avg Working Hrs', v: '8.9h/day', c: 'text-indigo-600', sub: 'Feb 2025' },
                        ].map(s => (
                            <div key={s.l} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 text-center">
                                <p className="text-[10px] text-slate-400 uppercase tracking-wide mb-1">{s.l}</p>
                                <p className={cn('text-3xl font-black', s.c)}>{s.v}</p>
                                <p className="text-[10px] text-slate-400 mt-1">{s.sub}</p>
                            </div>
                        ))}
                    </div>
                    <div className="grid sm:grid-cols-2 gap-5">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Monthly Attendance — Sep to Feb</p>
                            <p className="text-[11px] text-slate-400 mb-4">Attendance % per month</p>
                            <div className="h-[160px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <AreaChart data={monthlyAtt} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                        <defs><linearGradient id="gAtt2" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor={color} stopOpacity={0.2} /><stop offset="95%" stopColor={color} stopOpacity={0} /></linearGradient></defs>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[60, 100]} unit="%" />
                                        <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}%`, 'Attendance']} />
                                        <Area isAnimationActive dataKey="pct" name="Attendance" stroke={color} strokeWidth={2.5} fill="url(#gAtt2)" dot={{ fill: color, r: 3 }} />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Weekly Working Hours</p>
                            <p className="text-[11px] text-slate-400 mb-4">This week — daily hours logged</p>
                            <div className="h-[160px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    <BarChart data={weeklyHours} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                        <XAxis dataKey="d" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                        <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[0, 12]} />
                                        <Tooltip content={<ChartTip />} formatter={(v: any) => [`${v}h`, 'Hours']} />
                                        <Bar isAnimationActive dataKey="hrs" name="Hours" radius={[4, 4, 0, 0]} barSize={24}>
                                            {weeklyHours.map((_, i) => <Cell key={i} fill={i === 5 ? '#f59e0b' : color} />)}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </div>
                </motion.div>
            )}

            {/* ACTIONS TAB */}
            {tab === 'actions' && (
                <motion.div {...fd(0.1)} className="space-y-5">
                    <AnimatePresence mode="wait">
                        {actionDone ? (
                            <motion.div key="done" initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }}
                                className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-12 flex flex-col items-center gap-4 text-center">
                                <div className="w-16 h-16 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                                    <CheckCircle2 size={28} className="text-emerald-600" />
                                </div>
                                <h3 className="text-base font-black text-slate-900 dark:text-white">Action Submitted</h3>
                                <p className="text-sm text-slate-500"><span className="font-bold">{actionDone}</span> for {staff.name}</p>
                                <p className="text-[10px] font-mono text-slate-400">Ref: HR-{Date.now().toString().slice(-8)}</p>
                                <button onClick={() => setActionDone(null)} className="px-5 py-2.5 text-xs font-bold rounded-xl text-white shadow-md" style={{ background: `linear-gradient(135deg,${color},${color}aa)` }}>Back to Actions</button>
                            </motion.div>
                        ) : (
                            <motion.div key="actions" {...fd(0)} className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                                {[
                                    { label: 'Send Message', desc: 'Send a direct message or announcement to this employee.', icon: <MessageSquare size={18} />, c: 'text-indigo-600', bg: 'bg-indigo-50 dark:bg-indigo-900/20', btn: 'bg-indigo-600 hover:bg-indigo-700' },
                                    { label: 'Schedule Review', desc: 'Schedule a performance review session with HR and manager.', icon: <Calendar size={18} />, c: 'text-emerald-600', bg: 'bg-emerald-50 dark:bg-emerald-900/20', btn: 'bg-emerald-600 hover:bg-emerald-700' },
                                    { label: 'Update Salary', desc: 'Initiate a salary revision or increment request.', icon: <TrendingUp size={18} />, c: 'text-sky-600', bg: 'bg-sky-50 dark:bg-sky-900/20', btn: 'bg-sky-600 hover:bg-sky-700' },
                                    { label: 'Raise Leave', desc: 'Apply or approve leave request on behalf of employee.', icon: <Clock size={18} />, c: 'text-amber-600', bg: 'bg-amber-50 dark:bg-amber-900/20', btn: 'bg-amber-500 hover:bg-amber-600' },
                                    { label: 'Download Report', desc: 'Export full employee performance and HR report as PDF.', icon: <FileText size={18} />, c: 'text-violet-600', bg: 'bg-violet-50 dark:bg-violet-900/20', btn: 'bg-violet-600 hover:bg-violet-700' },
                                    { label: 'Update Profile', desc: 'Edit employee contact, department, or role information.', icon: <Settings size={18} />, c: 'text-rose-600', bg: 'bg-rose-50 dark:bg-rose-900/20', btn: 'bg-rose-600 hover:bg-rose-700' },
                                ].map(a => (
                                    <div key={a.label} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5 flex flex-col gap-3">
                                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', a.bg)}><span className={a.c}>{a.icon}</span></div>
                                        <div><p className="text-sm font-bold text-slate-800 dark:text-white">{a.label}</p><p className="text-xs text-slate-500 mt-0.5">{a.desc}</p></div>
                                        <button onClick={() => setActionDone(a.label)} className={cn('flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white transition-all mt-auto', a.btn)}>{a.icon} Execute</button>
                                    </div>
                                ))}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </div>
    );
}
