import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, Search, Filter, MoreHorizontal, Edit2, Trash2, 
  ChevronRight, ChevronDown, Layers, Image as ImageIcon,
  Check, X, FolderTree, ArrowRight, Package, CornerDownRight
} from 'lucide-react';
import { cn } from '@/lib/utils';

// --- Reusable Premium UI Components (Matching AddProduct style) ---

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
const INITIAL_CATEGORIES = [
  {
    id: 1,
    name: 'Electronics',
    slug: 'electronics',
    products: 1240,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1498049860654-af1a5c5668ba?auto=format&fit=crop&w=100&q=80',
    subcategories: [
      { id: 11, name: 'Smartphones', products: 450 },
      { id: 12, name: 'Laptops', products: 320 },
      { id: 13, name: 'Accessories', products: 470 },
    ]
  },
  {
    id: 2,
    name: 'Fashion',
    slug: 'fashion',
    products: 850,
    status: 'Active',
    image: 'https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=100&q=80',
    subcategories: [
      { id: 21, name: 'Men', products: 300 },
      { id: 22, name: 'Women', products: 400 },
      { id: 23, name: 'Kids', products: 150 },
    ]
  },
  {
    id: 3,
    name: 'Home & Garden',
    slug: 'home-garden',
    products: 540,
    status: 'Inactive',
    image: 'https://images.unsplash.com/photo-1616046229478-9901c5536a45?auto=format&fit=crop&w=100&q=80',
    subcategories: []
  },
];

