import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Megaphone, Plus, Clock, ExternalLink, Activity, Edit3, Trash2, Settings, Power, Save, X, LayoutGrid, Users, CheckCircle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

const MOCK_ANNOUNCEMENTS = [
    { id: 1, title: 'Free Worldwide Shipping on all orders over $50! 🎉', type: 'Site Banner', status: 'Active', clicks: '2.4K', conversions: 145, audience: 'Global' },
    { id: 2, title: 'Winter Collection Drops this Friday. Join Waitlist.', type: 'Sticky Header', status: 'Scheduled', clicks: '-', conversions: 0, audience: 'VIP Tier' },
    { id: 3, title: 'System Maintenance: Site read-only for 2 hours.', type: 'Modal Alert', status: 'Draft', clicks: '-', conversions: 0, audience: 'All Users' },
    { id: 4, title: 'Use code WELCOME20 for 20% off first order.', type: 'Bottom Bar', status: 'Active', clicks: '14K', conversions: 842, audience: 'New Guests' },
];

export function Announcements() {
    const [announcements, setAnnouncements] = useState(MOCK_ANNOUNCEMENTS);
    const [showCreate, setShowCreate] = useState(false);

    // Inline Form State
    const [title, setTitle] = useState('');
    const [type, setType] = useState('Site Banner');
    const [audience, setAudience] = useState('Global');

    const handleCreate = () => {
        if (!title) return;
        setAnnouncements([{ id: Date.now(), title, type, audience, status: 'Draft', clicks: '0', conversions: 0 }, ...announcements]);
        setTitle('');
        setShowCreate(false);
    };

    const toggleStatus = (id: number) => {
        setAnnouncements(announcements.map(ann => {
            if (ann.id === id) {
                const newStatus = ann.status === 'Active' ? 'Paused' : 'Active';
                return { ...ann, status: newStatus };
            }
            return ann;
        }));
    };

    const deleteAnnouncement = (id: number) => {
        setAnnouncements(announcements.filter(a => a.id !== id));
    };

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        <div className="p-2.5 bg-amber-500/10 text-amber-500 rounded-xl">
                            <Megaphone size={24} />
                        </div>
                        Announcements
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-base mt-2 font-medium">Broadcast alerts, promotions, and updates to your audience globally.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="h-11 px-6 bg-white dark:bg-neutral-900 rounded-xl font-bold flex items-center gap-2 border border-slate-200 dark:border-neutral-800 transition-all shadow-sm hover:bg-slate-50 dark:hover:bg-neutral-800 hover:-translate-y-0.5 whitespace-nowrap">
                        <Settings size={18} /> Manage Placements
                    </button>
                    <button
                        onClick={() => setShowCreate(!showCreate)}
                        className={`h-11 px-6 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap border-0 ${showCreate ? 'bg-slate-200 text-slate-700 dark:bg-neutral-800 dark:text-slate-300' : 'bg-amber-500 hover:bg-amber-600 text-white shadow-amber-500/20'}`}
                    >
                        {showCreate ? <X size={18} /> : <Plus size={18} />}
                        {showCreate ? 'Cancel' : 'New Alert'}
                    </button>
                </div>
            </motion.div>

            <AnimatePresence>
                {showCreate && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, scale: 0.98 }}
                        animate={{ opacity: 1, height: 'auto', scale: 1 }}
                        exit={{ opacity: 0, height: 0, scale: 0.98 }}
                        className="overflow-hidden mb-6"
                    >
                        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-amber-200 dark:border-amber-900/40 rounded-[2.5rem] p-8 shadow-2xl relative overflow-hidden flex flex-col md:flex-row gap-8">
                            <div className="absolute top-0 right-0 w-80 h-80 bg-amber-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                            <div className="flex-1 space-y-6 z-10 w-full">
                                <h3 className="text-2xl font-black text-amber-600 dark:text-amber-500 mb-6 flex items-center gap-3">
                                    <Megaphone size={24} /> Compose Broadcast
                                </h3>

                                <div>
                                    <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2 block">Message Banner Copy</label>
                                    <input
                                        value={title} onChange={e => setTitle(e.target.value)}
                                        type="text" placeholder="e.g. Winter Collection Drops this Friday!"
                                        className="w-full h-14 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 text-xl font-black tracking-tight text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 focus:ring-4 focus:ring-amber-500/10 transition-all shadow-inner placeholder:text-slate-300 dark:placeholder:text-slate-700"
                                    />
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                                    <div>
                                        <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2 block">Placement Zone</label>
                                        <select
                                            value={type} onChange={e => setType(e.target.value)}
                                            className="w-full h-14 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 transition-all cursor-pointer shadow-inner"
                                        >
                                            <option>Site Banner</option>
                                            <option>Sticky Header</option>
                                            <option>Bottom Bar</option>
                                            <option>Modal Alert</option>
                                            <option>Toast Notification</option>
                                        </select>
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2 block">Target Audience Segment</label>
                                        <select
                                            value={audience} onChange={e => setAudience(e.target.value)}
                                            className="w-full h-14 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-amber-500 transition-all cursor-pointer shadow-inner"
                                        >
                                            <option>Global (All Users)</option>
                                            <option>New Guests</option>
                                            <option>Returning Customers</option>
                                            <option>VIP Tier</option>
                                            <option>Cart Abandoners</option>
                                        </select>
                                    </div>
                                </div>

                                <div className="flex justify-end pt-4">
                                    <button onClick={handleCreate} className="h-12 w-full md:w-auto px-10 bg-amber-500 hover:bg-amber-600 text-white rounded-xl font-black shadow-xl shadow-amber-500/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2 border-0">
                                        <Save size={18} /> Save as Draft
                                    </button>
                                </div>
                            </div>

                            {/* Live Preview Console */}
                            <div className="w-full md:w-96 rounded-3xl bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 p-6 shadow-inner flex flex-col pt-8">
                                <h4 className="text-[10px] font-black tracking-[0.2em] uppercase text-slate-400 mb-6 text-center">Live Component Preview</h4>
                                <div className="flex-1 flex items-center justify-center">
                                    {title ? (
                                        <div className="w-full bg-slate-900 text-white dark:bg-white dark:text-slate-900 p-4 rounded-xl shadow-2xl flex items-center justify-between text-sm font-bold animate-in fade-in zoom-in-95 duration-300">
                                            <span className="truncate pr-4">{title}</span>
                                            <X size={16} className="text-slate-400 hover:text-white dark:hover:text-slate-900 cursor-pointer" />
                                        </div>
                                    ) : (
                                        <div className="text-slate-400 font-bold text-sm text-center">Start typing to see<br />the live preview component.</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard title="Active Alerts" metricValue="2" metricLabel="Running live" icon={<Activity className="h-6 w-6" />} color="amber" />
                <HighlightCard title="Avg Interaction" metricValue="8.4%" metricLabel="Click-through rate" icon={<ExternalLink className="h-6 w-6" />} color="emerald" />
                <HighlightCard title="Conversions" metricValue="987" metricLabel="Tracked actions" icon={<CheckCircle className="h-6 w-6" />} color="blue" />
                <HighlightCard title="Scheduled" metricValue="1" metricLabel="Future deployment" icon={<Clock className="h-6 w-6" />} color="slate" />
            </div>

            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-[2.5rem] shadow-xl overflow-hidden mt-6 p-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between mb-8 gap-4">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">Alert Campaigns</h3>
                    <div className="flex bg-slate-100 dark:bg-neutral-950 p-1.5 rounded-xl border border-slate-200 dark:border-neutral-800">
                        <button className="px-5 py-2 text-sm font-bold rounded-lg bg-white dark:bg-neutral-800 text-slate-900 dark:text-white shadow-sm transition-all duration-300">Active</button>
                        <button className="px-5 py-2 text-sm font-bold rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all duration-300">Archived</button>
                    </div>
                </div>

                <div className="space-y-6">
                    <AnimatePresence>
                        {announcements.map((ann) => (
                            <motion.div
                                key={ann.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex flex-col xl:flex-row gap-6 xl:items-center justify-between p-6 sm:p-8 border border-slate-200 dark:border-neutral-800 rounded-[2rem] bg-white dark:bg-neutral-900 hover:shadow-2xl hover:border-amber-300 dark:hover:border-amber-900 transition-all duration-500 group"
                            >
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center gap-3">
                                        <span className={cn(
                                            "w-2.5 h-2.5 rounded-full shadow-lg",
                                            ann.status === 'Active' ? "bg-emerald-500 animate-pulse shadow-emerald-500/50" :
                                                ann.status === 'Scheduled' ? "bg-amber-500 shadow-amber-500/50" : "bg-slate-400"
                                        )} />
                                        <h4 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900 dark:text-white group-hover:text-amber-500 dark:group-hover:text-amber-400 transition-colors">{ann.title}</h4>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-xs font-bold text-slate-500 dark:text-slate-400 pl-5">
                                        <div className="flex items-center gap-2 text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/10 px-3 py-1.5 rounded-lg border border-blue-200/50 dark:border-blue-800/50 tracking-widest uppercase">
                                            <LayoutGrid size={14} className="hidden sm:block text-blue-500" /> {ann.type}
                                        </div>
                                        <div className="flex items-center gap-2 text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-900/10 px-3 py-1.5 rounded-lg border border-emerald-200/50 dark:border-emerald-800/50 tracking-widest uppercase">
                                            <Users size={14} className="hidden sm:block text-emerald-500" /> {ann.audience}
                                        </div>
                                        <div className="flex items-center gap-2 py-1.5 uppercase tracking-widest">
                                            Status: <span className={cn(
                                                ann.status === 'Active' ? "text-emerald-500" :
                                                    ann.status === 'Scheduled' ? "text-amber-500" : "text-slate-400"
                                            )}>{ann.status}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-8 bg-slate-50 dark:bg-neutral-800/50 p-4 rounded-2xl border border-slate-100 dark:border-neutral-800 px-6 xl:border-y-0 my-4 xl:my-0">
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1 mt-0">Total Clicks</p>
                                        <p className="text-2xl font-black font-mono text-slate-900 dark:text-white leading-none">{ann.clicks}</p>
                                    </div>
                                    <div className="h-8 w-px bg-slate-200 dark:bg-neutral-700 block" />
                                    <div>
                                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-1 mt-0">Conversions</p>
                                        <p className="text-2xl font-black font-mono text-blue-500 leading-none">{ann.conversions}</p>
                                    </div>
                                </div>

                                <div className="flex items-center justify-end gap-3 xl:pl-4">
                                    <button className="h-12 w-12 rounded-xl border border-slate-200 dark:border-neutral-700 bg-white dark:bg-neutral-800 text-slate-500 hover:text-blue-600 hover:border-blue-300 dark:hover:border-neutral-600 shadow-sm transition-colors flex items-center justify-center p-0" title="Edit"><Edit3 size={18} /></button>
                                    {ann.status === 'Active' ? (
                                        <button onClick={() => toggleStatus(ann.id)} className="h-12 w-12 rounded-xl border border-amber-200 dark:border-amber-900/50 bg-amber-50 dark:bg-amber-500/10 text-amber-600 hover:bg-amber-100 dark:hover:bg-amber-500/20 shadow-sm transition-colors flex items-center justify-center p-0" title="Pause"><Power size={18} /></button>
                                    ) : (
                                        <button onClick={() => toggleStatus(ann.id)} className="h-12 w-12 rounded-xl border border-emerald-200 dark:border-emerald-900/50 bg-emerald-50 dark:bg-emerald-500/10 text-emerald-600 hover:bg-emerald-100 dark:hover:bg-emerald-500/20 shadow-sm transition-colors flex items-center justify-center p-0" title="Publish"><Power size={18} /></button>
                                    )}
                                    <button onClick={() => deleteAnnouncement(ann.id)} className="h-12 w-12 rounded-xl border border-red-200 dark:border-red-900/50 bg-red-50 dark:bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white shadow-sm transition-colors flex items-center justify-center p-0" title="Delete"><Trash2 size={18} /></button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
}
