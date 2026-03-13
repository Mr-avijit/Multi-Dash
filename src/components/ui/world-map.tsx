import React, { useRef, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import DottedMap from "dotted-map"; // force vite hmr
import { Plus, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

interface MapProps {
    dots?: Array<{
        start: { lat: number; lng: number; label?: string; flag?: string };
        end: { lat: number; lng: number; label?: string; flag?: string };
    }>;
    lineColor?: string;
}

export function WorldMap({
    dots = [],
    lineColor = "#0ea5e9",
}: MapProps) {
    const svgRef = useRef<SVGSVGElement>(null);
    const map = new DottedMap({ height: 100, grid: "diagonal" });

    // Track dark mode for map color rebuilds
    const [isDark, setIsDark] = useState(false);
    const [hoveredDot, setHoveredDot] = useState<{ x: number, y: number, label: string, flag?: string } | null>(null);

    // Zoom and Pan states
    const [scale, setScale] = useState(1);

    const handleZoomIn = () => setScale(s => Math.min(s + 0.8, 4));
    const handleZoomOut = () => setScale(s => Math.max(s - 0.8, 1));

    useEffect(() => {
        const isDarkMode = document.documentElement.classList.contains('dark');
        setIsDark(isDarkMode);

        // Optional: Add a mutation observer if dark mode toggles frequently
        const observer = new MutationObserver(() => {
            setIsDark(document.documentElement.classList.contains('dark'));
        });
        observer.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] });
        return () => observer.disconnect();
    }, []);

    const svgMap = map.getSVG({
        radius: 0.22,
        color: isDark ? "#FFFFFF40" : "#00000040",
        shape: "circle",
        backgroundColor: "transparent",
    });

    const projectPoint = (lat: number, lng: number) => {
        const x = (lng + 180) * (800 / 360);
        const y = (90 - lat) * (400 / 180);
        return { x, y };
    };

    const createCurvedPath = (
        start: { x: number; y: number },
        end: { x: number; y: number }
    ) => {
        const midX = (start.x + end.x) / 2;
        const midY = Math.min(start.y, end.y) - 50;
        return `M ${start.x} ${start.y} Q ${midX} ${midY} ${end.x} ${end.y}`;
    };

    return (
        <div className="w-full aspect-[2/1] dark:bg-transparent bg-transparent rounded-[1.5rem] relative font-sans overflow-hidden group/map">

            {/* Zoom Controls */}
            <div className="absolute top-4 right-4 z-40 flex flex-col gap-2 bg-white/90 dark:bg-neutral-900/90 backdrop-blur-md p-1.5 rounded-xl border border-slate-200 dark:border-neutral-800 shadow-xl opacity-0 group-hover/map:opacity-100 transition-opacity duration-300">
                <button
                    onClick={handleZoomIn}
                    className="p-1.5 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 transition-colors"
                    title="Zoom In"
                >
                    <Plus size={16} />
                </button>
                <div className="mx-1 h-px bg-slate-200 dark:bg-neutral-800"></div>
                <button
                    onClick={handleZoomOut}
                    className="p-1.5 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-neutral-800 text-slate-700 dark:text-slate-300 transition-colors"
                    title="Zoom Out"
                >
                    <Minus size={16} />
                </button>
            </div>

            <motion.div
                className={cn("w-full h-full relative", scale > 1 ? "cursor-grab active:cursor-grabbing" : "")}
                drag={scale > 1}
                dragConstraints={{ left: -200 * (scale - 1), right: 200 * (scale - 1), top: -100 * (scale - 1), bottom: 100 * (scale - 1) }}
                animate={{ scale }}
                transition={{ type: "spring", stiffness: 200, damping: 25 }}
            >
                <img
                    src={`data:image/svg+xml;utf8,${encodeURIComponent(svgMap)}`}
                    className="h-full w-full opacity-60 dark:opacity-40 [mask-image:linear-gradient(to_bottom,transparent,white_10%,white_90%,transparent)] pointer-events-none select-none transition-opacity duration-500 group-hover/map:opacity-80"
                    alt="world map"
                    draggable={false}
                />

                <svg
                    ref={svgRef}
                    viewBox="0 0 800 400"
                    className="w-full h-full absolute inset-0 pointer-events-none select-none"
                >
                    {dots.map((dot, i) => {
                        const startPoint = projectPoint(dot.start.lat, dot.start.lng);
                        const endPoint = projectPoint(dot.end.lat, dot.end.lng);
                        return (
                            <g key={`path-group-${i}`}>
                                {/* Plain SVG path with native SMIL animation — no motion.path (React 19 ref issue) */}
                                <path
                                    key={`start-upper-${i}`}
                                    d={createCurvedPath(startPoint, endPoint)}
                                    fill="none"
                                    stroke="url(#path-gradient)"
                                    strokeWidth="2"
                                    strokeDasharray="1000"
                                    strokeDashoffset="1000"
                                >
                                    <animate
                                        attributeName="stroke-dashoffset"
                                        from="1000"
                                        to="0"
                                        dur="1.5s"
                                        begin={`${0.2 * i}s`}
                                        fill="freeze"
                                        calcMode="spline"
                                        keySplines="0.42 0 0.58 1"
                                    />
                                </path>
                            </g>
                        );
                    })}

                    <defs>
                        <linearGradient id="path-gradient" x1="0%" y1="0%" x2="100%" y2="0%">
                            <stop offset="0%" stopColor="white" stopOpacity="0" />
                            <stop offset="5%" stopColor={lineColor} stopOpacity="1" />
                            <stop offset="95%" stopColor={lineColor} stopOpacity="1" />
                            <stop offset="100%" stopColor="white" stopOpacity="0" />
                        </linearGradient>
                    </defs>

                    {dots.map((dot, i) => {
                        const startPt = projectPoint(dot.start.lat, dot.start.lng);
                        const endPt = projectPoint(dot.end.lat, dot.end.lng);

                        return (
                            <g key={`points-group-${i}`}>
                                <g key={`start-${i}`} className="pointer-events-auto cursor-pointer"
                                    onMouseEnter={() => dot.start.label && setHoveredDot({ ...startPt, label: dot.start.label, flag: dot.start.flag })}
                                    onMouseLeave={() => setHoveredDot(null)}
                                >
                                    <circle
                                        cx={startPt.x}
                                        cy={startPt.y}
                                        r="3"
                                        fill={lineColor}
                                        className="transition-all hover:r-5 hover:fill-orange-400"
                                    />
                                    <circle
                                        cx={startPt.x}
                                        cy={startPt.y}
                                        r="3"
                                        fill={lineColor}
                                        opacity="0.5"
                                    >
                                        <animate
                                            attributeName="r"
                                            from="3"
                                            to="10"
                                            dur="1.5s"
                                            begin="0s"
                                            repeatCount="indefinite"
                                        />
                                        <animate
                                            attributeName="opacity"
                                            from="0.5"
                                            to="0"
                                            dur="1.5s"
                                            begin="0s"
                                            repeatCount="indefinite"
                                        />
                                    </circle>
                                </g>
                                <g key={`end-${i}`} className="pointer-events-auto cursor-pointer"
                                    onMouseEnter={() => dot.end.label && setHoveredDot({ ...endPt, label: dot.end.label, flag: dot.end.flag })}
                                    onMouseLeave={() => setHoveredDot(null)}
                                >
                                    <circle
                                        cx={endPt.x}
                                        cy={endPt.y}
                                        r="3"
                                        fill={lineColor}
                                        className="transition-all hover:r-5 hover:fill-emerald-400"
                                    />
                                    <circle
                                        cx={endPt.x}
                                        cy={endPt.y}
                                        r="3"
                                        fill={lineColor}
                                        opacity="0.5"
                                    >
                                        <animate
                                            attributeName="r"
                                            from="3"
                                            to="12"
                                            dur="1.5s"
                                            begin="0s"
                                            repeatCount="indefinite"
                                        />
                                        <animate
                                            attributeName="opacity"
                                            from="0.8"
                                            to="0"
                                            dur="1.5s"
                                            begin="0s"
                                            repeatCount="indefinite"
                                        />
                                    </circle>
                                </g>
                            </g>
                        )
                    })}
                </svg>

                {/* Tooltip for points */}
                <AnimatePresence>
                    {hoveredDot && (
                        <motion.div
                            initial={{ opacity: 0, scale: 0.9, y: 10 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.9, y: 10 }}
                            style={{
                                position: 'absolute',
                                // Project internal SVG coords back to HTML percentages roughly so layout holds
                                left: `${(hoveredDot.x / 800) * 100}%`,
                                top: `${(hoveredDot.y / 400) * 100}%`,
                                transform: 'translate(-50%, -120%)'
                            }}
                            className="pointer-events-none z-50 px-3 py-1.5 bg-slate-900/90 dark:bg-white/90 text-white dark:text-slate-900 text-xs font-bold rounded-lg shadow-xl backdrop-blur-md whitespace-nowrap"
                        >
                            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-2 h-2 bg-slate-900/90 dark:bg-white/90 rotate-45"></div>
                            <div className="flex items-center gap-1.5">
                                {hoveredDot.flag && <span className="text-base leading-none block">{hoveredDot.flag}</span>}
                                <span>{hoveredDot.label}</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </motion.div>
        </div >
    );
}
