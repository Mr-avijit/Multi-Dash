import React, { useState } from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';
import { Users, Building2, ChevronRight, Download, RefreshCw, Search, UserCheck, Clock, Star, TrendingUp, ArrowUpRight, ArrowDownRight, Award, MapPin, ChevronLeft } from 'lucide-react';
import { AreaChart, Area, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StaffDetailPage, { type StaffFull } from './StaffDetailPage';
import AddStaffPage from './AddStaffPage';

const STAFF = [
    { id: 'EMP-001', name: 'Amit Shah', role: 'Branch Manager', dept: 'Management', branch: 'HQ – Mumbai', region: 'West', status: 'active', attendance: 97, performance: 94, salary: 180000, exp: 14, rating: 4.9, joined: '2011-03-15', phone: '+91 98200 11001', email: 'amit.shah@finbank.in' },
    { id: 'EMP-002', name: 'Priya Nair', role: 'Branch Manager', dept: 'Management', branch: 'Connaught Place', region: 'North', status: 'active', attendance: 95, performance: 91, salary: 165000, exp: 11, rating: 4.7, joined: '2013-07-01', phone: '+91 98200 11002', email: 'priya.nair@finbank.in' },
    { id: 'EMP-003', name: 'Rajan Pillai', role: 'Senior Loan Officer', dept: 'Loans', branch: 'Koramangala', region: 'South', status: 'active', attendance: 92, performance: 87, salary: 120000, exp: 9, rating: 4.3, joined: '2015-01-20', phone: '+91 98200 11003', email: 'rajan.p@finbank.in' },
    { id: 'EMP-004', name: 'Sunita Rao', role: 'Branch Manager', dept: 'Management', branch: 'Banjara Hills', region: 'South', status: 'active', attendance: 96, performance: 90, salary: 160000, exp: 12, rating: 4.6, joined: '2012-09-10', phone: '+91 98200 11004', email: 'sunita.rao@finbank.in' },
    { id: 'EMP-005', name: 'Viral Mehta', role: 'Relationship Manager', dept: 'Customer', branch: 'SG Highway', region: 'West', status: 'active', attendance: 89, performance: 83, salary: 95000, exp: 6, rating: 4.2, joined: '2018-04-05', phone: '+91 98200 11005', email: 'viral.m@finbank.in' },
    { id: 'EMP-006', name: 'Debashis Roy', role: 'Operations Head', dept: 'Operations', branch: 'Salt Lake', region: 'East', status: 'on-leave', attendance: 74, performance: 78, salary: 130000, exp: 10, rating: 3.9, joined: '2014-11-15', phone: '+91 98200 11006', email: 'debashis.r@finbank.in' },
    { id: 'EMP-007', name: 'Karthik Iyer', role: 'Teller Supervisor', dept: 'Operations', branch: 'Alwarpet', region: 'South', status: 'active', attendance: 91, performance: 80, salary: 88000, exp: 7, rating: 3.7, joined: '2017-06-20', phone: '+91 98200 11007', email: 'karthik.i@finbank.in' },
    { id: 'EMP-008', name: 'Meera Krishnan', role: 'Credit Analyst', dept: 'Loans', branch: 'Jubilee Hills', region: 'South', status: 'active', attendance: 88, performance: 76, salary: 102000, exp: 5, rating: 3.5, joined: '2019-08-12', phone: '+91 98200 11008', email: 'meera.k@finbank.in' },
    { id: 'EMP-009', name: 'Sanjay Desai', role: 'Branch Manager', dept: 'Management', branch: 'Airport Road', region: 'West', status: 'active', attendance: 98, performance: 96, salary: 172000, exp: 13, rating: 4.8, joined: '2012-01-10', phone: '+91 98200 11009', email: 'sanjay.d@finbank.in' },
    { id: 'EMP-010', name: 'Rohan Shah', role: 'Compliance Officer', dept: 'Compliance', branch: 'Navrangpura', region: 'West', status: 'active', attendance: 94, performance: 88, salary: 115000, exp: 8, rating: 4.4, joined: '2016-03-22', phone: '+91 98200 11010', email: 'rohan.s@finbank.in' },
    { id: 'EMP-011', name: 'Lakshmi Patel', role: 'Customer Service Rep', dept: 'Customer', branch: 'HQ – Mumbai', region: 'West', status: 'inactive', attendance: 62, performance: 65, salary: 72000, exp: 3, rating: 3.2, joined: '2021-09-01', phone: '+91 98200 11011', email: 'lakshmi.p@finbank.in' },
    { id: 'EMP-012', name: 'Arjun Menon', role: 'IT Support Analyst', dept: 'IT', branch: 'HQ – Mumbai', region: 'West', status: 'active', attendance: 93, performance: 85, salary: 98000, exp: 5, rating: 4.1, joined: '2019-12-15', phone: '+91 98200 11012', email: 'arjun.m@finbank.in' },
];

const DEPT_DATA = [
    { dept: 'Management', count: 4, color: '#6366f1' }, { dept: 'Loans', count: 2, color: '#10b981' },
    { dept: 'Operations', count: 2, color: '#f59e0b' }, { dept: 'Customer', count: 2, color: '#3b82f6' },
    { dept: 'Compliance', count: 1, color: '#ec4899' }, { dept: 'IT', count: 1, color: '#8b5cf6' },
];

const ATTEND_TREND = [
    { m: 'Sep', avg: 89.2 }, { m: 'Oct', avg: 90.4 }, { m: 'Nov', avg: 91.8 },
    { m: 'Dec', avg: 88.6 }, { m: 'Jan', avg: 92.1 }, { m: 'Feb', avg: 91.4 },
];

const PERF_DIST = [
    { range: '60–70', count: 1 }, { range: '70–80', count: 2 }, { range: '80–90', count: 5 }, { range: '90–100', count: 4 },
];

const ST: Record<string, { badge: string; dot: string; label: string }> = {
    active: { badge: 'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200 dark:bg-emerald-900/20 dark:text-emerald-400', dot: 'bg-emerald-500', label: 'Active' },
    'on-leave': { badge: 'bg-amber-50 text-amber-700 ring-1 ring-amber-200 dark:bg-amber-900/20 dark:text-amber-400', dot: 'bg-amber-500 animate-pulse', label: 'On Leave' },
    inactive: { badge: 'bg-rose-50 text-rose-700 ring-1 ring-rose-200 dark:bg-rose-900/20 dark:text-rose-400', dot: 'bg-rose-500', label: 'Inactive' },
};

const DEPT_COLORS: Record<string, string> = { Management: '#6366f1', Loans: '#10b981', Operations: '#f59e0b', Customer: '#3b82f6', Compliance: '#ec4899', IT: '#8b5cf6' };

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.38, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const Tip = ({ active, payload, label }: any) => {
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
    return <div className="flex gap-0.5">{[1, 2, 3, 4, 5].map(s => <Star key={s} size={9} className={s <= Math.round(r) ? 'text-amber-400 fill-amber-400' : 'text-slate-200 dark:text-neutral-700'} />)}</div>;
}

const PAGE_SIZE = 6;

export default function BranchStaff() {
    const [search, setSearch] = useState('');
    const [dept, setDept] = useState('All');
    const [status, setStatus] = useState('All');
    const [page, setPage] = useState(1);
    const [selected, setSelected] = useState<StaffFull | null>(null);
    const [addStaff, setAddStaff] = useState(false);

    const filtered = STAFF.filter(s =>
        (dept === 'All' || s.dept === dept) &&
        (status === 'All' || s.status === status) &&
        (!search || s.name.toLowerCase().includes(search.toLowerCase()) || s.role.toLowerCase().includes(search.toLowerCase()) || s.branch.toLowerCase().includes(search.toLowerCase()))
    );

    const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
    const safePage = Math.min(page, totalPages);
    const paginated = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);

    const active = STAFF.filter(s => s.status === 'active').length;
    const onLeave = STAFF.filter(s => s.status === 'on-leave').length;
    const inactive = STAFF.filter(s => s.status === 'inactive').length;
    const avgAtt = (STAFF.reduce((sum, s) => sum + s.attendance, 0) / STAFF.length).toFixed(1);
    const avgPerf = (STAFF.reduce((sum, s) => sum + s.performance, 0) / STAFF.length).toFixed(1);
    const avgRating = (STAFF.reduce((sum, s) => sum + s.rating, 0) / STAFF.length).toFixed(1);

    const handleFilter = (type: 'dept' | 'status', val: string) => {
        type === 'dept' ? setDept(val) : setStatus(val);
        setPage(1);
    };

    // ── Early returns AFTER all hooks ──
    if (addStaff) return <AddStaffPage onBack={() => setAddStaff(false)} />;
    if (selected) return <StaffDetailPage staff={selected} onBack={() => setSelected(null)} />;

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5"><Building2 size={11} /><span className="font-medium text-slate-500">Branch Management</span><ChevronRight size={12} /><span className="font-semibold text-slate-700 dark:text-slate-300">Branch Staff</span></div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}><Users size={18} /></div>
                        Branch Staff
                    </h1>
                    <p className="text-xs text-slate-400 mt-1"><span className="font-semibold text-emerald-600">{active} active</span> · <span className="text-amber-500 font-semibold">{onLeave} on leave</span> · <span className="text-rose-500 font-semibold">{inactive} inactive</span><span className="ml-2 text-[10px] bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 px-2 py-0.5 rounded-full font-semibold">Live · Feb 2025</span></p>
                </div>
                <div className="flex gap-2 flex-wrap">
                    {[{ l: 'Export', i: <Download size={12} /> }, { l: 'Refresh', i: <RefreshCw size={12} /> }].map(b => (
                        <button key={b.l} className="flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 shadow-sm">{b.i}{b.l}</button>
                    ))}
                    <button className="flex items-center gap-1.5 px-4 py-2 text-xs font-bold rounded-xl text-white shadow-md" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }} onClick={() => setAddStaff(true)}><Users size={12} />Add Staff</button>
                </div>
            </motion.div>

            {/* KPIs */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
                {[
                    { l: 'Total Staff', v: STAFF.length.toString(), d: '+3 this quarter', up: true, g: 'from-indigo-500 to-indigo-700', i: <Users size={14} /> },
                    { l: 'Active', v: active.toString(), d: `${((active / STAFF.length) * 100).toFixed(0)}% workforce`, up: true, g: 'from-emerald-500 to-teal-600', i: <UserCheck size={14} /> },
                    { l: 'On Leave', v: onLeave.toString(), d: 'This week', up: false, g: 'from-amber-500 to-orange-600', i: <Clock size={14} /> },
                    { l: 'Avg Attendance', v: `${avgAtt}%`, d: '+2.1pp MoM', up: true, g: 'from-sky-500 to-blue-600', i: <TrendingUp size={14} /> },
                    { l: 'Avg Performance', v: `${avgPerf}%`, d: '+1.4pp MoM', up: true, g: 'from-violet-500 to-purple-600', i: <Award size={14} /> },
                    { l: 'Avg Rating', v: `${avgRating}/5`, d: '+0.2 MoM', up: true, g: 'from-rose-400 to-rose-600', i: <Star size={14} /> },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(0.04 + i * 0.025)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:shadow-md transition-all p-4">
                        <div className="flex items-center justify-between mb-3">
                            <div className={cn('w-8 h-8 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm', k.g)}>{k.i}</div>
                            <span className={cn('text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-0.5', k.up ? 'bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20' : 'bg-red-50 text-red-600 dark:bg-red-900/20')}>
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
                {/* Dept Pie */}
                <motion.div {...fd(0.16)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Staff by Department</p>
                    <p className="text-[11px] text-slate-400 mb-3">Headcount distribution</p>
                    <div className="h-[150px] relative">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart><Pie data={DEPT_DATA} cx="50%" cy="50%" innerRadius={45} outerRadius={65} dataKey="count" paddingAngle={3}>{DEPT_DATA.map((d, i) => <Cell key={i} fill={d.color} />)}</Pie><Tooltip /></PieChart>
                        </ResponsiveContainer>
                        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"><span className="text-xl font-black text-slate-800 dark:text-white">{STAFF.length}</span><span className="text-[10px] text-slate-400">Total</span></div>
                    </div>
                    <div className="grid grid-cols-2 gap-1.5 mt-3">
                        {DEPT_DATA.map(d => (<div key={d.dept} className="flex items-center gap-1.5"><div className="w-2 h-2 rounded-full" style={{ background: d.color }} /><span className="text-[10px] text-slate-500">{d.dept}</span><span className="text-[10px] font-black ml-auto text-slate-700 dark:text-slate-300">{d.count}</span></div>))}
                    </div>
                </motion.div>

                {/* Attendance Trend */}
                <motion.div {...fd(0.18)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Attendance Trend</p>
                    <p className="text-[11px] text-slate-400 mb-3">Network avg — Sep to Feb</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={ATTEND_TREND} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <defs><linearGradient id="gAtt" x1="0" y1="0" x2="0" y2="1"><stop offset="5%" stopColor="#6366f1" stopOpacity={0.2} /><stop offset="95%" stopColor="#6366f1" stopOpacity={0} /></linearGradient></defs>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} domain={[80, 100]} unit="%" />
                                <Tooltip content={<Tip />} formatter={(v: any) => [`${v}%`, 'Attendance']} />
                                <Area isAnimationActive dataKey="avg" name="Attendance" stroke="#6366f1" strokeWidth={2.5} fill="url(#gAtt)" dot={{ fill: '#6366f1', r: 3 }} />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>

                {/* Performance Distribution */}
                <motion.div {...fd(0.2)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                    <p className="text-sm font-bold text-slate-800 dark:text-white mb-0.5">Performance Distribution</p>
                    <p className="text-[11px] text-slate-400 mb-3">Staff count by score band</p>
                    <div className="h-[180px]">
                        <ResponsiveContainer width="100%" height="100%">
                            <BarChart data={PERF_DIST} margin={{ top: 5, right: 5, left: -22, bottom: 0 }}>
                                <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                <XAxis dataKey="range" tick={{ fontSize: 9, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} allowDecimals={false} />
                                <Tooltip content={<Tip />} />
                                <Bar isAnimationActive dataKey="count" name="Staff" radius={[4, 4, 0, 0]} barSize={28}>
                                    {PERF_DIST.map((_, i) => <Cell key={i} fill={['#ef4444', '#f59e0b', '#6366f1', '#10b981'][i]} />)}
                                </Bar>
                            </BarChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* Top Performers */}
            <motion.div {...fd(0.22)}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2"><Award size={12} className="text-amber-500" />Top Performers</p>
                <div className="grid sm:grid-cols-3 gap-4">
                    {STAFF.sort((a, b) => b.performance - a.performance).slice(0, 3).map((s, i) => {
                        const medals = ['🥇', '🥈', '🥉'];
                        const borders = ['border-amber-300 from-amber-50 to-orange-50 dark:from-amber-900/20 dark:to-orange-900/10', 'border-slate-300 from-slate-50 to-slate-100 dark:from-neutral-800/60 dark:to-neutral-800/40', 'border-orange-300 from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/10'];
                        return (
                            <motion.div key={s.id} {...fd(0.23 + i * 0.05)} whileHover={{ y: -3 }} onClick={() => setSelected(s)}
                                className={cn('cursor-pointer rounded-2xl border-2 bg-gradient-to-br p-4 shadow-sm hover:shadow-lg transition-all', borders[i])}>
                                <div className="flex justify-between mb-2"><span className="text-2xl">{medals[i]}</span><Stars r={s.rating} /></div>
                                <p className="text-sm font-black text-slate-800 dark:text-white">{s.name}</p>
                                <p className="text-[10px] text-slate-500 mb-3">{s.role} · {s.branch}</p>
                                <div className="grid grid-cols-2 gap-2">
                                    {[{ l: 'Score', v: `${s.performance}%`, c: 'text-indigo-600' }, { l: 'Attend.', v: `${s.attendance}%`, c: 'text-emerald-600' }].map(m => (
                                        <div key={m.l} className="bg-white/60 dark:bg-neutral-900/40 rounded-xl p-2 text-center"><p className="text-[9px] text-slate-400">{m.l}</p><p className={cn('text-sm font-black', m.c)}>{m.v}</p></div>
                                    ))}
                                </div>
                            </motion.div>
                        );
                    })}
                </div>
            </motion.div>

            {/* Staff Directory */}
            <motion.div {...fd(0.26)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                {/* Toolbar */}
                <div className="flex flex-wrap items-center gap-3 p-5 border-b border-slate-100 dark:border-neutral-800">
                    <div className="flex items-center gap-2 flex-1 min-w-0 bg-slate-50 dark:bg-neutral-800 rounded-xl px-3 py-2">
                        <Search size={13} className="text-slate-400" />
                        <input className="flex-1 bg-transparent text-xs text-slate-700 dark:text-slate-300 placeholder-slate-400 outline-none" placeholder="Search by name, role, branch..." value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} />
                    </div>
                    <div className="flex gap-1 flex-wrap">
                        {['All', 'Management', 'Loans', 'Operations', 'Customer', 'Compliance', 'IT'].map(d => (
                            <button key={d} onClick={() => handleFilter('dept', d)} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg transition-all border', dept === d ? 'bg-indigo-600 text-white border-indigo-600' : 'border-slate-200 dark:border-neutral-700 text-slate-500 bg-white dark:bg-neutral-800 hover:bg-slate-50')}>{d}</button>
                        ))}
                    </div>
                    <div className="flex gap-1">
                        {['All', 'active', 'on-leave', 'inactive'].map(s => (
                            <button key={s} onClick={() => handleFilter('status', s)} className={cn('px-2.5 py-1 text-[10px] font-bold rounded-lg capitalize transition-all border', status === s ? 'bg-slate-800 text-white border-slate-800 dark:bg-white dark:text-slate-900' : 'border-slate-200 dark:border-neutral-700 text-slate-500 bg-white dark:bg-neutral-800 hover:bg-slate-50')}>{s}</button>
                        ))}
                    </div>
                    <span className="text-[11px] text-slate-400 font-semibold">{filtered.length} staff</span>
                </div>

                {/* Table */}
                <div className="overflow-x-auto">
                    <table className="w-full text-left min-w-[860px]">
                        <thead>
                            <tr className="bg-slate-50/80 dark:bg-neutral-800/40 border-b border-slate-100 dark:border-neutral-800">
                                {['Employee', 'Role / Dept', 'Branch', 'Attendance', 'Performance', 'Rating', 'Status', ''].map(h => (
                                    <th key={h} className="text-[10px] font-semibold text-slate-400 py-3 pl-4 pr-2 whitespace-nowrap uppercase tracking-wider">{h}</th>
                                ))}
                            </tr>
                        </thead>
                        <tbody>
                            {paginated.map((s, i) => {
                                const st = ST[s.status];
                                return (
                                    <motion.tr key={s.id} initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.04 }}
                                        onClick={() => setSelected(s)}
                                        className="border-b border-slate-50 dark:border-neutral-800/50 last:border-0 hover:bg-indigo-50/20 dark:hover:bg-indigo-900/5 cursor-pointer group transition-colors">
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-2.5">
                                                <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white text-[10px] font-black flex-shrink-0 shadow-sm" style={{ background: `linear-gradient(135deg,${DEPT_COLORS[s.dept] ?? '#6366f1'},${DEPT_COLORS[s.dept] ?? '#6366f1'}99)` }}>
                                                    {s.name.split(' ').map(n => n[0]).join('')}
                                                </div>
                                                <div>
                                                    <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{s.name}</p>
                                                    <p className="text-[9px] text-slate-400 font-mono">{s.id}</p>
                                                </div>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2"><p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300">{s.role}</p><p className="text-[10px]" style={{ color: DEPT_COLORS[s.dept] }}>{s.dept}</p></td>
                                        <td className="py-3.5 pl-4 pr-2"><p className="text-[11px] text-slate-600 dark:text-slate-400 flex items-center gap-1"><MapPin size={9} />{s.branch}</p></td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-14 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${s.attendance}%`, background: s.attendance > 90 ? '#10b981' : '#f59e0b' }} /></div>
                                                <span className={cn('text-[10px] font-bold', s.attendance > 90 ? 'text-emerald-600' : 'text-amber-600')}>{s.attendance}%</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2">
                                            <div className="flex items-center gap-2">
                                                <div className="w-14 h-1.5 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden"><div className="h-full rounded-full" style={{ width: `${s.performance}%`, background: s.performance > 85 ? '#6366f1' : s.performance > 75 ? '#f59e0b' : '#ef4444' }} /></div>
                                                <span className="text-[10px] font-bold text-indigo-600">{s.performance}%</span>
                                            </div>
                                        </td>
                                        <td className="py-3.5 pl-4 pr-2"><Stars r={s.rating} /></td>
                                        <td className="py-3.5 pl-4 pr-2"><span className={cn('text-[10px] font-bold px-2 py-0.5 rounded-full flex items-center gap-1 w-fit', st.badge)}><div className={cn('w-1.5 h-1.5 rounded-full', st.dot)} />{st.label}</span></td>
                                        <td className="py-3.5 pl-2 pr-4"><button className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 text-slate-400 hover:text-indigo-600 transition-all"><ChevronRight size={13} /></button></td>
                                    </motion.tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between p-4 border-t border-slate-100 dark:border-neutral-800">
                    <p className="text-[11px] text-slate-400">Showing <span className="font-bold text-slate-600 dark:text-slate-300">{(safePage - 1) * PAGE_SIZE + 1}–{Math.min(safePage * PAGE_SIZE, filtered.length)}</span> of <span className="font-bold text-slate-600 dark:text-slate-300">{filtered.length}</span> staff</p>
                    <div className="flex items-center gap-2">
                        <button onClick={() => setPage(p => Math.max(1, p - 1))} disabled={safePage === 1} className={cn('flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-xl border transition-all', safePage === 1 ? 'border-slate-100 dark:border-neutral-800 text-slate-300 cursor-not-allowed' : 'border-slate-200 dark:border-neutral-700 text-slate-600 bg-white dark:bg-neutral-900 hover:bg-slate-50')}><ChevronLeft size={12} />Prev</button>
                        <div className="flex gap-1">
                            {Array.from({ length: totalPages }).map((_, i) => (
                                <button key={i} onClick={() => setPage(i + 1)} className={cn('w-7 h-7 rounded-lg text-[11px] font-bold transition-all', safePage === i + 1 ? 'bg-indigo-600 text-white shadow-sm' : 'bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-700 text-slate-500 hover:bg-slate-50')}>{i + 1}</button>
                            ))}
                        </div>
                        <button onClick={() => setPage(p => Math.min(totalPages, p + 1))} disabled={safePage === totalPages} className={cn('flex items-center gap-1 px-3 py-1.5 text-xs font-bold rounded-xl border transition-all', safePage === totalPages ? 'border-slate-100 dark:border-neutral-800 text-slate-300 cursor-not-allowed' : 'border-slate-200 dark:border-neutral-700 text-slate-600 bg-white dark:bg-neutral-900 hover:bg-slate-50')}>Next<ChevronRight size={12} /></button>
                    </div>
                </div>
            </motion.div>
        </div>
    );
}
