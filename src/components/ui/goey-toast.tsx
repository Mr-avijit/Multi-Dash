"use client"

import React, { useState, useEffect, useCallback, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { CheckCircle, AlertCircle, Loader2, Info, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { userPrefs } from '@/lib/userPrefs'

// --- Types ---

export type ToastType = 'success' | 'error' | 'promise' | 'info' | 'warning'
export type ToastPosition = 'top-left' | 'top-center' | 'top-right' | 'bottom-left' | 'bottom-center' | 'bottom-right'

export interface ToastAction {
  label: string
  onClick: () => void
}

export interface ToastOptions {
  description?: string
  action?: ToastAction
  cancelAction?: ToastAction
  duration?: number
  spring?: boolean
  expanded?: boolean
}

export interface ToastData extends ToastOptions {
  id: string
  message: string
  type: ToastType
  isVisible: boolean
  createdAt: number
}

// --- State Management ---

type ToastListener = (toasts: ToastData[]) => void
let listeners: ToastListener[] = []
let toasts: ToastData[] = []

const notify = () => {
  listeners.forEach((listener) => listener([...toasts]))
}

export const goeyToast = {
  subscribe: (listener: ToastListener) => {
    listeners.push(listener)
    return () => {
      listeners = listeners.filter((l) => l !== listener)
    }
  },

  add: (message: string, type: ToastType, options?: ToastOptions) => {
    const id = Math.random().toString(36).substring(2, 9)
    const newToast: ToastData = {
      id,
      message,
      type,
      isVisible: true,
      createdAt: Date.now(),
      ...options,
    }
    toasts = [...toasts, newToast]
    notify()
    
    if (type !== 'promise' && (options?.duration !== 0)) {
      setTimeout(() => goeyToast.dismiss(id), options?.duration || 4000)
    }
    
    return id
  },

  success: (message: string, options?: ToastOptions) => goeyToast.add(message, 'success', options),
  error: (message: string, options?: ToastOptions) => goeyToast.add(message, 'error', options),
  info: (message: string, options?: ToastOptions) => goeyToast.add(message, 'info', options),
  warning: (message: string, options?: ToastOptions) => goeyToast.add(message, 'warning', options),
  
  promise: <T,>(
    promise: Promise<T>,
    msgs: { loading: string; success: (data: T) => string; error: (err: any) => string },
    options?: ToastOptions
  ) => {
    const id = goeyToast.add(msgs.loading, 'promise', options)
    
    promise
      .then((data) => {
        goeyToast.update(id, {
          message: msgs.success(data),
          type: 'success',
          isVisible: true,
        })
        setTimeout(() => goeyToast.dismiss(id), options?.duration || 4000)
      })
      .catch((err) => {
        goeyToast.update(id, {
          message: msgs.error(err),
          type: 'error',
          isVisible: true,
        })
        setTimeout(() => goeyToast.dismiss(id), options?.duration || 4000)
      })
      
    return promise
  },

  update: (id: string, data: Partial<ToastData>) => {
    toasts = toasts.map((t) => (t.id === id ? { ...t, ...data } : t))
    notify()
  },

  dismiss: (id: string) => {
    toasts = toasts.map((t) => (t.id === id ? { ...t, isVisible: false } : t))
    notify()
    setTimeout(() => {
      toasts = toasts.filter((t) => t.id !== id)
      notify()
    }, 500)
  },
}

// --- Components ---

const GoeyFilter = () => (
  <svg width="0" height="0" className="absolute">
    <defs>
      <filter id="goo">
        <feGaussianBlur in="SourceGraphic" stdDeviation="10" result="blur" />
        <feColorMatrix
          in="blur"
          mode="matrix"
          values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 18 -7"
          result="goo"
        />
        <feComposite in="SourceGraphic" in2="goo" operator="atop" />
      </filter>
    </defs>
  </svg>
)

const ToastIcon = ({ type }: { type: ToastType }) => {
  switch (type) {
    case 'success':
      return <CheckCircle className="size-5 text-emerald-500" />
    case 'error':
      return <AlertCircle className="size-5 text-red-500" />
    case 'promise':
      return <Loader2 className="size-5 text-blue-500 animate-spin" />
    case 'warning':
      return <AlertCircle className="size-5 text-amber-500" />
    default:
      return <Info className="size-5 text-blue-500" />
  }
}

const ToastItem = ({ toast }: { toast: ToastData }) => {
  const globalStyle = userPrefs.getToastStyle()
  const isExpanded = toast.expanded || globalStyle === 'expanded' || !!toast.description || !!toast.action || !!toast.cancelAction

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.8, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.8, y: 10 }}
      transition={{
        type: toast.spring === false ? 'tween' : 'spring',
        stiffness: 400,
        damping: 30,
        mass: 1,
      }}
      className={cn(
        "relative rounded-2xl bg-white/90 dark:bg-neutral-900/90 backdrop-blur-xl border border-white/20 dark:border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.12)] pointer-events-auto overflow-hidden transition-all duration-300",
        isExpanded ? "p-4 min-w-[320px] max-w-[400px]" : "py-2.5 px-4 flex items-center gap-3"
      )}
    >
      <div className={cn("flex gap-3", isExpanded ? "items-start" : "items-center")}>
        <div className={cn("shrink-0", isExpanded ? "mt-0.5" : "")}>
          <ToastIcon type={toast.type} />
        </div>
        
        <div className="flex-1 min-w-0">
          <p className={cn(
            "text-sm font-bold text-slate-900 dark:text-white leading-tight",
            isExpanded ? "mb-1" : "truncate"
          )}>
            {toast.message}
          </p>
          
          {isExpanded && toast.description && (
            <p className="text-xs text-slate-500 dark:text-neutral-400 leading-relaxed">
              {toast.description}
            </p>
          )}

          {isExpanded && (toast.action || toast.cancelAction) && (
            <div className="mt-3 flex justify-end gap-2">
              {toast.cancelAction && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toast.cancelAction?.onClick()
                    goeyToast.dismiss(toast.id)
                  }}
                  className="px-3 py-1.5 bg-slate-200 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all"
                >
                  {toast.cancelAction.label}
                </button>
              )}
              {toast.action && (
                <button
                  onClick={(e) => {
                    e.stopPropagation()
                    toast.action?.onClick()
                    goeyToast.dismiss(toast.id)
                  }}
                  className={cn("px-3 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest hover:scale-105 active:scale-95 transition-all text-white", 
                    toast.type === "warning" || toast.type === "error" ? "bg-red-500 hover:bg-red-600" : "bg-slate-900 dark:bg-white dark:text-black")}
                >
                  {toast.action.label}
                </button>
              )}
            </div>
          )}
        </div>

        {!isExpanded && (
           <button 
             onClick={() => goeyToast.dismiss(toast.id)}
             className="shrink-0 p-1 text-slate-400 hover:text-slate-600 dark:hover:text-white transition-colors"
           >
             <X size={14} />
           </button>
        )}
      </div>

      {/* Progress bar for non-promise toasts */}
      {toast.type !== 'promise' && !isExpanded && (
        <motion.div
          initial={{ width: '100%' }}
          animate={{ width: '0%' }}
          transition={{ duration: (toast.duration || 4000) / 1000, ease: 'linear' }}
          className="absolute bottom-0 left-0 h-0.5 bg-slate-200 dark:bg-white/10"
        />
      )}
    </motion.div>
  )
}

