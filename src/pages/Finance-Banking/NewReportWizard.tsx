import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    ArrowLeft, ChevronRight, CheckCircle2, Download, Play,
    Sliders, FileText, BarChart2, TrendingUp, PieChart as PieIcon,
    Landmark, CreditCard, Shield, Users, Filter, ChevronDown,
    ChevronUp, Calendar, Bell, Save, Plus, Table as TableIcon
} from 'lucide-react';
import {
    BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip,
    ResponsiveContainer, AreaChart, Area, PieChart, Pie, Cell
} from 'recharts';

interface Props { onClose: () => void; }

const STEPS = ['Report Type', 'Fields & Filters', 'Visualization', 'Schedule & Delivery', 'Review & Save'];
const MODULES = {
    Loans: { icon: <Landmark size={18} />, color: '#1d4ed8', fields: ['Loan ID', 'Borrower Name', 'Category', 'Status', 'Principal', 'Outstanding', 'EMI', 'Interest Rate', 'Tenure', 'Branch', 'DPD', 'NPA Flag', 'Disbursement Date'] },
    Cards: { icon: <CreditCard size={18} />, color: '#7c3aed', fields: ['Card No', 'Holder Name', 'Card Type', 'Status', 'Credit Limit', 'Amount Used', 'Utilization %', 'Branch', 'Fraud Alerts', 'Reward Points'] },
    Compliance: { icon: <Shield size={18} />, color: '#059669', fields: ['Filing Ref', 'Filing Name', 'Regulator', 'Status', 'Due Date', 'Submitted Date', 'Officer', 'Penalty', 'Frequency'] },
    Customers: { icon: <Users size={18} />, color: '#0ea5e9', fields: ['Customer ID', 'Name', 'Segment', 'Risk Score', 'KYC Status', 'LTV', 'Products Held', 'Branch', 'City'] },
    Branches: { icon: <BarChart2 size={18} />, color: '#f59e0b', fields: ['Branch Name', 'City', 'Region', 'Grade', 'Manager', 'Staff Count', 'Deposits', 'Loans', 'Revenue', 'Collection %'] },
    AML: { icon: <Shield size={18} />, color: '#ef4444', fields: ['Customer ID', 'Name', 'Risk Level', 'STR Count', 'CTR Count', 'Transaction Pattern', 'Last Review', 'Case Status'] },
};
const VIZ_OPTIONS = [
    { key: 'table', label: 'Data Table', icon: <TableIcon size={18} />, desc: 'Row-by-row grid — best for detailed analysis' },
    { key: 'bar', label: 'Bar Chart', icon: <BarChart2 size={18} />, desc: 'Compare values across categories' },
    { key: 'area', label: 'Area / Trend', icon: <TrendingUp size={18} />, desc: 'Show trends over time' },
    { key: 'pie', label: 'Pie / Donut', icon: <PieIcon size={18} />, desc: 'Proportional distribution view' },
];
const PREVIEW_DATA = [
    { m: 'Sep', v: 4820 }, { m: 'Oct', v: 5340 }, { m: 'Nov', v: 4980 },
    { m: 'Dec', v: 6120 }, { m: 'Jan', v: 5720 }, { m: 'Feb', v: 6480 },
];
const PIE_DATA = [
    { name: 'Active', value: 68, fill: '#1d4ed8' },
    { name: 'NPA', value: 12, fill: '#ef4444' },
    { name: 'Closed', value: 20, fill: '#64748b' },
];
const inputCls = 'w-full text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-700 dark:text-slate-300 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-400/40';
const fd = (d = 0) => ({ initial: { opacity: 0, y: 12 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.32, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

export default function NewReportWizard({ onClose }: Props) {
    const [step, setStep] = useState(0);
    const [saving, setSaving] = useState(false);
    const [saved, setSaved] = useState(false);
    const [filterOpen, setFilterOpen] = useState(false);
    const [module, setModule] = useState<keyof typeof MODULES>('Loans');
    const [reportName, setReportName] = useState('');
    const [selected, setSelected] = useState<string[]>(['Loan ID', 'Borrower Name', 'Status', 'Outstanding']);
    const [groupBy, setGroupBy] = useState('Branch');
    const [sortBy, setSortBy] = useState('Outstanding');
    const [viz, setViz] = useState<'table' | 'bar' | 'area' | 'pie'>('bar');
    const [schedule, setSchedule] = useState('Monthly');
    const [format, setFormat] = useState<'PDF' | 'Excel' | 'CSV' | 'JSON'>('PDF');
    const [emailTo, setEmailTo] = useState('');
    const [starred, setStarred] = useState(false);

    const mod = MODULES[module];
    const toggleField = (f: string) =>
        setSelected(prev => prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]);

    const handleSave = () => {
        setSaving(true);
        setTimeout(() => { setSaving(false); setSaved(true); }, 2200);
    };

    if (saved) return (
        <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }}
            className="min-h-[60vh] flex flex-col items-center justify-center gap-6 text-center p-8">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', delay: 0.1 }}
                className="w-20 h-20 rounded-full bg-emerald-100 dark:bg-emerald-900/30 flex items-center justify-center">
                <CheckCircle2 size={36} className="text-emerald-600" />
            </motion.div>
            <div>
                <h2 className="text-xl font-black text-slate-900 dark:text-white mb-2">Report Saved!</h2>
                <p className="text-sm text-slate-500 max-w-sm mx-auto">
                    <strong>{reportName || `${module} Report`}</strong> saved. Schedule: {schedule} · Format: {format}
                </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex items-center gap-2 px-5 py-2.5 text-sm font-bold rounded-xl text-white shadow-md"
                    style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                    <Play size={15} /> Run Now
                </button>
                <button onClick={onClose} className="flex items-center gap-2 px-5 py-2.5 text-sm font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 text-slate-600 hover:bg-slate-50 transition-all">
                    <ArrowLeft size={15} /> Back to Reports
                </button>
            </div>
            <div className="bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800 rounded-2xl p-4 text-xs text-slate-500 space-y-1 max-w-sm w-full text-left">
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Report ID:</span> RPT-{Date.now().toString().slice(-8)}</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Module:</span> {module}</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Fields:</span> {selected.length} selected</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Visualization:</span> {viz}</p>
                <p><span className="font-semibold text-slate-700 dark:text-slate-300">Schedule:</span> {schedule}</p>
            </div>
        </motion.div>
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)} className="flex items-center gap-3">
                <button onClick={onClose} className="w-9 h-9 rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 flex items-center justify-center text-slate-500 hover:text-blue-600 shadow-sm transition-all">
                    <ArrowLeft size={16} />
                </button>
                <div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mb-0.5">
                        <span className="hover:text-blue-600 cursor-pointer" onClick={onClose}>Custom Report Builder</span>
                        <ChevronRight size={11} />
                        <span className="font-semibold text-slate-700 dark:text-slate-300">New Report</span>
                    </div>
                    <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl flex items-center justify-center text-white shadow-md"
                            style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                            <Plus size={14} />
                        </div>
                        New Custom Report
                    </h1>
                </div>
            </motion.div>

            {/* Stepper */}
            <motion.div {...fd(0.06)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                <div className="flex items-center gap-0">
                    {STEPS.map((s, i) => (
                        <React.Fragment key={s}>
                            <div className="flex flex-col items-center gap-1.5 flex-shrink-0">
                                <div className={cn('w-8 h-8 rounded-xl flex items-center justify-center text-xs font-black transition-all',
                                    i < step ? 'bg-emerald-500 text-white' : i === step ? 'text-white shadow-md' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}
                                    style={i === step ? { background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' } : {}}>
                                    {i < step ? <CheckCircle2 size={14} /> : i + 1}
                                </div>
                                <span className={cn('text-[9px] font-semibold whitespace-nowrap hidden sm:block',
                                    i === step ? 'text-blue-600' : i < step ? 'text-emerald-600' : 'text-slate-400')}>{s}</span>
                            </div>
                            {i < STEPS.length - 1 && (
                                <div className={cn('h-0.5 flex-1 mx-1 transition-all', i < step ? 'bg-emerald-400' : 'bg-slate-100 dark:bg-neutral-800')} />
                            )}
                        </React.Fragment>
                    ))}
                </div>
            </motion.div>

            {/* Step panels */}
            <AnimatePresence mode="wait">
                {/* STEP 0 */}
                {step === 0 && (
                    <motion.div key="s0" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="space-y-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Report Name</p>
                            <input className={inputCls} value={reportName} onChange={e => setReportName(e.target.value)} placeholder="e.g. Monthly NPA Risk Summary" />
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Data Module</p>
                            <p className="text-xs text-slate-400 mb-5">Select the source for your report</p>
                            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
                                {(Object.keys(MODULES) as (keyof typeof MODULES)[]).map(m => (
                                    <button key={m} onClick={() => setModule(m)}
                                        className={cn('flex items-center gap-3 p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md',
                                            module === m ? 'border-blue-400 bg-blue-50/60 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800')}>
                                        <div className="w-10 h-10 rounded-xl flex items-center justify-center text-white" style={{ background: MODULES[m].color }}>{MODULES[m].icon}</div>
                                        <div>
                                            <p className="text-xs font-black text-slate-800 dark:text-white">{m}</p>
                                            <p className="text-[10px] text-slate-400">{MODULES[m].fields.length} fields</p>
                                        </div>
                                        {module === m && <CheckCircle2 size={13} className="ml-auto text-blue-500" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* STEP 1 */}
                {step === 1 && (
                    <motion.div key="s1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="grid lg:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <div className="flex items-center justify-between mb-4">
                                <p className="text-sm font-bold text-slate-800 dark:text-white">Select Fields</p>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-blue-50 text-blue-600">{selected.length} selected</span>
                            </div>
                            <div className="space-y-1.5 max-h-80 overflow-y-auto pr-1">
                                {mod.fields.map(f => (
                                    <button key={f} onClick={() => toggleField(f)}
                                        className={cn('w-full flex items-center justify-between px-3 py-2.5 rounded-xl text-xs font-semibold transition-all text-left border',
                                            selected.includes(f) ? 'bg-blue-50 dark:bg-blue-900/20 text-blue-700 border-blue-200' : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 border-transparent')}>
                                        {f}
                                        {selected.includes(f) ? <CheckCircle2 size={13} className="text-blue-500" /> : <Plus size={13} className="text-slate-300" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-4">
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <p className="text-sm font-bold text-slate-800 dark:text-white mb-4">Group &amp; Sort</p>
                                <div className="space-y-3">
                                    <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Group By</label>
                                        <select className={inputCls} value={groupBy} onChange={e => setGroupBy(e.target.value)}>
                                            {['Branch', 'Category', 'Status', 'Region', 'Officer'].map(o => <option key={o}>{o}</option>)}
                                        </select></div>
                                    <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Sort By</label>
                                        <select className={inputCls} value={sortBy} onChange={e => setSortBy(e.target.value)}>
                                            {(selected.length > 0 ? selected : ['—']).map(o => <option key={o}>{o}</option>)}
                                        </select></div>
                                    <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Date Range</label>
                                        <div className="grid grid-cols-2 gap-2">
                                            <input type="date" defaultValue="2025-01-01" className={inputCls} />
                                            <input type="date" defaultValue="2025-03-06" className={inputCls} />
                                        </div></div>
                                </div>
                            </div>
                            <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                                <button onClick={() => setFilterOpen(v => !v)} className="flex items-center justify-between w-full">
                                    <p className="text-sm font-bold text-slate-800 dark:text-white flex items-center gap-2"><Filter size={13} /> Filters</p>
                                    {filterOpen ? <ChevronUp size={14} className="text-slate-400" /> : <ChevronDown size={14} className="text-slate-400" />}
                                </button>
                                <AnimatePresence>
                                    {filterOpen && (
                                        <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                                            <div className="mt-3 space-y-2">
                                                {[
                                                    { l: 'Status', opts: ['All', 'Active', 'NPA', 'Closed'] },
                                                    { l: 'Branch', opts: ['All', 'Mumbai', 'Delhi', 'Bangalore'] },
                                                    { l: 'Region', opts: ['All', 'North', 'South', 'East', 'West'] },
                                                ].map(f => (
                                                    <div key={f.l}>
                                                        <label className="text-[10px] font-semibold text-slate-500 mb-1 block">{f.l}</label>
                                                        <select className={inputCls}>{f.opts.map(o => <option key={o}>{o}</option>)}</select>
                                                    </div>
                                                ))}
                                            </div>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* STEP 2 */}
                {step === 2 && (
                    <motion.div key="s2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }} className="grid lg:grid-cols-2 gap-4">
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-5">Visualization Type</p>
                            <div className="space-y-3">
                                {VIZ_OPTIONS.map(v => (
                                    <button key={v.key} onClick={() => setViz(v.key as any)}
                                        className={cn('w-full flex items-center gap-4 p-4 rounded-2xl border-2 text-left transition-all hover:shadow-md',
                                            viz === v.key ? 'border-blue-400 bg-blue-50/60 dark:bg-blue-900/10' : 'border-slate-100 dark:border-neutral-800')}>
                                        <div className={cn('w-10 h-10 rounded-xl flex items-center justify-center', viz === v.key ? 'bg-blue-100 text-blue-600' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400')}>{v.icon}</div>
                                        <div>
                                            <p className="text-xs font-black text-slate-800 dark:text-white">{v.label}</p>
                                            <p className="text-[10px] text-slate-400">{v.desc}</p>
                                        </div>
                                        {viz === v.key && <CheckCircle2 size={13} className="ml-auto text-blue-500" />}
                                    </button>
                                ))}
                            </div>
                        </div>
                        <div className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-5">
                            <p className="text-sm font-bold text-slate-800 dark:text-white mb-3">Live Preview</p>
                            <div className="h-[260px]">
                                <ResponsiveContainer width="100%" height="100%">
                                    {viz === 'area' ? (
                                        <AreaChart data={PREVIEW_DATA} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                            <defs>
                                                <linearGradient id="gPrev" x1="0" y1="0" x2="0" y2="1">
                                                    <stop offset="5%" stopColor={mod.color} stopOpacity={0.18} />
                                                    <stop offset="95%" stopColor={mod.color} stopOpacity={0} />
                                                </linearGradient>
                                            </defs>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                            <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <Tooltip />
                                            <Area dataKey="v" name={module} stroke={mod.color} strokeWidth={2.5} fill="url(#gPrev)" />
                                        </AreaChart>
                                    ) : viz === 'pie' ? (
                                        <PieChart>
                                            <Pie isAnimationActive data={PIE_DATA} cx="50%" cy="50%" innerRadius={50} outerRadius={90} paddingAngle={3} dataKey="value">
                                                {PIE_DATA.map((d, i) => <Cell key={i} fill={d.fill} />)}
                                            </Pie>
                                            <Tooltip formatter={(v: any, n: any) => [`${v}%`, n]} />
                                        </PieChart>
                                    ) : (
                                        <BarChart data={PREVIEW_DATA} margin={{ top: 5, right: 5, left: -18, bottom: 0 }}>
                                            <CartesianGrid strokeDasharray="3 3" stroke="rgba(0,0,0,0.04)" vertical={false} />
                                            <XAxis dataKey="m" tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <YAxis tick={{ fontSize: 10, fill: '#94a3b8' }} axisLine={false} tickLine={false} />
                                            <Tooltip />
                                            <Bar dataKey="v" name={module} fill={mod.color} radius={[4, 4, 0, 0]} />
                                        </BarChart>
                                    )}
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </motion.div>
                )}

                {/* STEP 3 */}
                {step === 3 && (
                    <motion.div key="s3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-5">Schedule &amp; Delivery</p>
                        <div className="space-y-4">
                            <div className="grid sm:grid-cols-2 gap-4">
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Run Frequency</label>
                                    <select className={inputCls} value={schedule} onChange={e => setSchedule(e.target.value)}>
                                        {['On-demand', 'Daily', 'Weekly', 'Monthly', 'Quarterly'].map(o => <option key={o}>{o}</option>)}
                                    </select></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Output Format</label>
                                    <select className={inputCls} value={format} onChange={e => setFormat(e.target.value as any)}>
                                        {['PDF', 'Excel', 'CSV', 'JSON'].map(o => <option key={o}>{o}</option>)}
                                    </select></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Run Time</label>
                                    <input type="time" className={inputCls} defaultValue="08:30" /></div>
                                <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Start Date</label>
                                    <input type="date" className={inputCls} defaultValue="2025-04-01" /></div>
                            </div>
                            <div><label className="text-xs font-semibold text-slate-600 dark:text-slate-400 mb-1.5 block">Email Recipients</label>
                                <input className={inputCls} value={emailTo} onChange={e => setEmailTo(e.target.value)} placeholder="email@bank.com, manager@bank.com" /></div>
                            <label className="flex items-center gap-3 cursor-pointer p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                <div className={cn('w-10 h-5 rounded-full transition-all flex items-center', starred ? 'bg-amber-400' : 'bg-slate-200 dark:bg-neutral-700')}
                                    onClick={() => setStarred(v => !v)}>
                                    <div className={cn('w-4 h-4 rounded-full bg-white shadow-sm transition-transform mx-0.5', starred ? 'translate-x-5' : 'translate-x-0')} />
                                </div>
                                <div>
                                    <p className="text-xs font-bold text-slate-700 dark:text-slate-300">Add to Favourites</p>
                                    <p className="text-[10px] text-slate-400">Pin report to top of your list</p>
                                </div>
                            </label>
                        </div>
                    </motion.div>
                )}

                {/* STEP 4 */}
                {step === 4 && (
                    <motion.div key="s4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.2 }}
                        className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-6">
                        <p className="text-sm font-bold text-slate-800 dark:text-white mb-1">Review &amp; Save</p>
                        <p className="text-xs text-slate-400 mb-5">Confirm all settings before saving</p>
                        <div className="space-y-2.5">
                            {[
                                { l: 'Report Name', v: reportName || `${module} Custom Report` },
                                { l: 'Module', v: module },
                                { l: 'Fields', v: `${selected.length} selected: ${selected.slice(0, 3).join(', ')}${selected.length > 3 ? ` +${selected.length - 3} more` : ''}` },
                                { l: 'Group By', v: groupBy },
                                { l: 'Visualization', v: VIZ_OPTIONS.find(v2 => v2.key === viz)?.label ?? viz },
                                { l: 'Schedule', v: schedule },
                                { l: 'Output Format', v: format },
                                { l: 'Deliver To', v: emailTo || 'Not set' },
                                { l: 'Starred', v: starred ? 'Yes — pinned to top' : 'No' },
                            ].map(r => (
                                <div key={r.l} className="flex items-start gap-3 p-3 rounded-xl bg-slate-50 dark:bg-neutral-800/50 border border-slate-100 dark:border-neutral-800">
                                    <CheckCircle2 size={13} className="text-emerald-500 flex-shrink-0 mt-0.5" />
                                    <div className="flex-1 min-w-0">
                                        <p className="text-[10px] text-slate-400 uppercase tracking-wide">{r.l}</p>
                                        <p className="text-xs font-bold text-slate-700 dark:text-slate-300 break-words">{r.v}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                        {saving && (
                            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="mt-5 flex flex-col items-center gap-3 py-4">
                                <div className="w-10 h-10 rounded-full border-4 border-slate-100 border-t-blue-600 animate-spin" />
                                <p className="text-xs font-semibold text-slate-500">Saving report…</p>
                            </motion.div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Navigation */}
            <motion.div {...fd(0.14)} className="flex items-center justify-between gap-3">
                <button onClick={() => step === 0 ? onClose() : setStep(s => s - 1)}
                    className="flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-600 hover:bg-slate-50 transition-all">
                    <ArrowLeft size={13} /> {step === 0 ? 'Cancel' : 'Back'}
                </button>
                <div className="flex gap-1.5">
                    {STEPS.map((_, i) => (
                        <div key={i} className={cn('h-1.5 rounded-full transition-all',
                            i === step ? 'w-6 bg-blue-500' : i < step ? 'w-3 bg-emerald-400' : 'w-3 bg-slate-200 dark:bg-neutral-800')} />
                    ))}
                </div>
                {step < 4
                    ? <button onClick={() => setStep(s => s + 1)}
                        className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl text-white shadow-md"
                        style={{ background: 'linear-gradient(135deg,#1d4ed8,#7c3aed)' }}>
                        Continue <ChevronRight size={13} />
                    </button>
                    : <button onClick={handleSave} disabled={saving}
                        className="flex items-center gap-2 px-5 py-2 text-xs font-bold rounded-xl text-white shadow-md disabled:opacity-60"
                        style={{ background: 'linear-gradient(135deg,#059669,#0d9488)' }}>
                        <Save size={13} /> {saving ? 'Saving…' : 'Save Report'}
                    </button>}
            </motion.div>
        </div>
    );
}
