"use client";

import React, { useState } from "react";
import { DonutChart } from "@/components/ui/donut-chart";
import { motion, AnimatePresence } from "motion/react";
import { cn } from "@/lib/utils";

const revenueSourceData = [
  { value: 40, color: "#3b82f6", label: "Direct Sales" },
  { value: 25, color: "#8b5cf6", label: "Social Media" },
  { value: 20, color: "#10b981", label: "Email Marketing" },
  { value: 15, color: "#f59e0b", label: "Referral" },
];

const totalValue = revenueSourceData.reduce((sum, d) => sum + d.value, 0);

export function RevenueSourceChart() {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null);

  // Find the currently hovered segment data
  const activeSegment = revenueSourceData.find(
    (segment) => segment.label === hoveredSegment
  );
  
  // Determine total value (either hovered or overall)
  const displayValue = activeSegment?.value ?? totalValue;
  const displayLabel = activeSegment?.label ?? "Total Revenue";
  const displayPercentage =
    activeSegment ? (activeSegment.value / totalValue) * 100 : 100;

  return (
    <div className="w-full h-full flex flex-col items-center justify-center">
      <div className="relative flex items-center justify-center">
        <DonutChart
          data={revenueSourceData}
          size={220}
          strokeWidth={20}
          animationDuration={1.2}
          animationDelayPerSegment={0.05}
          highlightOnHover={true}
          onSegmentHover={(segment) => setHoveredSegment(segment?.label ?? null)}
          centerContent={
            <AnimatePresence mode="wait">
              <motion.div
                key={displayLabel} // Key changes to trigger animation
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.2, ease: "circOut" }}
                className="flex flex-col items-center justify-center text-center"
              >
                <p className="text-slate-500 dark:text-slate-400 text-sm font-medium truncate max-w-[150px]">
                  {displayLabel}
                </p>
                <p className="text-3xl font-bold text-slate-900 dark:text-white">
                  {displayValue}%
                </p>
              </motion.div>
            </AnimatePresence>
          }
        />
      </div>

      <div className="flex flex-wrap justify-center gap-4 mt-6 w-full">
        {revenueSourceData.map((segment, index) => (
          <motion.div
            key={segment.label}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 + index * 0.1, duration: 0.4 }}
            className={cn(
              "flex items-center gap-2 px-2 py-1 rounded-md transition-all duration-200 cursor-pointer",
              hoveredSegment === segment.label && "bg-slate-100 dark:bg-neutral-800"
            )}
            onMouseEnter={() => setHoveredSegment(segment.label)}
            onMouseLeave={() => setHoveredSegment(null)}
          >
            <span
              className="h-3 w-3 rounded-full"
              style={{ backgroundColor: segment.color }}
            ></span>
            <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
              {segment.label}
            </span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