export function Categories({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [categories, setCategories] = useState(INITIAL_CATEGORIES);
  const [expandedCat, setExpandedCat] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const toggleExpand = (id: number) => {
    setExpandedCat(expandedCat === id ? null : id);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-[1600px] mx-auto pb-20 px-4 sm:px-6 lg:px-8"
    >
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 pt-6">
        <div>
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Categories</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><Package size={14} /> Inventory</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Categories</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search categories..." 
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
        {/* Category List */}
        <div className="xl:col-span-2 space-y-4">
          {categories.map((cat) => (
            <motion.div 
              key={cat.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm overflow-hidden group hover:shadow-md transition-all duration-300"
            >
              <div className="p-4 sm:p-6 flex items-center gap-4 sm:gap-6">
                {/* Drag Handle / Expand */}
                <button 
                  onClick={() => toggleExpand(cat.id)}
                  className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 transition-colors"
                >
                  <ChevronRight size={20} className={cn("transition-transform duration-300", expandedCat === cat.id && "rotate-90")} />
                </button>

                {/* Image */}
                <div className="w-16 h-16 rounded-2xl bg-slate-100 dark:bg-neutral-800 overflow-hidden flex-shrink-0 border border-slate-200 dark:border-neutral-700">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-slate-900 dark:text-white truncate">{cat.name}</h3>
                  <div className="flex items-center gap-3 mt-1 text-sm text-slate-500 dark:text-slate-400 font-medium">
                    <span className="flex items-center gap-1">
                      <Layers size={14} /> {cat.products} Products
                    </span>
                    <span className="w-1 h-1 rounded-full bg-slate-300 dark:bg-neutral-700" />
                    <span>/{cat.slug}</span>
                  </div>
                </div>

                {/* Status & Actions */}
                <div className="flex items-center gap-4">
                  <span className={cn(
                    "px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider hidden sm:block",
                    cat.status === 'Active' 
                      ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400"
                      : "bg-slate-100 text-slate-600 dark:bg-neutral-800 dark:text-slate-400"
                  )}>
                    {cat.status}
                  </span>
                  <div className="flex items-center gap-2">
                    <button className="p-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 text-slate-400 hover:text-blue-600 rounded-xl transition-colors">
                      <Edit2 size={18} />
                    </button>
                    <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-slate-400 hover:text-red-600 rounded-xl transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>

              {/* Subcategories (Expandable) */}
              <AnimatePresence>
                {expandedCat === cat.id && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="bg-slate-50/50 dark:bg-neutral-900/30 border-t border-slate-100 dark:border-neutral-800"
                  >
                    <div className="p-4 sm:p-6 pl-20 sm:pl-28 space-y-3">
                      <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Subcategories</div>
                      {cat.subcategories.length > 0 ? (
                        cat.subcategories.map((sub) => (
                          <div key={sub.id} className="flex items-center justify-between p-3 bg-white dark:bg-neutral-900 rounded-xl border border-slate-100 dark:border-neutral-800 shadow-sm hover:border-blue-200 dark:hover:border-blue-900/50 transition-colors group">
                            <div className="flex items-center gap-3">
                              <div className="p-1.5 bg-slate-100 dark:bg-neutral-800 rounded-lg text-slate-400">
                                <CornerDownRight size={14} />
                              </div>
                              <span className="font-bold text-slate-700 dark:text-slate-200">{sub.name}</span>
                              <span className="text-xs text-slate-400 font-medium">({sub.products} items)</span>
                            </div>
                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-blue-600">
                                <Edit2 size={14} />
                              </button>
                              <button className="p-1.5 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-red-600">
                                <X size={14} />
                              </button>
                            </div>
                          </div>
                        ))
                      ) : (
                        <div className="text-sm text-slate-500 italic">No subcategories yet.</div>
                      )}
                      <button className="mt-2 text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1.5 px-3 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 rounded-lg transition-colors w-fit">
                        <Plus size={16} /> Add Subcategory
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Add Category Form (Sidebar) */}
        <div className="space-y-6">
          <Section title="Add New Category" description="Create a new product category" icon={FolderTree}>
            <div className="space-y-5">
              <Input label="Category Name" placeholder="e.g. Summer Collection" />
              <Input label="Slug" placeholder="e.g. summer-collection" prefix="/" />
              
              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 ml-1">
                  Parent Category
                </label>
                <div className="relative group">
                  <select className="w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-3.5 text-sm font-medium text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-neutral-800/50">
                    <option value="">None (Top Level)</option>
                    <option value="1">Electronics</option>
                    <option value="2">Fashion</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" size={18} />
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2 ml-1">
                  Category Image
                </label>
                <div className="border-2 border-dashed border-slate-200 dark:border-neutral-800 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer hover:bg-slate-50 dark:hover:bg-neutral-900/50 hover:border-blue-400 transition-all group">
                  <div className="w-12 h-12 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                    <ImageIcon size={20} />
                  </div>
                  <span className="text-sm font-bold text-slate-600 dark:text-slate-300">Upload Image</span>
                  <span className="text-xs text-slate-400 mt-1">PNG, JPG up to 2MB</span>
                </div>
              </div>

              <div className="pt-2">
                <button className="w-full py-3.5 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:shadow-xl hover:scale-[1.02] active:scale-[0.98] transition-all flex items-center justify-center gap-2">
                  <Check size={18} />
                  Create Category
                </button>
              </div>
            </div>
          </Section>

          {/* Quick Stats */}
          <div className="grid grid-cols-2 gap-4">
            <div className="bg-blue-500 text-white p-5 rounded-[1.5rem] shadow-lg shadow-blue-500/20 relative overflow-hidden">
              <div className="relative z-10">
                <div className="text-3xl font-black mb-1">24</div>
                <div className="text-sm font-medium text-blue-100">Total Categories</div>
              </div>
              <Layers className="absolute -right-2 -bottom-2 text-white/20 w-20 h-20" />
            </div>
            <div className="bg-white dark:bg-neutral-900 p-5 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden">
               <div className="relative z-10">
                <div className="text-3xl font-black text-slate-900 dark:text-white mb-1">156</div>
                <div className="text-sm font-medium text-slate-500 dark:text-slate-400">Subcategories</div>
              </div>
              <CornerDownRight className="absolute -right-2 -bottom-2 text-slate-100 dark:text-neutral-800 w-20 h-20" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
