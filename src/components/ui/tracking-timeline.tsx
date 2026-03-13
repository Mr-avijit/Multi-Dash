import * as React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Check, Circle, CircleDot, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// Define the type for each timeline item
export interface TimelineItem {
    id: string | number;
    title: string;
    date: string;
    status: "completed" | "in-progress" | "pending";
    icon?: React.ReactNode;
    details?: {
        date: string;
        time: string;
        location: string;
        description: string;
    }[];
}

// Define the props for the main component
interface TrackingTimelineProps {
    items: TimelineItem[];
    className?: string;
}

// Status-specific components for icons to keep the main component clean
const StatusIcon = ({ status, customIcon }: { status: TimelineItem["status"]; customIcon?: React.ReactNode }) => {
    if (customIcon) {
        return <>{customIcon}</>;
    }

    switch (status) {
        case "completed":
            return <Check className="h-4 w-4 text-white" />;
        case "in-progress":
            return <CircleDot className="h-4 w-4 text-primary" />;
        default:
            return <Circle className="h-4 w-4 text-muted-foreground/50" />;
    }
};

const TrackingTimeline = ({ items, className }: TrackingTimelineProps) => {
    // State to track which item is currently expanded
    const [expandedId, setExpandedId] = React.useState<string | number | null>(null);

    // Auto-expand the most recent active item on mount
    React.useEffect(() => {
        const activeItem = items.find(item => item.status === "in-progress" && item.details) || items.find(item => item.details);
        if (activeItem) {
            setExpandedId(activeItem.id);
        }
    }, [items]);

    // Animation variants for the container and list items
    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                staggerChildren: 0.15, // Smooth staggering
            },
        },
    };

    const itemVariants = {
        hidden: { y: 20, opacity: 0 },
        visible: {
            y: 0,
            opacity: 1,
        },
    };

    return (
        <motion.ol
            className={cn("relative border-l border-border/50 dark:border-neutral-800 ml-4", className)}
            initial="hidden"
            animate="visible"
            variants={containerVariants}
        >
            {items.map((item, index) => (
                <TimelineItemNode
                    key={item.id}
                    item={item}
                    itemVariants={itemVariants}
                    isExpanded={expandedId === item.id}
                    onToggle={() => setExpandedId(expandedId === item.id ? null : item.id)}
                />
            ))}
        </motion.ol>
    );
};

interface TimelineItemNodeProps {
    item: TimelineItem;
    itemVariants: any;
    isExpanded: boolean;
    onToggle: () => void;
}

const TimelineItemNode = ({ item, itemVariants, isExpanded, onToggle }: TimelineItemNodeProps) => {

    return (
        <motion.li
            layout
            initial="hidden"
            animate="visible"
            className="mb-8 ml-8"
            variants={itemVariants}
            aria-current={item.status === "in-progress" ? "step" : undefined}
        >
            {/* The icon circle */}
            <span
                className={cn(
                    "absolute -left-4 flex h-8 w-8 items-center justify-center rounded-full ring-8 ring-white dark:ring-neutral-900 border border-slate-100 dark:border-neutral-800",
                    {
                        "bg-slate-900 dark:bg-white": item.status === "completed" && !item.icon,
                        "bg-slate-900 dark:bg-slate-800": item.status === "completed" && item.icon,
                        "bg-blue-100 dark:bg-blue-900/40": item.status === "in-progress",
                        "bg-slate-100 dark:bg-neutral-800": item.status === "pending",
                    }
                )}
            >
                {/* Pulsing animation for the 'in-progress' state */}
                {item.status === "in-progress" && (
                    <span className="absolute h-full w-full animate-ping rounded-full bg-blue-500/50 opacity-75" />
                )}
                <StatusIcon status={item.status} customIcon={item.icon} />
            </span>

            {/* Content: Title and Date */}
            <div
                className={cn(
                    "flex flex-col bg-white dark:bg-neutral-900 border border-slate-100 dark:border-neutral-800 rounded-xl p-4 transition-all duration-300 shadow-sm",
                    item.details ? "cursor-pointer hover:border-slate-300 dark:hover:border-neutral-700 hover:shadow-md" : "",
                    isExpanded ? "ring-1 ring-blue-500/20 dark:ring-blue-500/30 bg-slate-50/50 dark:bg-neutral-900/50" : ""
                )}
                onClick={() => item.details && onToggle()}
            >
                <div className="flex items-center justify-between">
                    <h3
                        className={cn("font-bold text-sm transition-colors", {
                            "text-blue-600 dark:text-blue-400": isExpanded && item.status !== "pending",
                            "text-slate-900 dark:text-white": !isExpanded && item.status !== "pending",
                            "text-slate-500 dark:text-slate-400": item.status === "pending",
                        })}
                    >
                        {item.title}
                    </h3>
                    {item.details && (
                        <div className={cn("p-1.5 rounded-full transition-all duration-300 text-slate-400 dark:text-slate-500", isExpanded ? "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400 shadow-[0_0_10px_rgba(59,130,246,0.2)]" : "bg-slate-100 dark:bg-neutral-800")}>
                            <ChevronDown size={14} className={cn("transition-transform duration-400 ease-in-out", isExpanded ? "rotate-180" : "rotate-0")} />
                        </div>
                    )}
                </div>
                <time
                    className={cn("text-xs text-slate-500 dark:text-slate-400 mt-1", {
                        "font-semibold text-blue-600 dark:text-blue-400": item.status === "in-progress",
                    })}
                >
                    {item.date}
                </time>

                <AnimatePresence>
                    {isExpanded && item.details && (
                        <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="mt-4 pt-3 border-t border-slate-100 dark:border-neutral-800 space-y-4">
                                {item.details.map((detail, idx) => (
                                    <div key={idx} className="flex gap-4 relative">
                                        {/* Internal dot connector */}
                                        {idx !== item.details!.length - 1 && (
                                            <div className="absolute left-1.5 top-5 bottom-[-20px] w-px bg-slate-200 dark:bg-neutral-800"></div>
                                        )}
                                        <div className="mt-1 w-3 h-3 rounded-full bg-slate-200 dark:bg-neutral-700 border-2 border-white dark:border-neutral-900 z-10 flex-shrink-0"></div>
                                        <div className="flex flex-col flex-1 pb-1">
                                            <div className="flex justify-between items-start">
                                                <span className="text-[13px] font-bold text-slate-800 dark:text-slate-200">{detail.location}</span>
                                                <span className="text-[11px] font-mono text-slate-500 whitespace-nowrap ml-2">{detail.date}, {detail.time}</span>
                                            </div>
                                            <span className="text-xs text-slate-500 dark:text-slate-400 mt-1">{detail.description}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </motion.li>
    );
};

export default TrackingTimeline;
