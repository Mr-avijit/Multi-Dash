import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Filter, MoreHorizontal, Edit2, Trash2, 
  ChevronRight, ChevronDown, Layers, Image as ImageIcon,
  Check, X, FolderTree, ArrowRight, Package, Tag, Globe, Star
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
const INITIAL_BRANDS = [
  {
    id: 1,
    name: 'Nike',
    slug: 'nike',
    products: 340,
    status: 'Active',
    website: 'https://nike.com',
    rating: 4.8,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Logo_NIKE.svg/1200px-Logo_NIKE.svg.png',
  },
  {
    id: 2,
    name: 'Adidas',
    slug: 'adidas',
    products: 280,
    status: 'Active',
    website: 'https://adidas.com',
    rating: 4.7,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/20/Adidas_Logo.svg/2560px-Adidas_Logo.svg.png',
  },
  {
    id: 3,
    name: 'Apple',
    slug: 'apple',
    products: 150,
    status: 'Active',
    website: 'https://apple.com',
    rating: 4.9,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/f/fa/Apple_logo_black.svg/1667px-Apple_logo_black.svg.png',
  },
  {
    id: 4,
    name: 'Samsung',
    slug: 'samsung',
    products: 420,
    status: 'Active',
    website: 'https://samsung.com',
    rating: 4.6,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/2/24/Samsung_Logo.svg/2560px-Samsung_Logo.svg.png',
  },
  {
    id: 5,
    name: 'Sony',
    slug: 'sony',
    products: 210,
    status: 'Inactive',
    website: 'https://sony.com',
    rating: 4.5,
    logo: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c3/Sony_logo.svg/2560px-Sony_logo.svg.png',
  },
];

export function Brands({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [brands, setBrands] = useState(INITIAL_BRANDS);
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
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Brands</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><Package size={14} /> Inventory</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Brands</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search brands..." 
              className="pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none w-64 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
            <Filter size={18} />
          </button>
          <button 
            onClick={() => onNavigate?.('Add New Product')}
            className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2"
          >
            <Plus size={18} />
            Add Product
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Brand List */}
        <div className="xl:col-span-2 space-y-4">
          {brands.map((brand) => (
            <motion.div 
              key={brand.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden group hover:shadow-md transition-all duration-300"
            >
              <div className="p-4 sm:p-6 flex items-center gap-4 sm:gap-6">
                {/* Logo */}
                <div className="w-20 h-20 rounded-2xl bg-white dark:bg-neutral-800 overflow-hidden flex-shrink-0 border border-slate-200 dark:border-neutral-700 p-2 flex items-center justify-center shadow-sm">
                  <img src={brand.logo} alt={brand.name} className="max-w-full max-h-full object-contain" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">{brand.name}</h3>
                    {brand.status === 'Active' && (
                      <span className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.5)]" />
                    )}
                  </div>
                  
                  <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1.5">
                      <Layers size={14} className="text-blue-500" /> {brand.products} Products
                    </span>
                    <span className="flex items-center gap-1.5">
                      <Globe size={14} className="text-slate-400" /> 
                      <a href={brand.website} target="_blank" rel="noopener noreferrer" className="hover:text-blue-600 transition-colors truncate max-w-[150px]">
                        {brand.website.replace('https://', '')}
                      </a>
                    </span>
                    <span className="flex items-center gap-1">
                      <Star size={14} className="text-amber-400 fill-amber-400" /> {brand.rating}
                    </span>
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2">
                  <button className="p-2.5 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-600 rounded-xl transition-colors">
                    <Edit2 size={18} />
                  </button>
                  <button className="p-2.5 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 rounded-xl transition-colors">
                    <Trash2 size={18} />
                  </button>
                  <button className="p-2.5 hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-400 hover:text-slate-900 dark:hover:text-white rounded-xl transition-colors">
                    <MoreHorizontal size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Add Brand Form (Sidebar) */}
        <div className="space-y-6">
          <Section title="Add New Brand" description="Register a new brand partner" icon={Tag}>
            <div className="space-y-5">
              <Input label="Brand Name" placeholder="e.g. Nike" />
              <Input label="Slug" placeholder="e.g. nike" prefix="/" />
              <Input label="Website" placeholder="https://example.com" prefix={<Globe size={16} />} />
              
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 ml-1">
                  Brand Logo
                </label>
                <div className="border-2 border-dashed border-slate-200 dark:border-neutral-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-900/50 hover:border-blue-400 transition-all group">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <ImageIcon size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Upload Logo</span>
                  <span className="text-xs text-slate-400 mt-1">SVG, PNG, JPG up to 2MB</span>
                </div>
              </div>

              <div className="pt-2">
                <button className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                  <Check size={18} />
                  Create Brand
                </button>
              </div>
            </div>
          </Section>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-indigo-600 text-white p-5 rounded-[1.5rem] shadow-lg shadow-indigo-500/20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="text-3xl font-black mb-1">48</div>
                <div className="text-sm font-medium text-indigo-100">Total Brands</div>
              </div>
              <Tag className="absolute -right-2 -bottom-2 text-white/20 w-20 h-20" />
            </div>
            <div className="bg-white dark:bg-neutral-900 p-5 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden">
               <div className="relative z-10">
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">12</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Top Partners</div>
              </div>
              <Star className="absolute -right-2 -bottom-2 text-slate-100 dark:text-neutral-800 w-20 h-20" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
