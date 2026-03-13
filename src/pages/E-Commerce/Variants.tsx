import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  Plus, Search, Filter, Edit2, Trash2, 
  Package, Layers, MoreHorizontal, AlertTriangle, CheckCircle
} from 'lucide-react';
import { cn } from '@/lib/utils';

const INITIAL_VARIANTS = [
  { id: 1, product: 'Nike Air Max', variant: 'Red / 42', sku: 'NK-AM-R-42', price: '$120.00', stock: 45, status: 'In Stock' },
  { id: 2, product: 'Nike Air Max', variant: 'Red / 43', sku: 'NK-AM-R-43', price: '$120.00', stock: 32, status: 'In Stock' },
  { id: 3, product: 'Nike Air Max', variant: 'Blue / 42', sku: 'NK-AM-B-42', price: '$120.00', stock: 12, status: 'Low Stock' },
  { id: 4, product: 'Adidas Ultraboost', variant: 'Black / 10', sku: 'AD-UB-B-10', price: '$180.00', stock: 8, status: 'Low Stock' },
  { id: 5, product: 'Adidas Ultraboost', variant: 'White / 10', sku: 'AD-UB-W-10', price: '$180.00', stock: 50, status: 'In Stock' },
];

export function Variants({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [variants, setVariants] = useState(INITIAL_VARIANTS);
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
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Variants</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><Package size={14} /> Inventory</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Variants</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className="relative hidden md:block">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              type="text" 
              placeholder="Search variants..." 
              className="pl-11 pr-4 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-medium focus:ring-2 focus:ring-blue-500/20 outline-none w-64 shadow-sm"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <button className="p-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-xl text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-neutral-800 transition-colors shadow-sm">
            <Filter size={18} />
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-lg">
                <Layers size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Total Variants</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">1,248</div>
            <div className="text-xs font-medium text-green-500 mt-1 flex items-center gap-1">
              <span className="bg-green-50 dark:bg-green-900/20 px-1.5 py-0.5 rounded">+12%</span>
              <span className="text-slate-400">vs last month</span>
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-amber-50 dark:bg-amber-900/20 text-amber-600 dark:text-amber-400 rounded-lg">
                <AlertTriangle size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">Low Stock</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">24</div>
            <div className="text-xs font-medium text-amber-500 mt-1">
              Needs attention
            </div>
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm relative overflow-hidden group hover:shadow-md transition-all duration-300">
          <div className="relative z-10">
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-lg">
                <CheckCircle size={20} />
              </div>
              <span className="text-sm font-bold text-slate-500 dark:text-slate-400">In Stock</span>
            </div>
            <div className="text-3xl font-black text-slate-900 dark:text-white">1,224</div>
            <div className="text-xs font-medium text-slate-400 mt-1">
              Healthy inventory levels
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/20 dark:shadow-none overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-slate-100 dark:border-neutral-800 bg-slate-50/50 dark:bg-neutral-900/50">
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Variant</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">SKU</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Price</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Stock</th>
                <th className="px-6 py-4 text-left text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Status</th>
                <th className="px-6 py-4 text-right text-xs font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-neutral-800">
              {variants.map((variant, index) => (
                <motion.tr 
                  key={variant.id} 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="hover:bg-slate-50 dark:hover:bg-neutral-800/50 transition-colors group"
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 dark:bg-neutral-800 flex items-center justify-center">
                        <Package size={18} className="text-slate-400" />
                      </div>
                      <span className="font-bold text-slate-900 dark:text-white">{variant.product}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 text-xs font-bold">
                      {variant.variant}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-slate-500 dark:text-slate-400 font-mono">
                    {variant.sku}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-bold text-slate-900 dark:text-white">
                    {variant.price}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center gap-2">
                      <div className={cn(
                        "w-2 h-2 rounded-full",
                        variant.stock > 20 ? "bg-green-500" : variant.stock > 10 ? "bg-amber-500" : "bg-red-500"
                      )} />
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{variant.stock} units</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className={cn(
                      "px-2.5 py-1 rounded-lg text-xs font-bold",
                      variant.status === 'In Stock' ? "bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400" : "bg-amber-100 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400"
                    )}>
                      {variant.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-right">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-blue-600 transition-colors">
                        <Edit2 size={16} />
                      </button>
                      <button className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-red-600 transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </motion.div>
  );
}
