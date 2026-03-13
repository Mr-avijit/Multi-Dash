import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  BookOpen, Terminal, Code, Settings, Server, FileText, 
  ChevronRight, Search, Menu, Download, ExternalLink, Zap
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';

const docCategories = [
  {
    title: 'Getting Started',
    icon: <Zap size={18} className="text-amber-500" />,
    items: ['Quick Start Guide', 'Platform Overview', 'System Requirements']
  },
  {
    title: 'Authentication',
    icon: <ShieldCheck size={18} className="text-emerald-500" />,
    items: ['OAuth 2.0 Flow', 'API Keys', 'SAML & SSO']
  },
  {
    title: 'Core Resources',
    icon: <Server size={18} className="text-blue-500" />,
    items: ['Users', 'Organizations', 'Roles & Permissions']
  },
  {
    title: 'Endpoints & APIs',
    icon: <Terminal size={18} className="text-indigo-500" />,
    items: ['REST API Reference', 'GraphQL Explorer', 'Webhooks']
  },
  {
    title: 'SDKs & Libraries',
    icon: <Code size={18} className="text-rose-500" />,
    items: ['Node.js SDK', 'Python Library', 'React Components']
  }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function Documentation() {
  const [activeTab, setActiveTab] = useState('Quick Start Guide');
  const [searchTerm, setSearchTerm] = useState('');

  return (
    <motion.div 
      className="space-y-6 pb-10 max-w-7xl mx-auto h-[calc(100vh-100px)] flex flex-col"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      {/* Header */}
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 dark:bg-neutral-900/10 p-4 sm:p-6 rounded-3xl border border-slate-100 dark:border-neutral-800/50 backdrop-blur-sm shadow-sm shrink-0">
        <div className="flex items-center gap-4">
           <div className="p-3 bg-indigo-500 text-white rounded-2xl shadow-inner shadow-indigo-600/50">
             <BookOpen size={24} />
           </div>
           <div>
             <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Developer Documentation</h1>
             <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium">Complete API reference, SDKs, and integration guides.</p>
           </div>
        </div>
        <div className="flex items-center gap-3 w-full sm:w-auto">
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search docs..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2 w-full bg-slate-100/80 dark:bg-neutral-900/80 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/30 transition-all font-semibold shadow-inner"
            />
          </div>
          <Button variant="outline" className="hidden sm:inline-flex border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 rounded-xl shadow-sm font-semibold">
            <ExternalLink size={16} className="mr-2" /> API Status
          </Button>
        </div>
      </motion.div>

      {/* Main Content Area */}
      <motion.div variants={itemVariants} className="flex-1 flex flex-col lg:flex-row gap-6 min-h-0">
         
         {/* Sidebar Navigation */}
         <div className="w-full lg:w-72 shrink-0 bg-white dark:bg-neutral-950 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] overflow-y-auto hidden lg:block scrollbar-hide p-6">
           <div className="space-y-8">
             {docCategories.map((cat, idx) => (
               <div key={idx}>
                 <h4 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider mb-4 flex items-center gap-2">
                   {cat.icon} {cat.title}
                 </h4>
                 <ul className="space-y-2">
                   {cat.items.map((item, idy) => (
                     <li key={idy}>
                       <button
                         onClick={() => setActiveTab(item)}
                         className={cn(
                           "w-full text-left px-3 py-2 text-sm font-semibold rounded-lg transition-colors border-l-2",
                           activeTab === item 
                             ? "bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400 border-indigo-500 shadow-sm"
                             : "text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-slate-200 hover:bg-slate-50 dark:hover:bg-neutral-900 border-transparent"
                         )}
                       >
                         {item}
                       </button>
                     </li>
                   ))}
                 </ul>
               </div>
             ))}
           </div>
         </div>

         {/* Content Pane */}
         <div className="flex-1 bg-white dark:bg-neutral-950 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] overflow-y-auto p-8 sm:p-10 relative group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/5 rounded-full blur-[80px] -mr-20 -mt-20 pointer-events-none"></div>
            
            <div className="max-w-3xl">
              <Badge variant="outline" className="mb-4 bg-indigo-50/50 text-indigo-600 border-indigo-200 dark:bg-indigo-900/20 dark:border-indigo-800 dark:text-indigo-400 tracking-wider font-bold">
                 v2.4.1 (Current)
              </Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white mb-4 tracking-tight">{activeTab}</h2>
              <p className="text-lg text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-8">
                Welcome to the official developer documentation. This guide will walk you through the essential concepts and provide code examples to get you integrated within minutes.
              </p>

              <hr className="border-slate-100 dark:border-neutral-800 my-8" />

              <div className="space-y-8">
                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Authentication</h3>
                  <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-4">
                    All API requests must be authenticated via a Bearer token in the Authorization header. You can generate API keys directly from your developer dashboard.
                  </p>
                  
                  <div className="bg-slate-900 dark:bg-[#1e1e2e] rounded-xl p-4 overflow-x-auto shadow-inner border border-slate-800">
                    <pre className="text-sm font-mono text-emerald-400">
                      <span className="text-blue-400">curl</span> -X GET \
                      <br/>  https://api.example.com/v1/users \
                      <br/>  -H <span className="text-amber-300">'Authorization: Bearer YOUR_API_KEY'</span> \
                      <br/>  -H <span className="text-amber-300">'Content-Type: application/json'</span>
                    </pre>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Response Format</h3>
                  <p className="text-slate-600 dark:text-slate-400 font-medium leading-relaxed mb-4">
                    The API responds with standard JSON objects containing a <code>data</code> array or object depending on the endpoint type.
                  </p>
                  
                  <div className="bg-slate-900 dark:bg-[#1e1e2e] rounded-xl p-4 overflow-x-auto shadow-inner border border-slate-800">
                    <pre className="text-sm font-mono text-slate-300">
{`{
  "status": 200,
  "data": {
    "id": "usr_9481230",
    "email": "developer@example.com",
    "created_at": "2023-10-24T12:00:00Z"
  }
}`}
                    </pre>
                  </div>
                </div>
              </div>

              <div className="mt-12 flex items-center justify-between border-t border-slate-100 dark:border-neutral-800 pt-8">
                 <Button variant="ghost" className="text-slate-500 font-bold hover:bg-slate-50 dark:hover:bg-neutral-900 rounded-xl h-12 px-6 shadow-sm border border-slate-200/50 dark:border-neutral-800/50">
                    Previous Topic
                 </Button>
                 <Button variant="primary" className="bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl h-12 px-6 shadow-lg shadow-indigo-600/30">
                    Next: Endpoints <ChevronRight size={16} className="ml-2" />
                 </Button>
              </div>
            </div>
         </div>
      </motion.div>
    </motion.div>
  );
}

// Interal placeholder
function ShieldCheck(props: any) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/>
      <path d="m9 12 2 2 4-4"/>
    </svg>
  );
}
