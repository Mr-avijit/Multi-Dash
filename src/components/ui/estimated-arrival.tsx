import { cn } from "@/lib/utils";
import { useState } from "react";
import { Truck, Activity } from "lucide-react";

export interface EstimatedDateBadgeProps {
    estimatedDate?: string;
    dayOfWeek?: string;
    deliveryType?: string;
    courier?: string;
    status?: string;
    destination?: string;
    onTrackNow?: () => void;
}

const EstimatedDateBadge: React.FC<EstimatedDateBadgeProps> = ({
    estimatedDate = 'September 28',
    dayOfWeek = 'Friday delivery',
    deliveryType = 'Free',
    courier = 'FedEx',
    status = 'In Transit',
    destination = 'Los Angeles',
    onTrackNow,
}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleDetails = (e: React.MouseEvent): void => {
        e.stopPropagation();
        setIsOpen(!isOpen);
    };

    return (
        <div className={cn("relative isolate w-[260px] max-w-[260px] animate-[fadeInUp_0.5s_ease-out] transition-all", isOpen ? "z-[999]" : "z-10")}>
            <div className="relative">
                <div className="relative group/badge">
                    <div
                        className="relative bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-2xl p-3 cursor-pointer hover:border-[#db5d34]/50 hover:shadow-lg shadow-sm transition-all overflow-hidden"
                        onClick={toggleDetails}
                    >
                        {/* Shimmer Overlay */}
                        <div className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/40 dark:via-white/5 to-transparent group-hover/badge:animate-[slideRight_1.5s_infinite]" />

                        <div className="relative z-10 flex items-center justify-between gap-3">
                            <div className="flex-shrink-0 w-10 h-10 bg-orange-50 dark:bg-[#db5d34]/10 rounded-full flex items-center justify-center text-[#db5d34]">
                                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                    />
                                </svg>
                            </div>

                            <div className="flex-1 text-left">
                                <p className="text-[10px] uppercase font-bold text-slate-500 mb-0.5 tracking-wide">Estimated Arrival</p>
                                <h3 className="text-sm font-black text-slate-900 dark:text-white leading-tight">{estimatedDate}</h3>
                                <p className="text-[11px] text-slate-500 dark:text-slate-400 font-medium">{dayOfWeek}</p>
                            </div>

                            <div className="flex flex-col items-center justify-center gap-1.5 flex-shrink-0">
                                <div className="px-2 py-1 text-[10px] font-bold bg-slate-100 dark:bg-neutral-800 text-slate-700 dark:text-slate-300 rounded-full leading-none">
                                    {deliveryType}
                                </div>
                                <svg
                                    className={cn("w-4 h-4 text-slate-400 transition-transform duration-300", isOpen ? "rotate-180" : "rotate-0")}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        strokeWidth="2"
                                        d="M19 9l-7 7-7-7"
                                    />
                                </svg>
                            </div>
                        </div>
                    </div>

                    {/* SVG Animated Border */}
                    <div className="absolute inset-0 pointer-events-none rounded-2xl overflow-hidden opacity-0 group-hover/badge:opacity-100 transition-opacity duration-500">
                        <svg className="w-full h-full absolute inset-0">
                            <rect
                                x="1"
                                y="1"
                                width="calc(100% - 2px)"
                                height="calc(100% - 2px)"
                                rx="16"
                                ry="16"
                                fill="none"
                                stroke="#db5d34"
                                strokeWidth="2"
                                className="animate-[slidingLine_2s_linear_infinite]"
                                strokeDasharray="100 200"
                            />
                        </svg>
                    </div>
                </div>

                {/* Details Section */}
                <div className={cn("absolute top-[calc(100%+12px)] right-0 w-[300px] z-[999] transition-all duration-400 origin-top", isOpen ? "opacity-100 scale-y-100 translate-y-0" : "opacity-0 scale-y-95 -translate-y-2 pointer-events-none")}>
                    {/* Tooltip arrow */}
                    <div className="absolute -top-2 right-12 w-4 h-4 bg-white dark:bg-neutral-900 border-t border-l border-slate-200 dark:border-neutral-800 rotate-45 rounded-tl-sm z-0"></div>

                    <div className="relative bg-white dark:bg-neutral-900 border border-slate-200 dark:border-neutral-800 rounded-2xl shadow-[0_20px_50px_-12px_rgba(0,0,0,0.15)] dark:shadow-[0_20px_50px_-12px_rgba(0,0,0,0.5)] overflow-hidden z-10">
                        {/* Header Decoration */}
                        <div className="h-1.5 w-full bg-gradient-to-r from-[#db5d34] to-orange-400"></div>

                        <div className="p-5 space-y-5">
                            <div className="flex gap-4 group">
                                <div className="mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-[#db5d34]/10 text-[#db5d34] flex items-center justify-center border border-[#db5d34]/20 group-hover:scale-110 group-hover:bg-[#db5d34] group-hover:text-white transition-all shadow-sm">
                                    <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" /><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" /></svg>
                                </div>
                                <div className="text-left flex-1">
                                    <h4 className="text-[13px] font-black tracking-wide text-slate-900 dark:text-white uppercase">Delivery Route</h4>
                                    <p className="text-[12px] text-slate-500 dark:text-slate-400 mt-1.5 leading-relaxed">
                                        Handled by <strong className="text-[#db5d34] font-bold">{courier}</strong> standard forwarding.<br />Destined for <strong className="text-slate-800 dark:text-slate-200">{destination}</strong>.
                                    </p>
                                </div>
                            </div>

                            <div className="flex gap-4 group">
                                <div className="relative mt-0.5 flex-shrink-0 w-8 h-8 rounded-full bg-[#db5d34]/10 text-[#db5d34] flex items-center justify-center border border-[#db5d34]/20 group-hover:scale-110 group-hover:bg-[#db5d34] group-hover:text-white transition-all shadow-sm">
                                    {status !== 'Delivered' && <span className="absolute inset-0 rounded-full bg-[#db5d34]/40 animate-ping"></span>}
                                    <Activity size={16} className={cn("relative z-10", status === 'Delivered' && 'text-emerald-500 group-hover:text-white')} />
                                </div>
                                <div className="text-left flex-1">
                                    <h4 className="text-[13px] font-black tracking-wide text-slate-900 dark:text-white uppercase">Live Status</h4>
                                    <div className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-slate-50 dark:bg-neutral-800 border border-slate-100 dark:border-neutral-700">
                                        <div className={cn("w-2 h-2 rounded-full", status === 'Delivered' ? 'bg-emerald-500' : 'bg-[#db5d34] animate-pulse')}></div>
                                        <span className="text-[12px] font-bold text-slate-700 dark:text-slate-300 tracking-tight">{status}</span>
                                    </div>
                                </div>
                            </div>

                            {onTrackNow && (
                                <div className="pt-4 mt-2">
                                    <button
                                        onClick={(e) => { e.stopPropagation(); setIsOpen(false); onTrackNow(); }}
                                        className="relative w-full overflow-hidden group/btn flex items-center justify-center gap-2 py-2.5 bg-slate-900 dark:bg-white dark:hover:bg-slate-200 dark:text-black hover:bg-slate-800 text-white rounded-xl text-sm font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                                    >
                                        {/* Hover glare effect */}
                                        <div className="absolute inset-0 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover/btn:animate-[slideRight_1.5s_infinite]"></div>
                                        <Truck size={16} /> Track on Map
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default EstimatedDateBadge;
