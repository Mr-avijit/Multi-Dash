import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  UploadCloud, FileText, CheckCircle, AlertTriangle, Download, X,
  FileSpreadsheet, ArrowRight
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { useDropzone } from 'react-dropzone';

export function BulkUpload({ onNavigate }: { onNavigate?: (view: string) => void }) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle');

  const onDrop = (acceptedFiles: File[]) => {
    setFiles(acceptedFiles);
    setUploadStatus('idle');
  };

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'text/csv': ['.csv'],
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet': ['.xlsx'],
    },
    maxFiles: 1,
  } as any);

  const handleUpload = () => {
    if (files.length === 0) return;
    setUploadStatus('uploading');
    // Simulate upload
    setTimeout(() => {
      setUploadStatus('success');
    }, 2000);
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
          <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Bulk Upload</h1>
          <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400 font-medium mt-1">
            <span className="flex items-center gap-1"><UploadCloud size={14} /> Products</span>
            <span className="text-slate-300 dark:text-neutral-700">/</span>
            <span className="text-blue-600 dark:text-blue-400">Import Data</span>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 text-slate-600 dark:text-slate-300 text-sm font-bold rounded-xl shadow-sm hover:bg-slate-50 dark:hover:bg-neutral-800 transition-all flex items-center gap-2">
            <Download size={18} />
            Download Template
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Upload Area */}
        <div className="lg:col-span-2 space-y-6">
          <div 
            {...getRootProps()} 
            className={cn(
              "border-2 border-dashed rounded-[2rem] p-10 flex flex-col items-center justify-center text-center cursor-pointer transition-all duration-300 group min-h-[400px]",
              isDragActive 
                ? "border-blue-500 bg-blue-50/50 dark:bg-blue-900/10" 
                : "border-slate-200 dark:border-neutral-800 bg-white dark:bg-neutral-900/50 hover:border-blue-400 hover:bg-slate-50 dark:hover:bg-neutral-900"
            )}
          >
            <input {...getInputProps()} />
            <div className={cn(
              "w-20 h-20 rounded-3xl flex items-center justify-center mb-6 transition-transform duration-300 group-hover:scale-110 shadow-lg shadow-blue-500/20",
              isDragActive ? "bg-blue-500 text-white" : "bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400"
            )}>
              <UploadCloud size={40} strokeWidth={1.5} />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
              {isDragActive ? "Drop the file here" : "Drag & Drop your file here"}
            </h3>
            <p className="text-slate-500 dark:text-slate-400 max-w-md mx-auto mb-8 leading-relaxed">
              Support for CSV, XLSX files. Max file size 50MB. <br/>
              Ensure your file matches the template structure.
            </p>
            <button className="px-8 py-3 bg-slate-900 dark:bg-white text-white dark:text-slate-900 rounded-xl font-bold shadow-lg shadow-slate-900/20 hover:shadow-xl hover:scale-105 active:scale-95 transition-all">
              Browse Files
            </button>
          </div>

          {/* File List & Status */}
          {files.length > 0 && (
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-neutral-900 p-6 rounded-2xl border border-slate-100 dark:border-neutral-800 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400 rounded-xl">
                    <FileSpreadsheet size={24} />
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-900 dark:text-white">{files[0].name}</h4>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{(files[0].size / 1024).toFixed(2)} KB</p>
                  </div>
                </div>
                <button onClick={() => setFiles([])} className="p-2 hover:bg-slate-100 dark:hover:bg-neutral-800 rounded-lg text-slate-400 hover:text-red-600 transition-colors">
                  <X size={20} />
                </button>
              </div>

              {uploadStatus === 'idle' && (
                <button 
                  onClick={handleUpload}
                  className="w-full mt-6 py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold shadow-lg shadow-blue-500/25 transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-2"
                >
                  Start Upload <ArrowRight size={18} />
                </button>
              )}

              {uploadStatus === 'uploading' && (
                <div className="mt-6 space-y-2">
                  <div className="flex justify-between text-sm font-medium">
                    <span className="text-blue-600 dark:text-blue-400">Uploading...</span>
                    <span className="text-slate-500">45%</span>
                  </div>
                  <div className="h-2 bg-slate-100 dark:bg-neutral-800 rounded-full overflow-hidden">
                    <motion.div 
                      initial={{ width: 0 }}
                      animate={{ width: '45%' }}
                      className="h-full bg-blue-600 rounded-full"
                    />
                  </div>
                </div>
              )}

              {uploadStatus === 'success' && (
                <div className="mt-6 p-4 bg-green-50 dark:bg-green-900/20 rounded-xl flex items-center gap-3 text-green-700 dark:text-green-400">
                  <CheckCircle size={20} />
                  <span className="font-bold">Upload Successful! 124 products imported.</span>
                </div>
              )}
            </motion.div>
          )}
        </div>

        {/* Instructions / Sidebar */}
        <div className="space-y-6">
          <div className="bg-white dark:bg-neutral-900/80 backdrop-blur-xl p-6 rounded-[1.5rem] border border-slate-100 dark:border-neutral-800 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
              <AlertTriangle size={20} className="text-amber-500" />
              Important Notes
            </h3>
            <ul className="space-y-3 text-sm text-slate-600 dark:text-slate-300">
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                <span>Do not change the column headers in the template.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                <span>Images must be direct URLs (e.g., https://...).</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                <span>SKU must be unique for every product variant.</span>
              </li>
              <li className="flex items-start gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-slate-400 mt-2 flex-shrink-0" />
                <span>Category names must match existing categories exactly.</span>
              </li>
            </ul>
          </div>

          <div className="bg-gradient-to-br from-blue-600 to-indigo-600 p-6 rounded-[1.5rem] text-white shadow-lg shadow-blue-500/20">
            <h3 className="text-lg font-bold mb-2">Need Help?</h3>
            <p className="text-blue-100 text-sm mb-4">
              Check our documentation for a detailed guide on bulk uploading products.
            </p>
            <button className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-lg text-sm font-bold transition-colors backdrop-blur-sm">
              View Documentation
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
