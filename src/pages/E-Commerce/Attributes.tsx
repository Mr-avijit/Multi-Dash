import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Filter, Edit2, Trash2, 
  Check, X, Tag, Package, List, Settings
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Reusable Premium UI Components ---

const Section = ({ title, description, children, className, icon: Icon, action }: { title: string, description?: string, children: React.ReactNode, className?: string, icon?: any, action?: React.ReactNode }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={cn(
      "bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/20 dark:shadow-none relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/30 dark:hover:shadow-none", 
      className
    )}
  >
    <div className="flex items-start justify-between mb-6 relative z-10">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="p-3 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-600 dark:text-blue-400 shadow-inner">
            <Icon size={20} strokeWidth={1.5} />
          </div>
        )}
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white tracking-tight">{title}</h3>
          {description && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 font-medium leading-relaxed">{description}</p>}
        </div>
      </div>
      {action}
    </div>
    <div className="relative z-10">
      {children}
    </div>
  </motion.div>
);

const Input = ({ label, placeholder, type = "text", className, prefix, suffix }: any) => (
  <div className={className}>
    {label && (
      <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 ml-1">
        {label}
      </label>
    )}
    <div className="relative group transition-all duration-300">
      {prefix && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
          {prefix}
        </div>
      )}
      <input
        type={type}
        className={cn(
          "w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-3.5 text-sm font-medium text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none placeholder:text-slate-400 shadow-sm",
          prefix && "pl-12",
          suffix && "pr-12"
        )}
        placeholder={placeholder}
      />
    </div>
  </div>
);

// --- Mock Data ---
const INITIAL_ATTRIBUTES = [
  {
    id: 1,
    name: 'Color',
    slug: 'color',
    values: ['Red', 'Blue', 'Green', 'Black', 'White'],
    type: 'Color Swatch',
  },
  {
    id: 2,
    name: 'Size',
    slug: 'size',
    values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    type: 'Button',
  },
  {
    id: 3,
    name: 'Material',
    slug: 'material',
    values: ['Cotton', 'Polyester', 'Leather', 'Wool'],
    type: 'Dropdown',
  },
];

export function Attributes({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [attributes, setAttributes] = useState(INITIAL_ATTRIBUTES);
  const [searchQuery, setSearchQuery] = useState('');

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Attributes</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><Package size={14} /> Inventory</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Attributes</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search attributes..." 
              className="pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none w-64 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
            <Filter size={18} />
          </button>
          <button 
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Plus size={18} />
            Add Attribute
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Attributes List */}
        <div className="xl:col-span-2 space-y-4">
          {attributes.map((attr) => (
            <motion.div 
              key={attr.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden group hover:shadow-md transition-all duration-300"
            >
              <div className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-slate-50 dark:bg-neutral-800 rounded-xl text-slate-500 dark:text-slate-400">
                      <List size={20} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-slate-900 dark:text-white">{attr.name}</h3>
                      <div className="text-sm text-slate-500 dark:text-slate-400 font-medium">Type: {attr.type}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-600 rounded-xl transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 rounded-xl transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2">
                  {attr.values.map((val, idx) => (
                    <span key={idx} className="px-3 py-1 bg-slate-100 dark:bg-neutral-800 text-slate-600 dark:text-slate-300 rounded-lg text-sm font-medium">
                      {val}
                    </span>
                  ))}
                  <button className="px-3 py-1 border border-dashed border-slate-300 dark:border-neutral-700 text-slate-400 hover:text-blue-600 hover:border-blue-400 rounded-lg text-sm font-medium transition-colors flex items-center gap-1">
                    <Plus size={14} /> Add Value
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Attribute Form */}
        <div className="space-y-6">
          <Section title="Add Attribute" description="Define new product attributes" icon={Settings}>
            <div className="space-y-5">
              <Input label="Attribute Name" placeholder="e.g. Fabric" />
              <Input label="Slug" placeholder="e.g. fabric" prefix="/" />
              
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 ml-1">
                  Display Type
                </label>
                <div className="relative group">
                  <select className="w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-3.5 text-sm font-medium text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-neutral-800/50">
                    <option>Dropdown</option>
                    <option>Button</option>
                    <option>Color Swatch</option>
                    <option>Radio</option>
                  </select>
                </div>
              </div>

              <div className="pt-2">
                <button className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                  <Check size={18} />
                  Create Attribute
                </button>
              </div>
            </div>
          </Section>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-purple-600 text-white p-5 rounded-[1.5rem] shadow-lg shadow-purple-500/20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="text-3xl font-black mb-1">12</div>
                <div className="text-sm font-medium text-purple-100">Total Attributes</div>
              </div>
              <Settings className="absolute -right-2 -bottom-2 text-white/20 w-20 h-20" />
            </div>
            <div className="bg-white dark:bg-neutral-900 p-5 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden">
               <div className="relative z-10">
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">45</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Total Values</div>
              </div>
              <Tag className="absolute -right-2 -bottom-2 text-slate-100 dark:text-neutral-800 w-20 h-20" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
