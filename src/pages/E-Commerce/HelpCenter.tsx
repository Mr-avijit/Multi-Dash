import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Search, BookOpen, FileText, CheckCircle2, ChevronRight, 
  HelpCircle, Shield, Settings, Users, CreditCard, Box, MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';

const categories = [
  { id: 'getting-started', title: 'Getting Started', icon: <BookOpen className="text-blue-500" />, count: 12, desc: 'Onboarding guides and platform tours' },
  { id: 'account', title: 'Account Configuration', icon: <Users className="text-emerald-500" />, count: 24, desc: 'Roles, profiles, and team management' },
  { id: 'billing', title: 'Billing & Subscriptions', icon: <CreditCard className="text-rose-500" />, count: 18, desc: 'Invoices, plans, and payment gateways' },
  { id: 'security', title: 'Security & Privacy', icon: <Shield className="text-indigo-500" />, count: 9, desc: '2FA, audit logs, and compliance' },
  { id: 'integrations', title: 'App Integrations', icon: <Box className="text-amber-500" />, count: 32, desc: 'API keys, webhooks, and third-party tools' },
  { id: 'general', title: 'General Settings', icon: <Settings className="text-slate-500" />, count: 15, desc: 'Preferences, notifications, and branding' }
];

const popularArticles = [
  { id: 'art-1', title: 'How to configure custom domains', category: 'General Settings', views: '12k', readTime: '4 min' },
  { id: 'art-2', title: 'Setting up Stripe connect payouts', category: 'Billing & Subscriptions', views: '9.4k', readTime: '6 min' },
  { id: 'art-3', title: 'Inviting new team members with specific roles', category: 'Account Configuration', views: '8.1k', readTime: '3 min' },
  { id: 'art-4', title: 'Resetting 2FA for a locked user', category: 'Security & Privacy', views: '7.5k', readTime: '2 min' },
  { id: 'art-5', title: 'Syncing fulfillment with Shopify', category: 'App Integrations', views: '6.2k', readTime: '8 min' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function HelpCenter() {
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <motion.div 
      className="space-y-8 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="bg-gradient-to-br from-indigo-900 via-blue-900 to-black p-8 sm:p-12 rounded-[2rem] border border-blue-500/20 shadow-[0_8px_30px_rgb(59,130,246,0.3)] relative overflow-hidden group">
        <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 mix-blend-overlay pointer-events-none"></div>
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] -mr-40 -mt-40 transition-colors duration-500"></div>
        
        <div className="relative z-10 flex flex-col items-center text-center max-w-2xl mx-auto">
           <Badge variant="outline" className="bg-blue-500/20 text-blue-300 border-blue-500/30 uppercase tracking-widest font-black shadow-sm mb-6 flex items-center gap-2">
              <HelpCircle size={14} /> Knowledge Base
           </Badge>
           <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight drop-shadow-md mb-4 bg-clip-text text-transparent bg-gradient-to-b from-white to-white/70">
             How can we help you today?
           </h1>
           <p className="text-lg text-blue-200 font-medium mb-8">
             Browse our articles or search for specific solutions regarding your platform experience.
           </p>

           <div className="w-full relative shadow-2xl transition-all group-hover:-translate-y-1 duration-300">
             <Search className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-400 z-10" size={24} />
             <input 
               type="text" 
               placeholder="Search for articles, tutorials, or error codes..." 
               value={searchTerm}
               onChange={(e) => setSearchTerm(e.target.value)}
               className="w-full pl-14 pr-6 py-5 bg-white/10 border border-white/20 rounded-2xl text-lg focus:outline-none focus:ring-4 focus:ring-blue-500/50 transition-all font-semibold text-white placeholder:text-slate-400 backdrop-blur-md"
             />
             <Button variant="primary" className="absolute right-3 top-1/2 -translate-y-1/2 bg-blue-600 hover:bg-blue-500 text-white rounded-xl px-6 py-2.5 shadow-lg shadow-blue-500/30 font-bold">
               Search
             </Button>
           </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        
        {/* Categories Grid */}
        <motion.div variants={itemVariants} className="lg:col-span-2 space-y-6">
           <div className="flex items-center justify-between">
             <h2 className="text-2xl font-bold text-slate-900 dark:text-white tracking-tight">Browse Topics</h2>
           </div>
           
           <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {categories.map((cat, idx) => (
                 <div key={cat.id} className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1 cursor-pointer">
                    <div className="flex items-start gap-4">
                       <div className="p-3 bg-slate-50 dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-2xl shadow-inner group-hover:bg-white dark:group-hover:bg-neutral-800 transition-colors shrink-0">
                         {React.cloneElement(cat.icon, { size: 28, className: cn(cat.icon.props.className, 'stroke-[2]') })}
                       </div>
                       <div>
                         <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight mb-1 group-hover:text-blue-600 transition-colors">{cat.title}</h3>
                         <p className="text-sm font-medium text-slate-500 dark:text-slate-400 mb-3 leading-snug">{cat.desc}</p>
                         <span className="text-xs font-bold text-slate-400 bg-slate-100 dark:bg-neutral-900 px-2.5 py-1 rounded-md border border-slate-200 dark:border-neutral-800">{cat.count} articles</span>
                       </div>
                    </div>
                 </div>
              ))}
           </div>
        </motion.div>

        {/* Sidebar Panel */}
        <motion.div variants={itemVariants} className="space-y-6">
          <div className="bg-white dark:bg-neutral-950 p-6 sm:p-8 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] relative overflow-hidden group transition-all duration-300">
             <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-6">Popular Articles</h3>
             <div className="space-y-4">
               {popularArticles.map((article, idx) => (
                 <div key={article.id} className="group/item flex items-start gap-3 cursor-pointer">
                    <div className="mt-1">
                      <FileText size={18} className="text-slate-400 group-hover/item:text-blue-500 transition-colors" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-800 dark:text-slate-200 group-hover/item:text-blue-600 transition-colors leading-snug">{article.title}</h4>
                      <div className="flex items-center gap-2 mt-1.5 text-xs font-medium text-slate-500">
                         <span>{article.category}</span>
                         <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-neutral-700"></span>
                         <span>{article.readTime}</span>
                      </div>
                    </div>
                 </div>
               ))}
             </div>
             <Button variant="outline" className="w-full mt-6 border-slate-200 dark:border-neutral-800 font-bold shadow-sm rounded-xl">View All Articles</Button>
          </div>

          <div className="bg-indigo-50 dark:bg-indigo-900/10 p-6 sm:p-8 rounded-3xl border border-indigo-100 dark:border-indigo-900/30 overflow-hidden relative group">
             <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-3xl -mr-10 -mt-10"></div>
             <div className="p-3 bg-indigo-100 dark:bg-indigo-900/30 rounded-2xl w-max mb-5 border border-indigo-200 dark:border-indigo-800/50 shadow-inner">
               <MessageSquare size={24} className="text-indigo-600 dark:text-indigo-400" />
             </div>
             <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight mb-2">Still need help?</h3>
             <p className="text-sm text-slate-600 dark:text-slate-400 font-medium mb-6 leading-relaxed">
               Can't find the answer you're looking for? Our dedicated support team is available 24/7 to assist you.
             </p>
             <Button variant="primary" className="w-full bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl h-11 shadow-lg shadow-indigo-500/30 font-bold hover:-translate-y-0.5 transition-transform">
               Contact Support <ChevronRight size={16} className="ml-1" />
             </Button>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
