import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Phone, Mail, MessageCircle, MapPin, 
  Clock, Globe, ArrowRight, Zap, ShieldCheck
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function ContactSupport() {
  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-7xl mx-auto flex flex-col items-center justify-center pt-8 sm:pt-16"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <div className="text-center max-w-2xl mb-12 relative z-10 px-4">
         <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-blue-500/10 dark:bg-blue-500/5 blur-[120px] rounded-full pointer-events-none -z-10"></div>
         
         <Badge variant="outline" className="bg-blue-50 text-blue-600 border-blue-200 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400 font-bold uppercase tracking-widest px-3 py-1 mb-6 shadow-sm mx-auto">
            Get in Touch
         </Badge>
         <h1 className="text-4xl sm:text-5xl font-black text-slate-900 dark:text-white tracking-tight mb-4 drop-shadow-sm">
           Contact Our Dedicated Team
         </h1>
         <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed max-w-xl mx-auto">
           Need assistance with your platform integration or have a question about billing? We are available globally 24/7 across multiple channels.
         </p>
      </div>

      <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full px-4">
         
         {/* Live Chat Card */}
         <div className="bg-white dark:bg-neutral-950 p-8 rounded-[2rem] border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_20px_40px_-10px_rgb(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-2 cursor-pointer flex flex-col h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
            <div className="p-4 bg-blue-50 dark:bg-blue-900/20 w-max rounded-2xl mb-6 shadow-inner border border-blue-100 dark:border-blue-900/50 group-hover:scale-110 transition-transform duration-300">
               <MessageCircle size={28} className="text-blue-600 dark:text-blue-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Live Chat</h3>
            <p className="text-slate-500 font-medium mb-6 flex-1">
              Connect instantly with a support representative via our interactive portal.
            </p>
            <div className="flex items-center gap-2 mb-8 border-b-2 border-slate-100 dark:border-neutral-900 pb-6 w-full">
               <span className="flex h-3 w-3 rounded-full bg-emerald-500 animate-pulse"></span>
               <span className="text-sm font-bold text-slate-600 dark:text-slate-400">Wait time: ~2 mins</span>
            </div>
            <Button variant="primary" className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-12 shadow-lg shadow-blue-500/20 font-bold group-hover:bg-slate-900 dark:group-hover:bg-white dark:group-hover:text-black transition-colors">
              Start Conversation <ArrowRight size={18} className="ml-2" />
            </Button>
         </div>

         {/* Phone Support Card */}
         <div className="bg-white dark:bg-neutral-950 p-8 rounded-[2rem] border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_20px_40px_-10px_rgb(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-2 cursor-pointer flex flex-col h-full">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-indigo-500/20 transition-colors duration-500"></div>
            <div className="p-4 bg-indigo-50 dark:bg-indigo-900/20 w-max rounded-2xl mb-6 shadow-inner border border-indigo-100 dark:border-indigo-900/50 group-hover:scale-110 transition-transform duration-300">
               <Phone size={28} className="text-indigo-600 dark:text-indigo-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Phone Call</h3>
            <p className="text-slate-500 font-medium mb-6 flex-1">
              For complex issues involving billing, security, or enterprise integration.
            </p>
            <div className="flex flex-col gap-2 mb-8 border-b-2 border-slate-100 dark:border-neutral-900 pb-6 w-full text-slate-600 dark:text-slate-400 font-bold text-sm">
               <span className="flex items-center gap-2"><Globe size={16} /> North America: 1-800-000-0000</span>
               <span className="flex items-center gap-2"><Globe size={16} /> Interational: +44 20 7000 0000</span>
            </div>
            <Button variant="outline" className="w-full border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 rounded-xl h-12 shadow-sm font-bold group-hover:border-indigo-500/50 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
              Call Now
            </Button>
         </div>

         {/* Email Support Card */}
         <div className="bg-white dark:bg-neutral-950 p-8 rounded-[2rem] border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] hover:shadow-[0_20px_40px_-10px_rgb(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-2 cursor-pointer flex flex-col h-full lg:mt-0 md:mt-6 mt-0">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-emerald-500/20 transition-colors duration-500"></div>
            <div className="p-4 bg-emerald-50 dark:bg-emerald-900/20 w-max rounded-2xl mb-6 shadow-inner border border-emerald-100 dark:border-emerald-900/50 group-hover:scale-110 transition-transform duration-300">
               <Mail size={28} className="text-emerald-600 dark:text-emerald-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Email Support</h3>
            <p className="text-slate-500 font-medium mb-6 flex-1">
              Submit a detailed query. We recommend attaching screenshots or error logs.
            </p>
            <div className="flex flex-col gap-2 mb-8 border-b-2 border-slate-100 dark:border-neutral-900 pb-6 w-full text-slate-600 dark:text-slate-400 font-bold text-sm">
               <span className="flex items-center gap-2"><Clock size={16} /> Returns within 24 hours</span>
               <span className="flex items-center gap-2"><ShieldCheck size={16} /> Secure attachment portal</span>
            </div>
            <Button variant="outline" className="w-full border-slate-200 dark:border-neutral-800 text-slate-700 dark:text-slate-300 rounded-xl h-12 shadow-sm font-bold group-hover:border-emerald-500/50 group-hover:text-emerald-600 dark:group-hover:text-emerald-400 transition-colors">
              support@company.com
            </Button>
         </div>

      </motion.div>
    </motion.div>
  );
}
