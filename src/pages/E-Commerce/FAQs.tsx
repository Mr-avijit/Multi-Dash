import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { HelpCircle, Plus, Search, ChevronDown, Edit2, Trash2, Settings, Save, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const containerVariants = { hidden: { opacity: 0 }, visible: { opacity: 1, transition: { staggerChildren: 0.1 } } };
const itemVariants = { hidden: { y: 20, opacity: 0 }, visible: { y: 0, opacity: 1 } };

const MOCK_FAQS = [
    { id: 1, question: 'What is your return policy?', answer: 'We offer a 30-day money-back guarantee. If you are not satisfied with your purchase, you can return it within 30 days for a full refund.', category: 'Orders' },
    { id: 2, question: 'How long does shipping take?', answer: 'Standard shipping takes 3-5 business days. Expedited shipping is available at checkout for 1-2 day delivery.', category: 'Shipping' },
    { id: 3, question: 'Do you ship internationally?', answer: 'Yes, we ship to over 50 countries worldwide. International shipping rates and times vary by location.', category: 'Shipping' },
    { id: 4, question: 'What payment methods do you accept?', answer: 'We accept all major credit cards, PayPal, Apple Pay, and Google Pay securely.', category: 'Payments' },
];

export function FAQs() {
    const [faqs, setFaqs] = useState(MOCK_FAQS);
    const [openIndex, setOpenIndex] = useState<number | null>(1);

    // Inline Creation State
    const [showCreate, setShowCreate] = useState(false);
    const [newQuestion, setNewQuestion] = useState('');
    const [newAnswer, setNewAnswer] = useState('');
    const [newCategory, setNewCategory] = useState('General');

    const toggleFaq = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    const handleCreate = () => {
        if (!newQuestion || !newAnswer) return;
        setFaqs([{ id: Date.now(), question: newQuestion, answer: newAnswer, category: newCategory }, ...faqs]);
        setNewQuestion('');
        setNewAnswer('');
        setShowCreate(false);
        setOpenIndex(0); // Open the newly created one
    };

    const deleteFaq = (e: React.MouseEvent, id: number) => {
        e.stopPropagation();
        setFaqs(faqs.filter(f => f.id !== id));
    };

    return (
        <motion.div variants={containerVariants} initial="hidden" animate="visible" className="w-full mx-auto pb-20 px-4 sm:px-6 lg:px-8 space-y-6">
            <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
                <div>
                    <h1 className="text-3xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-3">
                        <div className="p-2.5 bg-blue-500/10 text-blue-500 rounded-xl">
                            <HelpCircle size={24} />
                        </div>
                        FAQs Management
                    </h1>
                    <p className="text-slate-500 dark:text-slate-400 text-base mt-2 font-medium">Curate a high-converting knowledge base for your customers.</p>
                </div>
                <div className="flex gap-3 w-full sm:w-auto">
                    <button className="h-11 px-6 bg-white dark:bg-neutral-900 rounded-xl font-bold flex items-center gap-2 border border-slate-200 dark:border-neutral-800 transition-all shadow-sm hover:bg-slate-50 dark:hover:bg-neutral-800 hover:-translate-y-0.5 whitespace-nowrap">
                        <Settings size={18} /> Manage Themes
                    </button>
                    <button
                        onClick={() => setShowCreate(!showCreate)}
                        className={`h-11 px-6 rounded-xl font-bold flex items-center gap-2 transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5 whitespace-nowrap ${showCreate ? 'bg-slate-200 text-slate-700 dark:bg-neutral-800 dark:text-slate-300' : 'bg-blue-600 hover:bg-blue-700 text-white shadow-blue-500/20'}`}
                    >
                        {showCreate ? <X size={18} /> : <Plus size={18} />}
                        {showCreate ? 'Cancel' : 'Add FAQ'}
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
                        <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border-l-[6px] border border-blue-500 border-y-slate-200 border-r-slate-200 dark:border-y-neutral-800 dark:border-r-neutral-800 rounded-3xl p-8 shadow-2xl relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-blue-500/5 blur-3xl rounded-full translate-x-1/2 -translate-y-1/2 pointer-events-none" />

                            <h3 className="text-2xl font-black text-blue-600 dark:text-blue-400 mb-6 flex items-center gap-3">
                                <Plus size={24} className="p-1 bg-blue-100 dark:bg-blue-900/50 rounded-lg" /> New Question
                            </h3>

                            <div className="space-y-5">
                                <div className="grid grid-cols-1 md:grid-cols-4 gap-5">
                                    <div className="md:col-span-3">
                                        <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2 block">Question Title</label>
                                        <input
                                            value={newQuestion} onChange={e => setNewQuestion(e.target.value)}
                                            type="text" placeholder="e.g. Do you offer international shipping?"
                                            className="w-full h-14 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 text-lg font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner"
                                        />
                                    </div>
                                    <div>
                                        <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2 block">Category Tag</label>
                                        <select
                                            value={newCategory} onChange={e => setNewCategory(e.target.value)}
                                            className="w-full h-14 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 text-base font-bold text-slate-900 dark:text-white focus:outline-none focus:border-blue-500 transition-all cursor-pointer shadow-inner"
                                        >
                                            <option>General</option>
                                            <option>Orders</option>
                                            <option>Shipping</option>
                                            <option>Payments</option>
                                            <option>Returns</option>
                                        </select>
                                    </div>
                                </div>

                                <div>
                                    <label className="text-[10px] font-black tracking-widest uppercase text-slate-400 mb-2 block">Detailed Answer</label>
                                    <textarea
                                        value={newAnswer} onChange={e => setNewAnswer(e.target.value)}
                                        placeholder="Write a clear, concise answer..."
                                        rows={4}
                                        className="w-full bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-2xl p-5 text-base font-medium text-slate-900 dark:text-white outline-none resize-none focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 transition-all shadow-inner"
                                    />
                                </div>

                                <div className="flex justify-end pt-2">
                                    <button onClick={handleCreate} className="h-12 px-10 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-black shadow-xl shadow-blue-500/20 hover:scale-[1.02] transition-transform flex items-center justify-center gap-2">
                                        <Save size={18} /> Publish to Help Center
                                    </button>
                                </div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <motion.div variants={itemVariants} className="flex flex-col xl:flex-row gap-8">
                {/* Categories Sidebar */}
                <div className="w-full xl:w-80 flex-shrink-0 space-y-4">
                    <div className="bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border border-slate-200 dark:border-neutral-800 rounded-[2rem] p-6 shadow-xl sticky top-8">
                        <div className="relative mb-6">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                            <input
                                type="text"
                                placeholder="Search DB..."
                                className="w-full pl-11 pr-4 h-12 bg-slate-50 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-bold focus:outline-none focus:border-blue-500 transition-colors shadow-inner"
                            />
                        </div>

                        <h3 className="text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-4 px-2">Data Categories</h3>
                        <nav className="space-y-1.5">
                            {['All Topics', 'Orders & Returns', 'Shipping', 'Payments', 'Account'].map((cat, i) => (
                                <button key={i} className={`w-full flex items-center justify-between px-4 py-3 rounded-xl font-bold transition-all ${i === 0 ? 'bg-blue-50 border border-blue-200 dark:bg-blue-500/10 dark:border-blue-800 text-blue-600 dark:text-blue-400 shadow-sm' : 'text-slate-600 dark:text-slate-400 border border-transparent hover:bg-white dark:hover:bg-neutral-800 hover:border-slate-200 dark:hover:border-neutral-700'}`}>
                                    {cat}
                                    <span className={`text-[10px] px-2 py-0.5 rounded-md ${i === 0 ? 'bg-white dark:bg-neutral-800 text-blue-600 shadow-sm' : 'bg-slate-100 dark:bg-neutral-950 text-slate-500'}`}>{i === 0 ? '24' : Math.floor(Math.random() * 8) + 1}</span>
                                </button>
                            ))}
                        </nav>
                        <button className="w-full mt-6 h-12 border-2 border-dashed border-slate-200 dark:border-neutral-800 rounded-xl text-slate-400 font-bold hover:text-blue-500 hover:border-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-colors flex items-center justify-center gap-2">
                            <Plus size={16} /> New Category
                        </button>
                    </div>
                </div>

                {/* FAQ List */}
                <div className="flex-1 space-y-4">
                    <AnimatePresence>
                        {faqs.map((faq, i) => {
                            const isOpen = openIndex === i;
                            return (
                                <motion.div
                                    layout
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, scale: 0.95 }}
                                    key={faq.id}
                                    className={`group overflow-hidden bg-white/80 dark:bg-neutral-900/80 backdrop-blur-xl border rounded-[1.5rem] transition-all duration-300 ${isOpen ? 'border-blue-400 dark:border-blue-600 shadow-xl shadow-blue-500/5' : 'border-slate-200 dark:border-neutral-800 shadow-md hover:border-blue-300 dark:hover:border-neutral-700'}`}
                                >
                                    <div className={`flex items-start sm:items-center gap-4 p-6 sm:p-8 cursor-pointer ${isOpen ? 'bg-blue-50/30 dark:bg-blue-900/5' : 'bg-transparent'}`} onClick={() => toggleFaq(i)}>
                                        <div className="flex-1">
                                            <div className="flex items-center gap-2 mb-2">
                                                <span className="text-[10px] uppercase tracking-widest font-black text-blue-600 dark:text-blue-400 bg-blue-100/50 dark:bg-blue-900/30 px-2.5 py-1 rounded-md border border-blue-200/50 dark:border-blue-800/50">{faq.category}</span>
                                            </div>
                                            <h3 className={`text-xl sm:text-2xl font-black tracking-tight transition-colors ${isOpen ? 'text-blue-600 dark:text-blue-400' : 'text-slate-900 dark:text-white group-hover:text-blue-500'}`}>{faq.question}</h3>
                                        </div>
                                        <div className="flex items-center gap-2 pt-2 sm:pt-0">
                                            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-400 hover:text-blue-500 shadow-sm transition-colors hover:border-blue-300" title="Edit"><Edit2 size={16} /></button>
                                            <button onClick={(e) => deleteFaq(e, faq.id)} className="w-10 h-10 flex items-center justify-center rounded-xl bg-white dark:bg-neutral-800 border border-slate-200 dark:border-neutral-700 text-slate-400 hover:text-red-500 shadow-sm transition-colors hover:border-red-300" title="Delete"><Trash2 size={16} /></button>
                                            <div className={cn("w-10 h-10 flex items-center justify-center rounded-xl transition-all duration-300 ml-2 shadow-sm", isOpen ? "rotate-180 bg-blue-600 text-white" : "bg-slate-100 dark:bg-neutral-950 border border-slate-200 dark:border-neutral-800 text-slate-500")}>
                                                <ChevronDown size={20} strokeWidth={3} />
                                            </div>
                                        </div>
                                    </div>

                                    <AnimatePresence>
                                        {isOpen && (
                                            <motion.div
                                                initial={{ height: 0, opacity: 0 }}
                                                animate={{ height: 'auto', opacity: 1 }}
                                                exit={{ height: 0, opacity: 0 }}
                                                transition={{ duration: 0.4, ease: [0.04, 0.62, 0.23, 0.98] }}
                                            >
                                                <div className="px-6 sm:px-8 pb-8 pt-4 border-t border-slate-100 dark:border-neutral-800/50">
                                                    <p className="text-base sm:text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed bg-slate-50 dark:bg-neutral-950 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-inner">
                                                        {faq.answer}
                                                    </p>
                                                </div>
                                            </motion.div>
                                        )}
                                    </AnimatePresence>
                                </motion.div>
                            );
                        })}
                    </AnimatePresence>
                </div>
            </motion.div>
        </motion.div>
    );
}