export const GoeyToaster = ({ position }: { position?: ToastPosition }) => {
  const [activeToasts, setActiveToasts] = useState<ToastData[]>([])
  const [currentPosition, setCurrentPosition] = useState<ToastPosition>(
    position || (userPrefs.getToastPosition() as ToastPosition)
  )

  useEffect(() => {
    const unsub = goeyToast.subscribe((newToasts) => {
      setActiveToasts(newToasts.filter(t => t.isVisible))
    })

    const handleSettingsUpdate = () => {
      setCurrentPosition(userPrefs.getToastPosition() as ToastPosition)
    }

    window.addEventListener('toast-settings-update', handleSettingsUpdate)
    return () => {
      unsub()
      window.removeEventListener('toast-settings-update', handleSettingsUpdate)
    }
  }, [])

  const positionClasses = {
    'top-left': 'top-6 left-6 items-start',
    'top-center': 'top-6 left-1/2 -translate-x-1/2 items-center',
    'top-right': 'top-6 right-6 items-end',
    'bottom-left': 'bottom-6 left-6 items-start',
    'bottom-center': 'bottom-6 left-1/2 -translate-x-1/2 items-center',
    'bottom-right': 'bottom-6 right-6 items-end',
  }

  return (
    <div 
      className={cn(
        "fixed z-[100] flex flex-col gap-3 pointer-events-none transition-all duration-500",
        positionClasses[currentPosition]
      )}
      style={{ filter: 'url(#goo)' }} // Apply gooey effect to the container
    >
      <GoeyFilter />
      <AnimatePresence mode="popLayout">
        {activeToasts.map((toast) => (
          <ToastItem key={toast.id} toast={toast} />
        ))}
      </AnimatePresence>
    </div>
  )
}
