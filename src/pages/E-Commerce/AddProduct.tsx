import React, { useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useDropzone } from 'react-dropzone';
import { 
  Save, X, Upload, Plus, Trash2, Image as ImageIcon, 
  DollarSign, Package, Truck, Layers, Tag, Globe, 
  ChevronDown, AlertCircle, Check, Info, Eye, ArrowLeft,
  Calendar, Clock, ShieldCheck, BarChart2, Settings,
  MoreHorizontal, CornerDownRight, FileText, Search, Filter
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { goeyToast } from '@/components/ui/goey-toast';

// --- Reusable Premium UI Components ---

const Section = ({ title, description, children, className, icon: Icon }: { title: string, description?: string, children: React.ReactNode, className?: string, icon?: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4 }}
    className={cn(
      "bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 md:p-8 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-xl shadow-slate-200/20 dark:shadow-none relative overflow-hidden transition-all duration-300 hover:shadow-2xl hover:shadow-slate-200/30 dark:hover:shadow-none", 
      className
    )}
  >
    <div className="flex items-start justify-between mb-8 relative z-10">
      <div className="flex items-start gap-4">
        {Icon && (
          <div className="p-3.5 rounded-2xl bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 text-blue-600 dark:text-blue-400 shadow-inner">
            <Icon size={24} strokeWidth={1.5} />
          </div>
        )}
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white tracking-tight">{title}</h3>
          {description && <p className="text-sm text-slate-500 dark:text-slate-400 mt-1.5 font-medium leading-relaxed">{description}</p>}
        </div>
      </div>
    </div>
    <div className="relative z-10">
      {children}
    </div>
  </motion.div>
);

const Input = ({ label, placeholder, type = "text", className, prefix, suffix, helperText }: any) => (
  <div className={className}>
    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2.5 ml-1">
      {label}
    </label>
    <div className="relative group transition-all duration-300">
      {prefix && (
        <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-500 transition-colors">
          {prefix}
        </div>
      )}
      <input
        type={type}
        className={cn(
          "w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-4 text-sm font-medium text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none placeholder:text-slate-400 shadow-sm",
          prefix && "pl-12",
          suffix && "pr-12"
        )}
        placeholder={placeholder}
      />
      {suffix && (
        <div className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 font-medium">
          {suffix}
        </div>
      )}
    </div>
    {helperText && (
      <p className="text-xs text-slate-500 mt-2 ml-1 flex items-center gap-1.5 font-medium">
        <Info size={12} /> {helperText}
      </p>
    )}
  </div>
);

const Select = ({ label, options, className, value, onChange }: any) => (
  <div className={className}>
    <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2.5 ml-1">
      {label}
    </label>
    <div className="relative group">
      <select 
        value={value}
        onChange={onChange}
        className="w-full bg-slate-50 dark:bg-neutral-900/50 border border-slate-200 dark:border-neutral-800 rounded-2xl px-5 py-4 text-sm font-medium text-slate-900 dark:text-white focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all outline-none appearance-none cursor-pointer hover:bg-slate-100 dark:hover:bg-neutral-800/50 shadow-sm"
      >
        <option value="" disabled>Select an option</option>
        {options.map((opt: string) => (
          <option key={opt} value={opt}>{opt}</option>
        ))}
      </select>
      <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none group-hover:text-blue-500 transition-colors" size={18} />
    </div>
  </div>
);

const Toggle = ({ label, description, checked, onChange }: any) => (
  <div 
    onClick={() => onChange(!checked)}
    className={cn(
      "flex items-center justify-between p-5 bg-slate-50 dark:bg-neutral-900/50 rounded-2xl border border-slate-100 dark:border-neutral-800 cursor-pointer group hover:border-blue-200 dark:hover:border-blue-900/50 transition-all duration-300",
      checked && "bg-blue-50/50 dark:bg-blue-900/10 border-blue-200 dark:border-blue-900/30"
    )}
  >
    <div>
      <span className={cn("block text-sm font-bold transition-colors", checked ? "text-blue-700 dark:text-blue-300" : "text-slate-900 dark:text-white")}>{label}</span>
      {description && <span className="text-xs text-slate-500 dark:text-slate-400 mt-1 block font-medium leading-relaxed">{description}</span>}
    </div>
    <div 
      className={cn(
        "w-12 h-7 rounded-full relative transition-colors duration-300 ease-in-out shadow-inner",
        checked ? "bg-blue-600" : "bg-slate-200 dark:bg-neutral-700"
      )}
    >
      <div className={cn(
        "absolute top-1 w-5 h-5 bg-white rounded-full shadow-sm transition-transform duration-300 ease-[cubic-bezier(0.34,1.56,0.64,1)]",
        checked ? "left-[calc(100%-1.5rem)]" : "left-1"
      )} />
    </div>
  </div>
);

