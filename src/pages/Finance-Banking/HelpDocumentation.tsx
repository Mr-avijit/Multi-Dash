import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/lib/utils';
import {
    HelpCircle, Search, BookOpen, ChevronRight, ChevronDown, PlayCircle,
    FileText, Video, Download, Star, Clock, ArrowUpRight, Zap,
    Shield, CreditCard, Building2, Users, BarChart3, Settings,
    CheckCircle2, AlertTriangle, Lightbulb, ExternalLink, ThumbsUp, ThumbsDown
} from 'lucide-react';

const fd = (d = 0) => ({ initial: { opacity: 0, y: 14 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.36, delay: d, ease: [0.22, 1, 0.36, 1] as any } });

const CATEGORIES = [
    { id: 'getting-started', label: 'Getting Started', icon: <Zap size={16} />, color: '#6366f1', articles: 12 },
    { id: 'accounts', label: 'Accounts & KYC', icon: <Users size={16} />, color: '#10b981', articles: 18 },
    { id: 'transactions', label: 'Transactions', icon: <BarChart3 size={16} />, color: '#3b82f6', articles: 24 },
    { id: 'cards', label: 'Cards Management', icon: <CreditCard size={16} />, color: '#f59e0b', articles: 15 },
    { id: 'loans', label: 'Loans & Lending', icon: <Building2 size={16} />, color: '#ec4899', articles: 20 },
    { id: 'security', label: 'Security & Compliance', icon: <Shield size={16} />, color: '#ef4444', articles: 11 },
    { id: 'reports', label: 'Reports & Analytics', icon: <FileText size={16} />, color: '#8b5cf6', articles: 16 },
    { id: 'settings', label: 'Settings & Config', icon: <Settings size={16} />, color: '#14b8a6', articles: 9 },
];

