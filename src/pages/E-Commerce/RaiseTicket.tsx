import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Ticket, Paperclip, Send, AlertTriangle, 
  HelpCircle, Server, CreditCard, Box, ChevronDown, CheckCircle2
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

const ticketTypes = [
  { id: 'billing', label: 'Billing & Subscriptions', icon: <CreditCard size={18} /> },
  { id: 'technical', label: 'Technical Issue', icon: <Server size={18} /> },
  { id: 'account', label: 'Account Access', icon: <HelpCircle size={18} /> },
  { id: 'integration', label: 'API / Integration', icon: <Box size={18} /> }
];

export function RaiseTicket() {
  const [selectedType, setSelectedType] = useState('technical');
  const [ticketState, setTicketState] = useState<'draft' | 'submitting' | 'success'>('draft');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setTicketState('submitting');
    setTimeout(() => {
      setTicketState('success');
    }, 1500);
  };

  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-4xl mx-auto pt-8 sm:pt-12"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="text-center mb-10">
        <h1 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight mb-4 drop-shadow-sm">
           Open a Support Ticket
        </h1>
        <p className="text-base text-slate-500 font-medium">
           Provide detailed information so our support engineers can resolve your issue quickly.
        </p>
      </motion.div>

      {ticketState === 'success' ? (
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-emerald-50 dark:bg-emerald-900/10 border border-emerald-200 dark:border-emerald-800 p-10 sm:p-16 rounded-[2rem] text-center shadow-[0_8px_30px_rgb(16,185,129,0.15)] max-w-2xl mx-auto"
        >
           <div className="w-20 h-20 bg-emerald-100 dark:bg-emerald-900/40 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
             <CheckCircle2 size={40} className="text-emerald-500" />
           </div>
           <h2 className="text-3xl font-black text-slate-900 dark:text-white mb-2 tracking-tight">Ticket Submitted</h2>
           <p className="text-slate-600 dark:text-slate-400 font-medium mb-8">
             Your request has been securely logged with ID <strong>#TKT-8903</strong>. Our team will review priority metrics and respond within SLA windows.
           </p>
           <Button variant="primary" onClick={() => setTicketState('draft')} className="bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl h-12 shadow-lg shadow-emerald-500/30 font-bold px-8">
             Create Another Ticket
           </Button>
        </motion.div>
      ) : (
        <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 p-6 sm:p-10 rounded-[2rem] border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group">
          <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-slate-500/5 rounded-full blur-[100px] -mr-40 -mt-20 pointer-events-none"></div>
          
          <form className="relative z-10 space-y-8" onSubmit={handleSubmit}>
            {/* Category Selection */}
            <div>
              <label className="block text-sm font-bold text-slate-900 dark:text-white mb-4 uppercase tracking-wider">
                1. What is the nature of your request?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                 {ticketTypes.map(type => (
                   <button
                     key={type.id}
                     type="button"
                     onClick={() => setSelectedType(type.id)}
                     className={cn(
                       "flex flex-col items-center justify-center p-4 rounded-2xl border-2 transition-all duration-300 shadow-sm",
                       selectedType === type.id
                         ? "border-blue-500 bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-400 scale-[1.02] shadow-blue-500/20"
                         : "border-slate-100 dark:border-neutral-800 bg-white dark:bg-neutral-900 text-slate-500 hover:border-slate-300 dark:hover:border-neutral-700 hover:bg-slate-50 dark:hover:bg-neutral-800"
                     )}
                   >
                     <div className="mb-3 p-3 rounded-full bg-white dark:bg-neutral-950 shadow-inner">
                        {type.icon}
                     </div>
                     <span className="font-bold text-sm tracking-tight">{type.label}</span>
                   </button>
                 ))}
              </div>
            </div>

            <hr className="border-slate-100 dark:border-neutral-800" />

            {/* Form Fields */}
            <div className="space-y-6">
               <label className="block text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider">
                 2. Provide Details
               </label>

               <div className="space-y-4">
                 <div className="space-y-2">
                   <label className="text-sm font-bold text-slate-600 dark:text-slate-400">Subject</label>
                   <input type="text" required placeholder="E.g. API returns 429 Too Many Requests" className="w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 shadow-inner" />
                 </div>

                 <div className="space-y-2">
                   <label className="flex justify-between items-center text-sm font-bold text-slate-600 dark:text-slate-400">
                     <span>Priority Level</span>
                     <span className="text-xs font-bold text-rose-500 flex items-center bg-rose-50 dark:bg-rose-900/20 px-2 py-1 rounded-md border border-rose-100 dark:border-rose-900/50"><AlertTriangle size={12} className="mr-1" /> Use Critical only for outages</span>
                   </label>
                   <div className="relative">
                     <select className="appearance-none w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-slate-900 dark:text-white shadow-inner cursor-pointer">
                        <option value="low">Low (General Query)</option>
                        <option value="medium">Medium (Impaired Functionality)</option>
                        <option value="high">High (Major Feature Broken)</option>
                        <option value="critical">Critical (System Outage)</option>
                     </select>
                     <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={16} />
                   </div>
                 </div>

                 <div className="space-y-2">
                   <label className="text-sm font-bold text-slate-600 dark:text-slate-400">Description</label>
                   <textarea required rows={6} placeholder="Please describe the issue in detail, including steps to reproduce, expected behavior, and actual behavior." className="w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-xl px-4 py-3 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-blue-500/40 focus:border-blue-500 transition-all text-slate-900 dark:text-white placeholder:text-slate-400 shadow-inner resize-none"></textarea>
                 </div>
               </div>
            </div>

            {/* Attachments */}
            <div className="border border-dashed border-slate-300 dark:border-neutral-700 bg-slate-50 dark:bg-neutral-900/50 rounded-2xl p-8 text-center transition-colors hover:bg-slate-100 dark:hover:bg-neutral-800/80 cursor-pointer group">
               <div className="w-12 h-12 bg-white dark:bg-neutral-950 rounded-full flex items-center justify-center mx-auto mb-4 shadow-sm group-hover:scale-110 transition-transform">
                 <Paperclip size={20} className="text-slate-400 dark:text-slate-500" />
               </div>
               <p className="text-sm font-bold text-slate-700 dark:text-slate-300">Click or drag to attach files</p>
               <p className="text-xs font-medium text-slate-500 mt-1">Screenshots, server logs, or JSON payloads (max 10MB)</p>
            </div>

            {/* Submit */}
            <div className="flex justify-end pt-4 border-t border-slate-100 dark:border-neutral-800">
               <Button 
                 type="submit" 
                 disabled={ticketState === 'submitting'}
                 variant="primary" 
                 className="bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 shadow-lg shadow-blue-500/30 font-bold px-8 w-full sm:w-auto transition-all disabled:opacity-70 disabled:cursor-not-allowed"
               >
                 {ticketState === 'submitting' ? (
                   <span className="flex items-center gap-2 text-white">
                      Processing...
                   </span>
                 ) : (
                   <span className="flex items-center gap-2">
                      Submit Ticket <Send size={18} className="translate-y-[1px]" />
                   </span>
                 )}
               </Button>
            </div>
          </form>
        </motion.div>
      )}
    </motion.div>
  );
}