const CategorySelector = ({ selected, onSelect }: { selected: string, onSelect: (cat: string) => void }) => {
  const categories = [
    { name: 'Electronics', icon: '⚡' },
    { name: 'Fashion', icon: '👕' },
    { name: 'Home', icon: '🏠' },
    { name: 'Beauty', icon: '💄' },
    { name: 'Sports', icon: '⚽' },
    { name: 'Toys', icon: '🧸' },
    { name: 'Books', icon: '📚' },
    { name: 'Automotive', icon: '🚗' },
  ];

  return (
    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
      {categories.map((cat) => (
        <button
          key={cat.name}
          onClick={() => onSelect(cat.name)}
          className={cn(
            "flex flex-col items-center justify-center p-4 rounded-2xl border transition-all duration-300 gap-2 group",
            selected === cat.name 
              ? "bg-blue-600 text-white border-blue-600 shadow-lg shadow-blue-500/25 scale-105" 
              : "bg-slate-50 dark:bg-neutral-900/50 border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-400 hover:border-blue-300 dark:hover:border-blue-700 hover:bg-blue-50 dark:hover:bg-blue-900/10"
          )}
        >
          <span className="text-2xl group-hover:scale-110 transition-transform duration-300">{cat.icon}</span>
          <span className="text-xs font-bold">{cat.name}</span>
        </button>
      ))}
    </div>
  );
};

