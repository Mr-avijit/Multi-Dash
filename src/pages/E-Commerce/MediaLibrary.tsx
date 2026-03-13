import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Image as ImageIcon, Video, FileText as FileIcon, Upload, Search, Link, Trash2, Folder, CheckCircle, Plus, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { HighlightCard } from '@/components/ui/card-5';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

const MOCK_MEDIA = [
    { id: 1, name: 'summer-sale-banner.jpg', type: 'image', size: '2.4 MB', date: 'Oct 14, 2025', url: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400' },
    { id: 2, name: 'product-demo-12.mp4', type: 'video', size: '14.8 MB', date: 'Oct 12, 2025', url: 'https://images.unsplash.com/photo-1533750516457-a7f992034fec?auto=format&fit=crop&q=80&w=400' },
    { id: 4, name: 'brand-logo-dark.png', type: 'image', size: '428 KB', date: 'Jul 04, 2025', url: 'https://images.unsplash.com/photo-1599305445671-ac291c95aaa9?auto=format&fit=crop&q=80&w=400' },
    { id: 5, name: 'footer-background.webp', type: 'image', size: '1.1 MB', date: 'Jun 12, 2025', url: 'https://images.unsplash.com/photo-1508739773402-3ce9cef2c114?auto=format&fit=crop&q=80&w=400' },
    { id: 8, name: 'hero-image-spring.jpg', type: 'image', size: '3.5 MB', date: 'Mar 15, 2025', url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&q=80&w=400' },
];

export function MediaLibrary() {
    const [media, setMedia] = useState(MOCK_MEDIA);
    const [showUpload, setShowUpload] = useState(false);
    const [isDragging, setIsDragging] = useState(false);
    const fileInputRef = React.useRef<HTMLInputElement>(null);

    const deleteMedia = (id: number) => {
        setMedia(media.filter(m => m.id !== id));
    };

    const handleFileUpload = (files: FileList | null) => {
        if (!files || files.length === 0) return;

        const newMedia = Array.from(files).map((file) => ({
            id: Date.now() + Math.random(),
            name: file.name,
            type: file.type.startsWith('video/') ? 'video' : file.type.startsWith('image/') ? 'image' : 'document',
            size: (file.size / (1024 * 1024)).toFixed(1) + ' MB',
            date: new Date().toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' }),
            url: URL.createObjectURL(file)
        }));

        setMedia([...newMedia, ...media]);
        setShowUpload(false);
    };

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        <div className="p-2.5 bg-emerald-500/10 text-emerald-500 rounded-xl">
                            <ImageIcon size={24} />
                        </div>
                        Media Library
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-base mt-2 font-medium">Manage and optimize digital assets across your storefront.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <div className="relative flex-1 sm:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                        <input
                            type="text"
                            placeholder="Search files..."
                            className="w-full pl-10 pr-4 h-11 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:outline-none focus:border-emerald-500 dark:focus:border-emerald-500 transition-all shadow-sm focus:ring-4 focus:ring-emerald-500/10"
                        />
                    </div>
                    <button
                        onClick={() => setShowUpload(!showUpload)}
                        className={`h-11 px-6 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap ${showUpload ? 'bg-slate-200 text-slate-700 dark:bg-neutral-800 dark:text-slate-300' : 'bg-slate-900 dark:bg-white text-white dark:text-slate-900 hover:bg-slate-800 dark:hover:bg-slate-100'}`}
                    >
                        {showUpload ? <X size={18} /> : <Upload size={18} />}
                        {showUpload ? 'Close' : 'Upload Files'}
                    </button>
                </div>
            </motion.div>

            {/* INLINE UPLOAD CONSOLE */}
            <AnimatePresence>
                {showUpload && (
                    <motion.div
                        initial={{ opacity: 0, height: 0, scale: 0.95 }}
                        animate={{ opacity: 1, height: 'auto', scale: 1 }}
                        exit={{ opacity: 0, height: 0, scale: 0.95 }}
                        className="overflow-hidden"
                    >
                        <div
                            onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                            onDragLeave={(e) => { e.preventDefault(); setIsDragging(false); }}
                            onDrop={(e) => {
                                e.preventDefault();
                                setIsDragging(false);
                                handleFileUpload(e.dataTransfer.files);
                            }}
                            className={`w-full p-12 rounded-[2.5rem] border-2 border-dashed flex flex-col items-center justify-center transition-all bg-white dark:bg-neutral-900 shadow-sm
                                ${isDragging ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-500/10 scale-[1.01]' : 'border-slate-300 dark:border-neutral-700 hover:border-emerald-400'}
                            `}
                        >
                            <div className={`w-20 h-20 rounded-full flex items-center justify-center mb-6 transition-colors ${isDragging ? 'bg-emerald-500 text-white shadow-xl shadow-emerald-500/30' : 'bg-slate-100 dark:bg-neutral-800 text-slate-400'}`}>
                                <Upload size={32} className={isDragging ? 'animate-bounce' : ''} />
                            </div>
                            <h3 className={`text-2xl font-black mb-2 transition-colors ${isDragging ? 'text-emerald-500' : 'text-slate-900 dark:text-white'}`}>
                                {isDragging ? 'Drop it like it\'s hot!' : 'Drag and drop your media here'}
                            </h3>
                            <p className="text-slate-500 dark:text-slate-400 font-medium mb-8 text-center max-w-sm">Support for high-res JPG, PNG, WEBP, SVG, and MP4 up to 50MB.</p>

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={(e) => handleFileUpload(e.target.files)}
                                className="hidden"
                                multiple
                                accept="image/*,video/mp4"
                            />

                            <button
                                onClick={() => fileInputRef.current?.click()}
                                className="h-12 px-8 bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 rounded-xl font-bold text-slate-700 dark:text-slate-300 hover:text-emerald-600 hover:border-emerald-500 hover:bg-emerald-50 transition-all shadow-sm"
                            >
                                Or browse your device
                            </button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <HighlightCard
                    title="Storage Used"
                    metricValue="45.2 GB"
                    metricLabel="Of 100GB limit"
                    description="Storage plan is healthy."
                    icon={<Folder className="h-6 w-6" />}
                    color="emerald"
                />
                <HighlightCard
                    title="Total Images"
                    metricValue="2,482"
                    metricLabel="+12 this month"
                    description="Optimized automatically."
                    icon={<ImageIcon className="h-6 w-6" />}
                    color="blue"
                />
                <HighlightCard
                    title="Media Serving"
                    metricValue="1.2 TB"
                    metricLabel="CDN Transfer / mo"
                    description="Fast global delivery active."
                    icon={<CheckCircle className="h-6 w-6" />}
                    color="violet"
                />
            </div>

            <motion.div variants={itemVariants} className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-[2.5rem] shadow-xl overflow-hidden mt-6 p-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                    <div className="flex items-center gap-2">
                        <button className="px-5 py-2.5 rounded-xl bg-emerald-50 text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400 font-bold border border-emerald-200 dark:border-emerald-800/50 shadow-sm">All Files</button>
                        <button className="px-5 py-2.5 rounded-xl bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors">Images</button>
                        <button className="px-5 py-2.5 rounded-xl bg-slate-50 text-slate-600 dark:bg-neutral-800 dark:text-slate-400 font-bold hover:bg-slate-100 dark:hover:bg-neutral-700 transition-colors">Videos</button>
                    </div>
                    <div className="text-sm font-bold text-slate-400 uppercase tracking-widest">{media.length} Items Found</div>
                </div>

                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-6">
                    <AnimatePresence>
                        {media.map((item) => (
                            <motion.div
                                key={item.id}
                                layout
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.9 }}
                                className="group relative bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-[1.5rem] overflow-hidden hover:shadow-2xl hover:border-emerald-400 dark:hover:border-emerald-500 hover:-translate-y-1 transition-all duration-300"
                            >
                                {/* Actions Overlay */}
                                <div className="absolute inset-x-0 top-0 p-3 bg-gradient-to-b from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity z-10 flex justify-end gap-2">
                                    <button className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white text-white hover:text-blue-600 backdrop-blur-md flex items-center justify-center transition-colors">
                                        <Link size={14} />
                                    </button>
                                    <button onClick={() => deleteMedia(item.id)} className="w-8 h-8 rounded-lg bg-white/20 hover:bg-red-50 text-white hover:text-red-600 backdrop-blur-md flex items-center justify-center transition-colors">
                                        <Trash2 size={14} />
                                    </button>
                                </div>

                                {/* Media Preview */}
                                <div className="aspect-square bg-slate-100 dark:bg-neutral-800 flex items-center justify-center relative overflow-hidden">
                                    {item.type === 'image' && <img src={item.url} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />}
                                    {item.type === 'video' && (
                                        <>
                                            <img src={item.url} alt={item.name} className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-700" />
                                            <div className="absolute inset-0 flex items-center justify-center">
                                                <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center text-white border border-white/20 shadow-xl group-hover:bg-emerald-500 transition-colors">
                                                    <Video size={20} />
                                                </div>
                                            </div>
                                        </>
                                    )}
                                </div>

                                {/* Info */}
                                <div className="p-4 bg-white dark:bg-neutral-900">
                                    <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 truncate" title={item.name}>{item.name}</h4>
                                    <div className="flex justify-between items-center mt-2 text-[10px] text-slate-500 dark:text-slate-400 uppercase tracking-widest font-bold">
                                        <span className={item.type === 'video' ? 'text-blue-500' : 'text-emerald-500'}>{item.type}</span>
                                        <span>{item.size}</span>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
}
