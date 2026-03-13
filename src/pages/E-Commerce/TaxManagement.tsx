import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  Building2, Percent, Calculator, FileText, Download, UploadCloud,
  CheckCircle2, AlertCircle, Clock, Search, MoreHorizontal, ArrowUpRight,
  ChevronRight, Calendar, Globe
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { Button } from '@/components/ui/button-1';
import { Badge } from '@/components/ui/badge-2';
import CountUp from '@/components/ui/count-up';

const taxReportsAll = [
  { id: 'TX-2023-Q3', period: 'Q3 2023', type: 'Sales Tax', status: 'Filed', amount: 45200.50, date: 'Oct 15, 2023', region: 'North America', document: 'PDF' },
  { id: 'TX-2023-Q4', period: 'Q4 2023', type: 'Sales Tax', status: 'Pending', amount: 52100.75, date: 'Jan 15, 2024', region: 'North America', document: 'Required' },
  { id: 'TX-VAT-0923', period: 'Sep 2023', type: 'VAT Returns', status: 'Filed', amount: 18450.00, date: 'Oct 20, 2023', region: 'Europe', document: 'PDF' },
  { id: 'TX-GST-1023', period: 'Oct 2023', type: 'GST Returns', status: 'Overdue', amount: 8920.25, date: 'Nov 05, 2023', region: 'APAC', document: 'Missing' },
  { id: 'TX-2023-Y', period: 'Annual 2023', type: 'Corporate Tax', status: 'Drafting', amount: 145000.00, date: 'Apr 15, 2024', region: 'Global', document: 'In Progress' },
  { id: 'TX-2024-Q1', period: 'Q1 2024', type: 'Sales Tax', status: 'Drafting', amount: 56420.20, date: 'Apr 15, 2024', region: 'North America', document: 'In Progress' },
  { id: 'TX-VAT-1223', period: 'Dec 2023', type: 'VAT Returns', status: 'Pending', amount: 22100.00, date: 'Jan 20, 2024', region: 'Europe', document: 'Required' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
};

const itemVariants = {
  hidden: { y: 20, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { type: "spring", stiffness: 100, damping: 15 } }
};

export function TaxManagement() {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeTab, setActiveTab] = useState('All Filings');

  const filteredReports = taxReportsAll.filter(r => {
    const matchesSearch = r.id.toLowerCase().includes(searchTerm.toLowerCase()) || r.region.toLowerCase().includes(searchTerm.toLowerCase()) || r.type.toLowerCase().includes(searchTerm.toLowerCase());
    if (!matchesSearch) return false;
    if (activeTab === 'Pending') return r.status === 'Pending' || r.status === 'Overdue' || r.status === 'Drafting';
    if (activeTab === 'Filed') return r.status === 'Filed';
    return true; // 'All Filings'
  });

  return (
    <motion.div
      className="space-y-6 pb-10 max-w-7xl mx-auto"
      variants={containerVariants}
      initial="hidden"
      animate="visible"
    >
      <motion.div variants={itemVariants} className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white/50 dark:bg-neutral-900/10 p-4 sm:p-6 rounded-3xl border border-slate-100 dark:border-neutral-800/50 backdrop-blur-sm shadow-sm">
        <div>
          <div className="flex items-center gap-3">
            <h1 className="text-2xl sm:text-3xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-slate-900 to-slate-600 dark:from-white dark:to-slate-400 tracking-tight">Tax Management</h1>
            <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50 flex items-center gap-1 font-bold shadow-sm animate-pulse">
              <div className="w-1.5 h-1.5 rounded-full bg-emerald-500"></div> Live tracking
            </Badge>
          </div>
          <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium">Manage global tax liabilities, VAT, and accounting compliance reports.</p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" className="gap-2 border-slate-200 dark:border-neutral-800 hover:bg-white dark:hover:bg-neutral-800 rounded-xl h-11 shadow-sm font-semibold text-slate-700 dark:text-slate-300 transition-all hover:shadow-md">
            <Download size={16} /> Export CSV
          </Button>
          <Button variant="primary" className="gap-2 bg-blue-600 hover:bg-blue-700 text-white rounded-xl h-11 shadow-lg shadow-blue-500/30 font-bold px-6 hover:-translate-y-0.5 transition-transform duration-300">
            <Calculator size={18} /> Run Calculation
          </Button>
        </div>
      </motion.div>

      {/* KPI Cards */}
      <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-indigo-900 via-slate-900 to-black p-6 rounded-3xl border border-slate-800 shadow-[0_8px_30px_rgb(0,0,0,0.4)] relative overflow-hidden group hover:-translate-y-1 transition-transform duration-300">
          <div className="absolute top-0 right-0 w-48 h-48 bg-emerald-500/20 rounded-full blur-3xl -mr-20 -mt-20 group-hover:bg-emerald-500/30 transition-colors duration-500"></div>
          <div className="absolute bottom-0 left-0 w-32 h-32 bg-blue-500/20 rounded-full blur-3xl -ml-10 -mb-10 group-hover:bg-blue-500/30 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-slate-300 text-sm font-bold uppercase tracking-wider mb-2">Collected (YTD)</p>
              <h3 className="text-3xl font-black text-white tracking-tight flex items-center drop-shadow-md">
                $<CountUp to={268420} />
              </h3>
            </div>
            <div className="p-3 bg-white/10 text-emerald-400 rounded-2xl border border-white/20 backdrop-blur-md shadow-inner">
              <Percent size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-5 flex items-center text-sm z-10 relative">
            <Badge variant="outline" className="bg-emerald-500/20 text-emerald-300 border-emerald-500/30 font-bold shadow-sm backdrop-blur-md px-2 py-1">
              <ArrowUpRight size={14} className="mr-1 inline" /> 18.5%
            </Badge>
            <span className="text-slate-400 ml-2 font-medium">vs prior year</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-amber-500/20 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Pending Remittance</p>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                $<CountUp to={52100} />
              </h3>
            </div>
            <div className="p-3 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-2xl border border-amber-100 dark:border-amber-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Building2 size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-5 flex items-center text-sm z-10 relative">
            <span className="text-slate-500 font-bold bg-slate-100 dark:bg-neutral-800 px-2 py-1 rounded-lg">3 Jurisdictions</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-rose-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-rose-500/20 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Next Filing Date</p>
              <h3 className="text-3xl font-black text-rose-600 dark:text-rose-500 tracking-tight">
                Jan 15
              </h3>
            </div>
            <div className="p-3 bg-rose-50 dark:bg-rose-900/20 text-rose-600 dark:text-rose-400 rounded-2xl border border-rose-100 dark:border-rose-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Clock size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-5 flex items-center text-sm z-10 relative">
            <span className="text-rose-500 font-bold bg-rose-50 dark:bg-rose-900/20 px-2 py-1 rounded-lg flex items-center"><AlertCircle size={14} className="mr-1" /> Critical</span>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-950 p-6 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] dark:shadow-[0_4px_20px_-4px_rgba(0,0,0,0.2)] hover:shadow-[0_8px_30px_rgb(0,0,0,0.08)] dark:hover:shadow-[0_8px_30px_rgb(0,0,0,0.4)] transition-all duration-300 relative overflow-hidden group hover:-translate-y-1">
          <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full blur-3xl -mr-10 -mt-10 group-hover:bg-blue-500/20 transition-colors duration-500"></div>
          <div className="flex justify-between items-start z-10 relative">
            <div>
              <p className="text-slate-500 dark:text-slate-400 text-sm font-bold uppercase tracking-wider mb-2">Global Coverage</p>
              <h3 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight flex items-center">
                3 <span className="text-lg text-slate-400 ml-2 font-bold">Regions</span>
              </h3>
            </div>
            <div className="p-3 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-2xl border border-blue-100 dark:border-blue-900/50 shadow-inner group-hover:scale-110 transition-transform duration-300">
              <Globe size={20} className="stroke-[2.5]" />
            </div>
          </div>
          <div className="mt-5 flex items-center gap-1 z-10 relative">
            <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-neutral-800 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-[10px] font-bold shadow-sm">NA</div>
            <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-neutral-800 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-[10px] font-bold shadow-sm">EU</div>
            <div className="w-6 h-6 rounded-full bg-slate-100 dark:bg-neutral-800 border-2 border-white dark:border-neutral-950 flex items-center justify-center text-[10px] font-bold shadow-sm">AP</div>
          </div>
        </div>
      </motion.div>

      {/* Recent Filings Table */}
      <motion.div variants={itemVariants} className="bg-white dark:bg-neutral-950 rounded-3xl border border-slate-100 dark:border-neutral-800 shadow-[0_8px_30px_rgb(0,0,0,0.04)] dark:shadow-[0_8px_30px_rgb(0,0,0,0.2)] overflow-hidden flex flex-col relative group">
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-emerald-500"></div>
        <div className="p-5 sm:p-6 border-b border-slate-100 dark:border-neutral-800 flex flex-col lg:flex-row lg:items-center justify-between gap-4 bg-slate-50/50 dark:bg-neutral-900/20">
          <div className="flex items-center gap-4">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">Recent Tax Filings</h3>
            <div className="hidden sm:flex items-center bg-slate-200/50 dark:bg-neutral-800/50 p-1 rounded-xl shadow-inner">
              {['All Filings', 'Pending', 'Filed'].map(tab => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={cn(
                    "px-4 py-1.5 text-sm font-bold rounded-lg transition-all",
                    activeTab === tab ? "bg-white dark:bg-neutral-700 text-slate-900 dark:text-white shadow-sm" : "text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                  )}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>
          <div className="relative w-full lg:w-72">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input
              type="text"
              placeholder="Search ID, Region, Type..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 pr-4 py-2.5 w-full bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/30 transition-all font-semibold shadow-sm"
            />
          </div>
        </div>

        <div className="overflow-x-auto min-h-[400px]">
          <table className="w-full text-left text-sm whitespace-nowrap">
            <thead className="bg-white dark:bg-neutral-950 text-slate-500 dark:text-slate-400 border-b border-slate-100 dark:border-neutral-800">
              <tr>
                <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Report ID & Type</th>
                <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Jurisdiction</th>
                <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Period / Due Date</th>
                <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Amount</th>
                <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20">Status</th>
                <th className="px-6 py-5 font-black uppercase tracking-widest text-[11px] bg-slate-50/50 dark:bg-neutral-900/20 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
              <AnimatePresence>
                {filteredReports.map((report, idx) => (
                  <motion.tr
                    key={report.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ delay: idx * 0.05 }}
                    className="hover:bg-slate-50/80 dark:hover:bg-neutral-900/50 transition-colors group"
                  >
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-4">
                        <div className={cn("p-2.5 rounded-xl shadow-inner border border-slate-100 dark:border-neutral-800",
                          report.status === 'Filed' ? "bg-emerald-50 dark:bg-emerald-900/20" :
                            report.status === 'Overdue' ? "bg-rose-50 dark:bg-rose-900/20" : "bg-slate-100 dark:bg-neutral-800"
                        )}>
                          <FileText size={20} className={cn(
                            report.status === 'Filed' ? "text-emerald-500" :
                              report.status === 'Overdue' ? "text-rose-500" : "text-slate-500"
                          )} />
                        </div>
                        <div>
                          <div className="font-bold text-slate-900 dark:text-white uppercase font-mono tracking-tight text-base group-hover:text-blue-600 transition-colors">{report.id}</div>
                          <div className="text-xs text-slate-500 font-bold mt-0.5">{report.type}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="flex items-center gap-2">
                        <Globe size={16} className="text-slate-400" />
                        <span className="font-bold text-slate-800 dark:text-slate-200 text-sm">{report.region}</span>
                      </div>
                    </td>
                    <td className="px-6 py-5">
                      <div className="font-bold text-slate-900 dark:text-white drop-shadow-sm">{report.period}</div>
                      <div className="text-xs text-slate-500 font-bold flex items-center gap-1.5 mt-1"><Calendar size={12} className="text-slate-400" /> Due: {report.date}</div>
                    </td>
                    <td className="px-6 py-5 font-black text-slate-900 dark:text-white text-base font-mono tracking-tight">
                      ${report.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                    </td>
                    <td className="px-6 py-5">
                      <Badge variant="outline" className={cn(
                        "font-black uppercase tracking-wider text-[10px] px-3 py-1 shadow-sm",
                        report.status === 'Filed' ? "bg-emerald-50 text-emerald-700 border-emerald-200 dark:bg-emerald-500/10 dark:text-emerald-400 dark:border-emerald-900/50" :
                          report.status === 'Pending' ? "bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-500/10 dark:text-amber-400 dark:border-amber-900/50" :
                            report.status === 'Overdue' ? "bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-400 dark:border-rose-900/50 animate-pulse ring-2 ring-rose-500/20" :
                              "bg-slate-50 text-slate-700 border-slate-200 dark:bg-neutral-800 dark:text-slate-300 dark:border-neutral-700"
                      )}>
                        {report.status}
                      </Badge>
                    </td>
                    <td className="px-6 py-5 text-right">
                      <div className="flex items-center justify-end gap-2 text-right w-full">
                        {report.document === 'PDF' && (
                          <Button variant="ghost" size="sm" className="h-9 font-bold rounded-xl text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/30 border border-blue-100 dark:border-blue-900/50 shadow-sm">
                            <Download size={14} className="mr-2" /> PDF
                          </Button>
                        )}
                        {report.document === 'Required' && (
                          <Button variant="ghost" size="sm" className="h-9 font-bold rounded-xl text-amber-600 hover:bg-amber-50 dark:hover:bg-amber-900/30 border border-amber-100 dark:border-amber-900/50 shadow-sm">
                            <UploadCloud size={14} className="mr-2" /> Upload
                          </Button>
                        )}
                        <Button variant="ghost" size="sm" className="h-9 w-9 p-0 rounded-xl text-slate-400 hover:text-slate-600 hover:bg-slate-100 dark:hover:bg-neutral-800 dark:hover:text-slate-300 transition-colors">
                          <MoreHorizontal size={18} />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
          {filteredReports.length === 0 && (
            <div className="flex flex-col items-center justify-center py-16 text-slate-500">
              <Search size={48} className="text-slate-300 dark:text-neutral-700 mb-4" />
              <p className="font-bold text-lg">No tax filings found</p>
              <p className="text-sm font-medium mt-1">Try adjusting your filters or search terms.</p>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  );
}