export function AddProduct() {
  const [files, setFiles] = useState<any[]>([]);
  const [variants, setVariants] = useState([{ name: 'Size', values: ['S', 'M', 'L'] }]);
  const [isPhysical, setIsPhysical] = useState(true);
  const [isTaxable, setIsTaxable] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [category, setCategory] = useState('');

  const showToast = (message: string, type: 'success' | 'error' | 'info' | 'warning' = 'info') => {
    switch(type) {
      case 'success': goeyToast.success(message); break;
      case 'error': goeyToast.error(message); break;
      case 'warning': goeyToast.warning(message); break;
      default: goeyToast.info(message); break;
    }
  };

  const handleSave = async (isDraft: boolean) => {
    setIsSaving(true);
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSaving(false);
    showToast(
      isDraft ? 'Product saved as draft successfully!' : 'Product published successfully!', 
      'success'
    );
  };

  const handleDiscard = () => {
    if (window.confirm('Are you sure you want to discard changes?')) {
      setFiles([]);
      setVariants([{ name: 'Size', values: ['S', 'M', 'L'] }]);
      showToast('Changes discarded', 'info');
    }
  };

  const onDrop = useCallback((acceptedFiles: File[]) => {
    setFiles(prev => [...prev, ...acceptedFiles.map(file => Object.assign(file, {
      preview: URL.createObjectURL(file)
    }))]);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({ 
    onDrop,
    accept: {
      'image/*': ['.png', '.jpg', '.jpeg', '.gif']
    }
  } as any);

  const removeFile = (name: string) => {
    setFiles(files.filter(f => f.name !== name));
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="max-w-full overflow-x-hidden pb-20"
    >
      <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Sticky Header */}
        <div className="sticky top-0 z-30 bg-white/80 dark:bg-black/80 backdrop-blur-xl border-b border-slate-200/50 dark:border-neutral-800/50 -mx-4 px-4 py-4 mb-8 flex flex-col md:flex-row md:items-center justify-between gap-4 shadow-sm transition-all duration-300">
          <div className="flex items-center gap-4">
            <button className="p-2.5 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl transition-colors group">
              <ArrowLeft size={20} className="text-slate-600 dark:text-slate-400 group-hover:-translate-x-1 transition-transform" />
            </button>
            <div>
              <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Add New Product</h1>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium">
                <span className="flex items-center gap-1"><Package size={14} /> Products</span>
                <span className="text-slate-300 dark:text-neutral-700">/</span>
                <span className="text-blue-600 dark:text-blue-400">New</span>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-3 self-end md:self-auto">
            <button 
              onClick={handleDiscard}
              className="px-5 py-2.5 text-sm font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-xl transition-all hover:scale-105 active:scale-95 hidden sm:block"
            >
              Discard
            </button>
            <button 
              onClick={() => handleSave(true)}
              disabled={isSaving}
              className="px-5 py-2.5 text-sm font-bold text-blue-600 bg-blue-50 dark:bg-blue-900/20 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded-xl transition-all hover:scale-105 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSaving ? 'Saving...' : 'Save Draft'}
            </button>
            <button 
              onClick={() => handleSave(false)}
              disabled={isSaving}
              className="px-6 py-2.5 text-sm font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 rounded-xl shadow-lg shadow-blue-500/25 transition-all hover:scale-105 active:scale-95 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Save size={18} />
              {isSaving ? 'Publishing...' : 'Publish'}
            </button>
          </div>
        </div>

        {/* Local Toast component removed as we use global goeyToast */}

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="xl:col-span-2 space-y-8">
            {/* General Info */}
            <Section title="General Information" description="Basic product details and description" icon={FileText}>
              <div className="space-y-6">
                <Input label="Product Name" placeholder="e.g. Nike Air Jordan 1 Retro High OG" />
                <div>
                  <label className="block text-sm font-bold text-slate-700 dark:text-slate-200 mb-2.5 ml-1">
                    Description
                  </label>
                  <div className="border border-slate-200 dark:border-neutral-800 rounded-2xl overflow-hidden bg-slate-50 dark:bg-neutral-900/50 focus-within:ring-4 focus-within:ring-blue-500/10 focus-within:border-blue-500 transition-all shadow-sm">
                    {/* Toolbar */}
                    <div className="bg-white dark:bg-neutral-900 border-b border-slate-200 dark:border-neutral-800 p-2 flex items-center gap-1 flex-wrap">
                      {['Bold', 'Italic', 'Underline', 'Strike'].map((tool) => (
                        <button key={tool} className="px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 font-medium text-xs transition-colors">
                          {tool}
                        </button>
                      ))}
                      <div className="w-px h-4 bg-slate-300 dark:bg-neutral-700 mx-2" />
                      <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 text-xs font-medium">
                        <ImageIcon size={14} /> Image
                      </button>
                      <button className="flex items-center gap-1 px-3 py-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-600 dark:text-slate-400 text-xs font-medium">
                        <Globe size={14} /> Link
                      </button>
                    </div>
                    <textarea 
                      className="w-full p-6 bg-transparent min-h-[200px] outline-none text-sm font-medium text-slate-900 dark:text-white resize-y leading-relaxed placeholder:text-slate-400"
                      placeholder="Describe your product features, specifications, and benefits..."
                    />
                  </div>
                </div>
              </div>
            </Section>

            {/* Category Selection */}
            <Section title="Category" description="Select the most appropriate category for your product" icon={Layers}>
              <CategorySelector selected={category} onSelect={setCategory} />
              <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                <Select 
                  label="Sub Category" 
                  options={['Sneakers', 'Boots', 'Sandals', 'Formal', 'Running', 'Casual']} 
                />
                 <Input 
                  label="Tags" 
                  placeholder="Enter tags..." 
                  prefix={<Tag size={16} />} 
                  helperText="Separate with commas"
                />
              </div>
            </Section>

            {/* Media */}
            <Section title="Media Gallery" description="Product images and videos" icon={ImageIcon}>
              <div 
                {...getRootProps()} 
                className={cn(
                  "border-2 border-dashed rounded-[2rem] p-10 text-center cursor-pointer transition-all duration-300 group/dropzone relative overflow-hidden",
                  isDragActive 
                    ? "border-blue-500 bg-blue-50 dark:bg-blue-900/10 scale-[1.02]" 
                    : "border-slate-200 dark:border-neutral-800 hover:border-blue-400 dark:hover:border-blue-600 hover:bg-slate-50 dark:hover:bg-neutral-900/50"
                )}
              >
                <input {...getInputProps()} />
                <div className="w-20 h-20 bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-3xl flex items-center justify-center mx-auto mb-6 group-hover/dropzone:scale-110 group-hover/dropzone:rotate-3 transition-transform duration-300 shadow-lg shadow-blue-500/10">
                  <Upload size={32} />
                </div>
                <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
                  Click to upload or drag and drop
                </h4>
                <p className="text-sm text-slate-500 dark:text-slate-400 max-w-xs mx-auto leading-relaxed">
                  SVG, PNG, JPG or GIF (max. 800x400px). High resolution images are recommended.
                </p>
              </div>

              {/* Preview Grid */}
              <AnimatePresence>
                {files.length > 0 && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-8"
                  >
                    {files.map((file, index) => (
                      <motion.div 
                        key={file.name}
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: index * 0.1 }}
                        className="relative group aspect-square rounded-2xl overflow-hidden border border-slate-200 dark:border-neutral-800 shadow-sm"
                      >
                        <img 
                          src={file.preview} 
                          alt={file.name} 
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                          onLoad={() => URL.revokeObjectURL(file.preview)}
                        />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center gap-2 backdrop-blur-sm">
                          <button 
                            onClick={() => removeFile(file.name)}
                            className="p-2 bg-white text-red-500 rounded-xl hover:bg-red-50 transition-colors shadow-lg"
                          >
                            <Trash2 size={18} />
                          </button>
                          <button className="p-2 bg-white text-blue-600 rounded-xl hover:bg-blue-50 transition-colors shadow-lg">
                            <Eye size={18} />
                          </button>
                        </div>
                        {index === 0 && (
                          <div className="absolute top-2 left-2 px-2 py-1 bg-blue-600 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-lg">
                            Main
                          </div>
                        )}
                      </motion.div>
                    ))}
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: files.length * 0.1 }}
                      className="aspect-square rounded-2xl border-2 border-dashed border-slate-200 dark:border-neutral-800 flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all cursor-pointer"
                      {...getRootProps() as any}
                    >
                      <Plus size={24} />
                      <span className="text-xs font-bold mt-2">Add More</span>
                    </motion.div>
                  </motion.div>
                )}
              </AnimatePresence>
            </Section>

            {/* Pricing */}
            <Section title="Pricing Strategy" description="Set your product price and tax info" icon={DollarSign}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Input 
                  label="Base Price" 
                  placeholder="0.00" 
                  type="number" 
                  prefix={<DollarSign size={16} />} 
                  helperText="The price customers will pay."
                />
                <Input 
                  label="Discount Price" 
                  placeholder="0.00" 
                  type="number" 
                  prefix={<DollarSign size={16} />} 
                  helperText="Set a lower price to show a discount."
                />
                <div className="md:col-span-2 space-y-6 pt-4 border-t border-slate-100 dark:border-neutral-800">
                  <Toggle 
                    label="Charge Tax on this product" 
                    description="Apply tax rates based on customer location"
                    checked={isTaxable}
                    onChange={setIsTaxable}
                  />
                  <AnimatePresence>
                    {isTaxable && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="grid grid-cols-1 md:grid-cols-2 gap-8 overflow-hidden"
                      >
                        <Select 
                          label="Tax Class" 
                          options={['Standard Rate', 'Reduced Rate', 'Zero Rate']} 
                        />
                        <Input 
                          label="VAT Amount (%)" 
                          placeholder="20" 
                          type="number" 
                          suffix="%" 
                        />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </div>
            </Section>

            {/* Inventory */}
            <Section title="Inventory Management" description="Manage stock, SKU and tracking" icon={Package}>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <Input 
                  label="SKU (Stock Keeping Unit)" 
                  placeholder="e.g. NKE-001" 
                  prefix={<Package size={16} />} 
                />
                <Input 
                  label="Barcode (ISBN, UPC)" 
                  placeholder="e.g. 123456789" 
                  prefix={<BarChart2 size={16} />}
                />
                <Input 
                  label="Quantity" 
                  placeholder="0" 
                  type="number" 
                  helperText="Available stock"
                />
              </div>
              <div className="mt-6 pt-6 border-t border-slate-100 dark:border-neutral-800">
                 <Toggle 
                    label="Track Quantity" 
                    description="Automatically decrease stock when sold"
                    checked={true}
                    onChange={() => {}}
                  />
              </div>
            </Section>

            {/* Variants */}
            <Section title="Product Variants" description="Add options like size, color, material" icon={Layers}>
              <div className="space-y-6">
                {variants.map((variant, idx) => (
                  <motion.div 
                    key={idx} 
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-slate-50 dark:bg-neutral-900/50 p-6 rounded-2xl border border-slate-200 dark:border-neutral-800 relative group transition-all hover:border-blue-300 dark:hover:border-blue-700"
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-white dark:bg-neutral-800 rounded-lg flex items-center justify-center text-slate-500 font-bold text-xs border border-slate-200 dark:border-neutral-700 shadow-sm">
                          {idx + 1}
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">{variant.name}</span>
                      </div>
                      <button className="text-red-500 hover:text-red-600 p-2 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors">
                        <Trash2 size={16} />
                      </button>
                    </div>
                    <div className="flex flex-wrap gap-3">
                      {variant.values.map((val) => (
                        <span key={val} className="px-4 py-2 bg-white dark:bg-black border border-slate-200 dark:border-neutral-800 rounded-xl text-sm font-bold text-slate-700 dark:text-slate-300 shadow-sm flex items-center gap-2 group/tag hover:border-blue-300 transition-colors">
                          {val}
                          <X size={12} className="cursor-pointer text-slate-400 group-hover/tag:text-red-500 transition-colors" />
                        </span>
                      ))}
                      <button className="px-4 py-2 border border-dashed border-slate-300 dark:border-neutral-700 rounded-xl text-sm font-bold text-slate-500 hover:text-blue-600 hover:border-blue-500 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all flex items-center gap-2">
                        <Plus size={14} /> Add Value
                      </button>
                    </div>
                  </motion.div>
                ))}
                <button className="w-full py-4 border-2 border-dashed border-slate-200 dark:border-neutral-800 rounded-2xl text-sm font-bold text-slate-500 hover:border-blue-500 hover:text-blue-600 hover:bg-blue-50 dark:hover:bg-blue-900/10 transition-all flex items-center justify-center gap-2 group">
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-neutral-800 flex items-center justify-center group-hover:bg-blue-100 dark:group-hover:bg-blue-900/30 transition-colors">
                    <Plus size={16} />
                  </div>
                  Add Another Option
                </button>
              </div>
            </Section>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            {/* Status Card */}
            <Section title="Publishing" className="bg-gradient-to-br from-white to-slate-50 dark:from-neutral-900 dark:to-neutral-950">
              <div className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-white dark:bg-black rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-green-500 shadow-[0_0_8px_rgba(34,197,94,0.6)] animate-pulse" />
                    <span className="font-bold text-slate-900 dark:text-white">Active</span>
                  </div>
                  <ChevronDown size={16} className="text-slate-400" />
                </div>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <Globe size={14} /> Online Store
                    </span>
                    <div className="w-10 h-6 bg-blue-600 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium text-slate-600 dark:text-slate-400 flex items-center gap-2">
                      <Facebook size={14} /> Facebook
                    </span>
                    <div className="w-10 h-6 bg-slate-200 dark:bg-neutral-700 rounded-full relative cursor-pointer">
                      <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm" />
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-200 dark:border-neutral-800">
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-3">Schedule Availability</label>
                  <div className="flex items-center gap-2 p-3 bg-white dark:bg-black rounded-xl border border-slate-200 dark:border-neutral-800 cursor-pointer hover:border-blue-500 transition-colors group">
                    <Calendar size={16} className="text-slate-400 group-hover:text-blue-500 transition-colors" />
                    <span className="text-sm font-medium text-slate-700 dark:text-slate-300 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">Select Date</span>
                  </div>
                </div>
              </div>
            </Section>

            {/* Organization */}
            <Section title="Organization" icon={Layers}>
              <div className="space-y-5">
                <Input 
                  label="Vendor" 
                  placeholder="Select vendor" 
                  prefix={<ShieldCheck size={16} />}
                />
              </div>
            </Section>

            {/* Shipping */}
            <Section title="Shipping" icon={Truck}>
              <div className="space-y-6">
                <Toggle 
                  label="Physical Product" 
                  description="This product requires shipping"
                  checked={isPhysical}
                  onChange={setIsPhysical}
                />
                
                <AnimatePresence>
                  {isPhysical && (
                    <motion.div 
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="space-y-5 overflow-hidden"
                    >
                      <Input 
                        label="Weight" 
                        placeholder="0.0" 
                        suffix="kg" 
                      />
                      <div className="grid grid-cols-3 gap-3">
                        <Input label="Length" placeholder="0" suffix="cm" />
                        <Input label="Width" placeholder="0" suffix="cm" />
                        <Input label="Height" placeholder="0" suffix="cm" />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Section>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

// Missing Icon component for demo purposes
const Facebook = ({ size, className }: any) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);