const ARTICLES = [
    { id: 1, cat: 'getting-started', title: 'Dashboard Overview: Understanding Your Finance Dashboard', time: '5 min read', views: 1840, rating: 4.8, badge: 'Popular', badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
    { id: 2, cat: 'getting-started', title: 'How to Navigate the Branch Management Section', time: '3 min read', views: 1204, rating: 4.6, badge: 'New', badgeColor: 'bg-emerald-100 text-emerald-700 dark:bg-emerald-900/30 dark:text-emerald-400' },
    { id: 3, cat: 'accounts', title: 'KYC Verification Process: Step-by-Step Guide', time: '8 min read', views: 2100, rating: 4.9, badge: 'Popular', badgeColor: 'bg-indigo-100 text-indigo-700 dark:bg-indigo-900/30 dark:text-indigo-400' },
    { id: 4, cat: 'transactions', title: 'Understanding Transaction Limits and Dispute Resolution', time: '6 min read', views: 980, rating: 4.5, badge: null, badgeColor: '' },
    { id: 5, cat: 'security', title: 'Setting Up Two-Factor Authentication (2FA)', time: '4 min read', views: 1560, rating: 4.7, badge: 'Essential', badgeColor: 'bg-rose-100 text-rose-700 dark:bg-rose-900/30 dark:text-rose-400' },
    { id: 6, cat: 'reports', title: 'Generating and Scheduling Custom Reports', time: '7 min read', views: 760, rating: 4.4, badge: null, badgeColor: '' },
];

const VIDEOS = [
    { title: 'Dashboard Walkthrough (Full Tour)', duration: '12:30', thumb: '📊' },
    { title: 'Onboarding a New Customer: Demo', duration: '08:15', thumb: '👤' },
    { title: 'ATM Management & Cash Monitoring', duration: '06:45', thumb: '🏧' },
    { title: 'Fraud Alert Setup & Response', duration: '09:20', thumb: '🛡️' },
];

const FAQS = [
    { q: 'How do I reset a staff member\'s password?', a: 'Go to Branch Management → Branch Staff → select the employee → Actions → Update Profile. From there, use the "Reset Password" option. An email will be sent to the staff member.' },
    { q: 'Why is my ATM showing as "Low Cash" even after refill?', a: 'The system may take up to 5 minutes to sync after a refill is logged. If it persists, go to ATM Management → select the ATM → Remote Restart. If still unresolved, raise a support ticket.' },
    { q: 'How do I export a custom transaction report?', a: 'Navigate to Reports → Custom Report Builder → set your filters → click "Generate". You can download as PDF, Excel, or CSV. For recurring reports, use the "Schedule" option.' },
    { q: 'What does "NPA" status mean for a loan?', a: 'NPA stands for Non-Performing Asset. A loan is classified as NPA when repayment is overdue by 90+ days. You can view all NPA loans under Loans → Overdue & NPA Loans.' },
    { q: 'How do I block a customer\'s card immediately?', a: 'Go to Cards Management → Card Block/Unblock → search for the card number or customer → click "Block Card". For emergency blocking, this takes effect instantly.' },
];

export default function HelpDocumentation() {
    const [search, setSearch] = useState('');
    const [activeCat, setActiveCat] = useState('all');
    const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
    const [feedback, setFeedback] = useState<Record<number, 'up' | 'down'>>({});

    const filtered = ARTICLES.filter(a =>
        (activeCat === 'all' || a.cat === activeCat) &&
        (!search || a.title.toLowerCase().includes(search.toLowerCase()))
    );

    return (
        <div className="space-y-6 pb-12">
            {/* Header */}
            <motion.div {...fd(0)}>
                <div className="flex items-center gap-2 text-xs text-slate-400 mb-1.5">
                    <HelpCircle size={11} /><span className="font-semibold text-slate-700 dark:text-slate-300">Help & Documentation</span>
                </div>
                <h1 className="text-xl font-black text-slate-900 dark:text-white flex items-center gap-2.5">
                    <div className="w-10 h-10 rounded-2xl flex items-center justify-center text-white shadow-lg" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}><HelpCircle size={18} /></div>
                    Help & Documentation
                </h1>
            </motion.div>

            {/* Hero Search */}
            <motion.div {...fd(0.04)} className="relative rounded-2xl overflow-hidden shadow-xl p-8 text-white" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                <div className="absolute inset-0 opacity-10">{[...Array(3)].map((_, i) => <div key={i} className="absolute rounded-full border-2 border-white" style={{ width: 140 + i * 120, height: 140 + i * 120, top: -40, right: -20 + i * 30 }} />)}</div>
                <div className="relative max-w-2xl mx-auto text-center">
                    <p className="text-white/70 text-sm mb-2">FinanceCore Knowledge Base</p>
                    <h2 className="text-2xl font-black mb-6">How can we help you?</h2>
                    <div className="flex items-center gap-3 bg-white/20 backdrop-blur-sm border border-white/30 rounded-2xl px-4 py-3">
                        <Search size={16} className="text-white/70 flex-shrink-0" />
                        <input className="flex-1 bg-transparent text-white placeholder-white/60 text-sm outline-none" placeholder="Search articles, guides, FAQs..." value={search} onChange={e => setSearch(e.target.value)} />
                    </div>
                    <div className="flex justify-center gap-4 mt-5 text-xs text-white/70">
                        {['KYC Process', 'Transaction Limits', '2FA Setup', 'Card Block', 'NPA Loans'].map(t => (
                            <button key={t} onClick={() => setSearch(t)} className="hover:text-white hover:underline transition-colors">{t}</button>
                        ))}
                    </div>
                </div>
            </motion.div>

            {/* Stats Row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { l: 'Total Articles', v: '125+', i: <FileText size={14} />, g: 'from-indigo-500 to-indigo-700' },
                    { l: 'Video Guides', v: '24', i: <Video size={14} />, g: 'from-rose-500 to-rose-700' },
                    { l: 'Avg Read Time', v: '6 min', i: <Clock size={14} />, g: 'from-amber-500 to-orange-600' },
                    { l: 'User Rating', v: '4.8/5', i: <Star size={14} />, g: 'from-emerald-500 to-teal-600' },
                ].map((k, i) => (
                    <motion.div key={k.l} {...fd(0.08 + i * 0.02)} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 flex items-center gap-3">
                        <div className={cn('w-9 h-9 rounded-xl bg-gradient-to-br flex items-center justify-center text-white shadow-sm flex-shrink-0', k.g)}>{k.i}</div>
                        <div><p className="text-base font-black text-slate-800 dark:text-white">{k.v}</p><p className="text-[10px] text-slate-400 uppercase tracking-wide">{k.l}</p></div>
                    </motion.div>
                ))}
            </div>

            {/* Categories */}
            <motion.div {...fd(0.14)}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-3 flex items-center gap-2"><BookOpen size={12} />Browse by Category</p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3">
                    {CATEGORIES.map((cat, i) => (
                        <motion.div key={cat.id} {...fd(0.14 + i * 0.03)} whileHover={{ y: -2 }}
                            onClick={() => setActiveCat(activeCat === cat.id ? 'all' : cat.id)}
                            className={cn('cursor-pointer rounded-2xl border-2 p-4 transition-all shadow-sm hover:shadow-md', activeCat === cat.id ? 'border-indigo-300 bg-indigo-50 dark:bg-indigo-900/20' : 'border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900/80 hover:border-slate-200')}>
                            <div className="w-9 h-9 rounded-xl flex items-center justify-center text-white mb-3 shadow-sm" style={{ background: `linear-gradient(135deg,${cat.color},${cat.color}88)` }}>{cat.icon}</div>
                            <p className="text-xs font-bold text-slate-800 dark:text-white mb-0.5">{cat.label}</p>
                            <p className="text-[10px] text-slate-400">{cat.articles} articles</p>
                        </motion.div>
                    ))}
                </div>
            </motion.div>

            {/* Articles + Videos */}
            <div className="grid lg:grid-cols-3 gap-5">
                {/* Articles */}
                <div className="lg:col-span-2 space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><FileText size={12} />
                            {activeCat === 'all' ? 'Popular Articles' : CATEGORIES.find(c => c.id === activeCat)?.label}
                            <span className="font-normal text-slate-300 dark:text-neutral-600">({filtered.length})</span>
                        </p>
                        {activeCat !== 'all' && <button onClick={() => setActiveCat('all')} className="text-[11px] text-indigo-600 font-bold hover:underline">Clear filter</button>}
                    </div>
                    <div className="space-y-2.5">
                        {(filtered.length > 0 ? filtered : ARTICLES).map((art, i) => (
                            <motion.div key={art.id} {...fd(0.02 * i)} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-all cursor-pointer group">
                                <div className="flex items-start gap-3">
                                    <div className="w-8 h-8 rounded-lg bg-slate-50 dark:bg-neutral-800 flex items-center justify-center flex-shrink-0"><FileText size={14} className="text-indigo-500" /></div>
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start justify-between gap-2 mb-1">
                                            <p className="text-xs font-semibold text-slate-700 dark:text-slate-300 group-hover:text-indigo-600 transition-colors">{art.title}</p>
                                            <ExternalLink size={12} className="text-slate-300 group-hover:text-indigo-500 flex-shrink-0 mt-0.5 transition-colors" />
                                        </div>
                                        <div className="flex items-center gap-3">
                                            <span className="text-[10px] text-slate-400 flex items-center gap-1"><Clock size={9} />{art.time}</span>
                                            <span className="text-[10px] text-slate-400">{art.views.toLocaleString()} views</span>
                                            <span className="text-[10px] text-amber-500 flex items-center gap-0.5"><Star size={9} className="fill-amber-400 text-amber-400" />{art.rating}</span>
                                            {art.badge && <span className={cn('text-[9px] font-bold px-1.5 py-0.5 rounded-full', art.badgeColor)}>{art.badge}</span>}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex gap-2 mt-3 pl-11">
                                    <button onClick={(e) => { e.stopPropagation(); setFeedback(f => ({ ...f, [art.id]: 'up' })); }}
                                        className={cn('flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all', feedback[art.id] === 'up' ? 'bg-emerald-100 text-emerald-700' : 'border border-slate-200 dark:border-neutral-700 text-slate-400 hover:border-emerald-300 hover:text-emerald-600')}>
                                        <ThumbsUp size={10} />Helpful
                                    </button>
                                    <button onClick={(e) => { e.stopPropagation(); setFeedback(f => ({ ...f, [art.id]: 'down' })); }}
                                        className={cn('flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-lg transition-all', feedback[art.id] === 'down' ? 'bg-rose-100 text-rose-700' : 'border border-slate-200 dark:border-neutral-700 text-slate-400 hover:border-rose-300 hover:text-rose-600')}>
                                        <ThumbsDown size={10} />Not helpful
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Videos */}
                <div className="space-y-4">
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2"><Video size={12} />Video Guides</p>
                    <div className="space-y-3">
                        {VIDEOS.map((v, i) => (
                            <motion.div key={i} {...fd(0.02 * i)} className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4 hover:shadow-md transition-all group cursor-pointer">
                                <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-xl bg-slate-50 dark:bg-neutral-800 flex items-center justify-center text-2xl flex-shrink-0">{v.thumb}</div>
                                    <div className="min-w-0">
                                        <p className="text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1 group-hover:text-indigo-600 transition-colors">{v.title}</p>
                                        <div className="flex items-center gap-1.5 text-[10px] text-slate-400"><PlayCircle size={10} className="text-indigo-500" />{v.duration}</div>
                                    </div>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                    <div className="bg-white dark:bg-neutral-900/80 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm p-4">
                        <div className="flex items-center gap-2 mb-3"><Download size={13} className="text-indigo-500" /><p className="text-xs font-bold text-slate-700 dark:text-slate-300">Downloads</p></div>
                        <div className="space-y-2">
                            {[{ l: 'User Manual v3.5', s: '4.2 MB' }, { l: 'Admin Guide', s: '2.8 MB' }, { l: 'API Reference', s: '1.6 MB' }, { l: 'Compliance Checklist', s: '0.9 MB' }].map(d => (
                                <div key={d.l} className="flex items-center justify-between p-2 rounded-lg hover:bg-slate-50 dark:hover:bg-neutral-800 cursor-pointer group transition-colors">
                                    <div className="flex items-center gap-2"><FileText size={11} className="text-slate-400" /><span className="text-[11px] text-slate-600 dark:text-slate-400">{d.l}</span></div>
                                    <span className="text-[9px] text-slate-400">{d.s}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* FAQ */}
            <motion.div {...fd(0.22)}>
                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4 flex items-center gap-2"><Lightbulb size={12} className="text-amber-500" />Frequently Asked Questions</p>
                <div className="space-y-2">
                    {FAQS.map((faq, i) => (
                        <div key={i} className="bg-white dark:bg-neutral-900/80 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden">
                            <button onClick={() => setExpandedFaq(expandedFaq === i ? null : i)}
                                className="w-full flex items-center justify-between p-5 text-left hover:bg-slate-50 dark:hover:bg-neutral-800/40 transition-colors">
                                <p className="text-sm font-semibold text-slate-700 dark:text-slate-300 pr-4">{faq.q}</p>
                                <motion.div animate={{ rotate: expandedFaq === i ? 180 : 0 }} transition={{ duration: 0.2 }} className="flex-shrink-0">
                                    <ChevronDown size={16} className="text-slate-400" />
                                </motion.div>
                            </button>
                            <AnimatePresence>
                                {expandedFaq === i && (
                                    <motion.div initial={{ height: 0 }} animate={{ height: 'auto' }} exit={{ height: 0 }} transition={{ duration: 0.25 }} className="overflow-hidden">
                                        <div className="px-5 pb-5 border-t border-slate-100 dark:border-neutral-800 pt-4">
                                            <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">{faq.a}</p>
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ))}
                </div>
            </motion.div>

            {/* CTA Banner */}
            <motion.div {...fd(0.28)} className="rounded-2xl p-6 flex flex-col sm:flex-row items-center justify-between gap-4" style={{ background: 'linear-gradient(135deg,#6366f1,#4338ca)' }}>
                <div className="text-white">
                    <p className="font-black text-base">Can't find what you're looking for?</p>
                    <p className="text-white/70 text-xs mt-0.5">Our support team is available 24/7 to help you.</p>
                </div>
                <button className="flex items-center gap-2 px-5 py-2.5 text-xs font-bold rounded-xl bg-white text-indigo-700 hover:bg-indigo-50 transition-all shadow-md flex-shrink-0">
                    Contact Support <ArrowUpRight size={13} />
                </button>
            </motion.div>
        </div>
    );
}
