import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";

// CVA for card variants
const cardVariants = cva(
    "relative flex flex-col justify-between w-full h-full p-6 sm:p-8 overflow-hidden rounded-[1.5rem] shadow-sm transition-all duration-300 ease-in-out group hover:shadow-xl min-h-[220px]",
    {
        variants: {
            color: {
                default: "bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 text-slate-900 dark:text-white",
                red: "bg-red-500 text-white shadow-red-500/20",
                blue: "bg-blue-500 text-white shadow-blue-500/20",
                gray: "bg-slate-800 text-white shadow-slate-800/20",
                emerald: "bg-emerald-500 text-white shadow-emerald-500/20",
                violet: "bg-violet-500 text-white shadow-violet-500/20",
                amber: "bg-amber-500 text-white shadow-amber-500/20",
                rose: "bg-rose-500 text-white shadow-rose-500/20",
                indigo: "bg-indigo-500 text-white shadow-indigo-500/20",
                orange: "bg-orange-500 text-white shadow-orange-500/20",
                slate: "bg-slate-700 text-white shadow-slate-700/20",
            },
        },
        defaultVariants: {
            color: "default",
        },
    }
);

export interface HighlightCardProps
    extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof cardVariants> {
    title: string;
    description?: string;
    metricValue?: React.ReactNode;
    metricLabel?: string;
    href?: string;
    buttonText?: string;
    onButtonClick?: () => void;
    imgSrc?: string;
    imgAlt?: string;
    icon?: React.ReactNode;
}

const HighlightCard = React.forwardRef<HTMLDivElement, HighlightCardProps>(
    ({ className, color, title, description, metricValue, metricLabel, href, buttonText, onButtonClick, imgSrc, imgAlt, icon, ...props }, ref) => {

        // Animation variants for Framer Motion
        const cardAnimation = {
            hover: {
                scale: 1.02,
                transition: { duration: 0.3 },
            },
        };

        const imageAnimation = {
            hover: {
                scale: 1.1,
                rotate: 3,
                x: 10,
                transition: { duration: 0.4, ease: "easeInOut" },
            },
        };

        const arrowAnimation = {
            hover: {
                x: 5,
                transition: { duration: 0.3, ease: "easeInOut", repeat: Infinity, repeatType: "reverse" as const },
            }
        }

        return (
            <motion.div
                className={cn(cardVariants({ color, className }))}
                ref={ref}
                variants={cardAnimation}
                whileHover="hover"
                {...props}
            >
                <div className="relative z-10 flex flex-col h-full">
                    <div>
                        <h3 className="text-xl sm:text-2xl font-bold tracking-tight drop-shadow-sm">{title}</h3>
                        {description && <p className="mt-1 text-xs sm:text-sm opacity-90 max-w-[85%] font-medium leading-relaxed">{description}</p>}
                    </div>

                    <div className="flex-1 mt-6 mb-4">
                        {metricValue && <p className="text-3xl sm:text-4xl font-black tracking-tighter drop-shadow-md">{metricValue}</p>}
                        {metricLabel && <p className="text-xs sm:text-sm font-semibold opacity-90 mt-1 uppercase tracking-wider">{metricLabel}</p>}
                    </div>

                    {(href || buttonText || onButtonClick) && (
                        <button
                            onClick={onButtonClick}
                            aria-label={`Learn more about ${title}`}
                            className="mt-auto flex items-center text-xs sm:text-sm font-bold group-hover:underline w-max transition-opacity z-20"
                        >
                            {(buttonText || "LEARN MORE").toUpperCase()}
                            <motion.div variants={arrowAnimation}>
                                <ArrowRight className="ml-2 h-4 w-4" />
                            </motion.div>
                        </button>
                    )}
                </div>

                {imgSrc ? (
                    <motion.img
                        src={imgSrc}
                        alt={imgAlt}
                        className="absolute -right-8 -bottom-8 w-40 h-40 sm:w-48 sm:h-48 object-contain opacity-90 group-hover:opacity-100"
                        variants={imageAnimation}
                    />
                ) : icon ? (
                    <motion.div
                        className="absolute -right-4 -bottom-4 sm:-right-8 sm:-bottom-8 w-32 h-32 sm:w-48 sm:h-48 opacity-10 group-hover:opacity-20 flex items-center justify-center [&>svg]:w-24 [&>svg]:h-24 sm:[&>svg]:w-36 sm:[&>svg]:h-36 transition-opacity pointer-events-none"
                        variants={imageAnimation}
                    >
                        {icon}
                    </motion.div>
                ) : null}
            </motion.div>
        );
    }
);
HighlightCard.displayName = "HighlightCard";

export { HighlightCard };
