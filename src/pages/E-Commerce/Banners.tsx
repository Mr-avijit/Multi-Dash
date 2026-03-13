import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Plus, Trash2, Settings2, Link2, Monitor, Smartphone, Save, X, LayoutTemplate } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

const MOCK_BANNERS = [
    { id: 1, title: 'Summer Sale Hero', status: 'Active', position: 'Home Top', views: '24K', ctr: '12%', img: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=800' },
    { id: 2, title: 'New Arrivals 2026', status: 'Scheduled', position: 'Category Top', views: '-', ctr: '-', img: 'https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=800' },
    { id: 3, title: 'Free Shipping Promo', status: 'Paused', position: 'Header Strip', views: '112K', ctr: '8%', img: 'https://images.unsplash.com/photo-1586528116311-ad8ed7ce30f0?auto=format&fit=crop&q=80&w=800' },
];

export function Banners() {
    const [banners, setBanners] = useState(MOCK_BANNERS);
    const [showCreate, setShowCreate] = useState(false);

    // Internal state for our inline form
    const [title, setTitle] = useState('');
    const [position, setPosition] = useState('Home Top');
    const [previewImage, setPreviewImage] = useState<string | null>(null);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const handleCreate = () => {
        if (!title) return;
        setBanners([{
            id: Date.now(),
            title,
            status: 'Active',
            position,
            views: '0',
            ctr: '0%',
            img: previewImage || 'https://images.unsplash.com/photo-1512418490979-9ce792e5efa2?auto=format&fit=crop&q=80&w=800'
        }, ...banners]);
        setTitle('');
        setPreviewImage(null);
        setShowCreate(false);
    };

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files.length > 0) {
            setPreviewImage(URL.createObjectURL(e.target.files[0]));
        }
    };

    const deleteBanner = (id: number) => {
        setBanners(banners.filter(b => b.id !== id));
    };

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        <div className="p-2.5 bg-rose-500/10 text-rose-500 rounded-xl">
                            <ImageIcon size={24} />
                        </div>
                        Banners & Carousels
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-base mt-2 font-medium">Design and deploy high-converting heroic banners across your storefront.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button
                        onClick={() => setShowCreate(!showCreate)}
                        className={`h-11 px-6 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap ${showCreate ? 'bg-slate-200 text-slate-700 dark:bg-neutral-800 dark:text-slate-300' : 'bg-rose-500 hover:bg-rose-600 text-white'}`}
                    >
                        {showCreate ? <X size={18} /> : <Plus size={18} />}
                        {showCreate ? 'Cancel' : 'Create Banner'}
                    </button>
                </div>
            </motion.div>

            <AnimatePresence>
                {showCreate && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, y: -20 }}
                        animate={{ opacity: 1, height: 'auto', y: 0 }}
                        exit={{ opacity: 0, height: 0, y: -20 }}
                        className="overflow-hidden"
                    >
                        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-rose-200 dark:border-rose-900/40 rounded-[2.5rem] p-8 shadow-2xl flex flex-col lg:flex-row gap-8 items-start relative mb-6">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-rose-500/10 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                            <div className="flex-1 w-full space-y-6 z-10">
                                <div>
                                    <h3 className="text-xl font-black text-rose-600 dark:text-rose-400 mb-1 flex items-center gap-2">
                                        <LayoutTemplate size={20} /> Design Your Banner
                                    </h3>
                                    <p className="text-sm font-semibold text-slate-500">Changes here reflect across your live storefront instantly.</p>
                                </div>

                                <div className="space-y-4">
                                    <div>
                                        <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-2 block">Campaign Title</label>
                                        <input
                                            value={title} onChange={e => setTitle(e.target.value)}
                                            type="text" placeholder="e.g. Flash Sale Live"
                                            className="w-full h-12 bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-4 font-bold text-slate-900 dark:text-white focus:outline-none focus:border-rose-500 focus:ring-4 focus:ring-rose-500/10 transition-all"
                                        />
                                    </div>
                                    <div className="grid grid-cols-2 gap-4">
                                        <div>
                                            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-2 block">Position</label>
                                            <select
                                                value={position} onChange={e => setPosition(e.target.value)}
                                                className="w-full h-12 bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-4 font-bold text-slate-900 dark:text-white focus:outline-none focus:border-rose-500 transition-all cursor-pointer"
                                            >
                                                <option>Home Top</option>
                                                <option>Category Top</option>
                                                <option>Header Strip</option>
                                                <option>Checkout Page</option>
                                            </select>
                                        </div>
                                        <div>
                                            <label className="text-xs font-bold text-slate-600 dark:text-slate-400 uppercase tracking-widest mb-2 block">Link Target</label>
                                            <input type="text" placeholder="/products/sale" className="w-full h-12 bg-slate-50 dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl px-4 font-medium text-slate-900 dark:text-white focus:outline-none focus:border-rose-500 transition-all" />
                                        </div>
                                    </div>
                                </div>

                                <button onClick={handleCreate} className="h-12 w-full lg:w-auto px-8 bg-rose-600 hover:bg-rose-700 text-white rounded-xl font-black shadow-xl shadow-rose-500/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                                    <Save size={18} /> Publish Banner
                                </button>
                            </div>

                            <div
                                onClick={() => fileInputRef.current?.click()}
                                className="w-full lg:w-[500px] h-64 bg-slate-100 dark:bg-neutral-800 rounded-3xl border-2 border-dashed border-slate-300 dark:border-neutral-700 flex flex-col items-center justify-center text-slate-400 group hover:border-rose-400 hover:bg-rose-50 dark:hover:bg-rose-900/10 transition-all cursor-pointer relative overflow-hidden"
                            >
                                {previewImage ? (
                                    <img src={previewImage} alt="Preview" className="w-full h-full object-cover" />
                                ) : (
                                    <>
                                        <ImageIcon size={32} className="mb-4 text-slate-300 group-hover:text-rose-500 group-hover:scale-110 transition-all duration-300" />
                                        <span className="font-bold text-slate-500 group-hover:text-rose-600">Click to upload 16:9 Hero Asset</span>
                                    </>
                                )}
                                <input
                                    type="file"
                                    ref={fileInputRef}
                                    onChange={handleImageUpload}
                                    className="hidden"
                                    accept="image/*"
                                />
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <HighlightCard
                    title="Active Banners"
                    metricValue="12"
                    metricLabel="Live on site"
                    icon={<ImageIcon className="h-6 w-6" />}
                    color="rose"
                />
                <HighlightCard
                    title="Avg CTR"
                    metricValue="10.5%"
                    metricLabel="+2% this week"
                    icon={<Link2 className="h-6 w-6" />}
                    color="emerald"
                />
            </div>

            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-[2.5rem] shadow-xl overflow-hidden mt-6 p-8">
                <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-slate-900 dark:text-white">Active Campaigns</h3>
                    <div className="flex bg-slate-100 dark:bg-neutral-800 p-1.5 rounded-xl border border-slate-200 dark:border-neutral-700">
                        <button className="px-5 py-2 text-sm font-bold rounded-lg bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm transition-all duration-300">Desktop</button>
                        <button className="px-5 py-2 text-sm font-bold rounded-lg text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white transition-all duration-300">Mobile</button>
                    </div>
                </div>

                <div className="space-y-6">
                    <AnimatePresence>
                        {banners.map((banner) => (
                            <motion.div
                                key={banner.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="flex flex-col lg:flex-row gap-8 p-6 border border-slate-200 dark:border-neutral-800 rounded-[2rem] bg-white dark:bg-neutral-900 hover:shadow-2xl hover:border-rose-300 dark:hover:border-rose-900 transition-all duration-500 group relative"
                            >
                                <div className="w-full lg:w-[450px] h-48 lg:h-40 rounded-[1.5rem] bg-slate-200 dark:bg-neutral-800 overflow-hidden relative shadow-lg">
                                    <img src={banner.img} alt={banner.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" />
                                    <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent" />
                                    <div className="absolute bottom-3 left-3 flex gap-2">
                                        <div className="bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-lg text-[10px] font-black text-white uppercase tracking-widest flex items-center shadow-lg"><Monitor size={12} className="mr-1.5" /> Desktop</div>
                                        <div className="bg-white/20 backdrop-blur-md border border-white/30 px-3 py-1.5 rounded-lg text-[10px] font-black text-white uppercase tracking-widest flex items-center shadow-lg"><Smartphone size={12} className="mr-1.5" /> Mobile</div>
                                    </div>
                                </div>

                                <div className="flex-1 flex flex-col justify-center space-y-4">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <h4 className="text-2xl font-black tracking-tight text-slate-900 dark:text-white mb-2">{banner.title}</h4>
                                            <div className="flex gap-2 text-sm font-bold">
                                                <span className="text-slate-400 uppercase tracking-widest">Zone:</span>
                                                <span className="text-rose-500">{banner.position}</span>
                                            </div>
                                        </div>
                                        <span className={cn(
                                            "px-4 py-1.5 text-[10px] font-black uppercase tracking-widest rounded-xl border shadow-sm",
                                            banner.status === 'Active' ? "bg-emerald-50 text-emerald-600 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400" :
                                                banner.status === 'Scheduled' ? "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400" :
                                                    "bg-slate-100 text-slate-500 border-slate-200 dark:bg-neutral-800 dark:border-neutral-700 dark:text-slate-400"
                                        )}>{banner.status}</span>
                                    </div>

                                    <div className="flex gap-8 items-center bg-slate-50 dark:bg-neutral-800/50 p-4 rounded-xl border border-slate-100 dark:border-neutral-800">
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 mt-0">Impressions</p>
                                            <p className="text-2xl font-black text-slate-900 dark:text-white font-mono leading-none">{banner.views}</p>
                                        </div>
                                        <div className="h-8 w-px bg-slate-200 dark:bg-neutral-700" />
                                        <div>
                                            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1 mt-0">Click Thru</p>
                                            <p className="text-2xl font-black text-emerald-500 font-mono leading-none">{banner.ctr}</p>
                                        </div>
                                    </div>
                                </div>

                                <div className="flex lg:flex-col justify-end lg:justify-center items-end gap-3 lg:pl-6 border-t lg:border-t-0 lg:border-l border-slate-100 dark:border-neutral-800/50 pt-4 lg:pt-0">
                                    <button className="h-10 w-full lg:w-10 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-neutral-800 dark:hover:bg-neutral-700 flex items-center justify-center text-slate-600 dark:text-slate-300 transition-colors border border-slate-200 dark:border-neutral-700" title="Settings"><Settings2 size={16} /></button>
                                    <button onClick={() => deleteBanner(banner.id)} className="h-10 w-full lg:w-10 rounded-xl bg-red-50 hover:bg-red-500 dark:bg-red-500/10 dark:hover:bg-red-500/20 flex items-center justify-center text-red-500 hover:text-white transition-colors border border-red-100 dark:border-red-900" title="Delete"><Trash2 size={16} /></button>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
}
