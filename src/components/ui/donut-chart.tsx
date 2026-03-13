"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export interface DonutChartSegment {
  value: number;
  color: string;
  label: string;
  [key: string]: any;
}

interface DonutChartProps extends React.HTMLAttributes<HTMLDivElement> {
  data: DonutChartSegment[];
  totalValue?: number;
  size?: number;
  strokeWidth?: number;
  animationDuration?: number;
  animationDelayPerSegment?: number;
  highlightOnHover?: boolean;
  centerContent?: React.ReactNode;
  onSegmentHover?: (segment: DonutChartSegment | null) => void;
}

// Plain functional component — no forwardRef, no Framer Motion SVG elements
// (React 19 + Framer Motion v12 break when motion.* wraps SVG elements)
function DonutChart({
  data,
  totalValue: propTotalValue,
  size = 200,
  strokeWidth = 20,
  animationDuration,
  animationDelayPerSegment,
  highlightOnHover = true,
  centerContent,
  onSegmentHover,
  className,
  ...props
}: DonutChartProps) {
  const [hoveredSegment, setHoveredSegment] =
    React.useState<DonutChartSegment | null>(null);

  const totalValue = React.useMemo(
    () => propTotalValue || data.reduce((sum, seg) => sum + seg.value, 0),
    [data, propTotalValue]
  );

  const radius = size / 2 - strokeWidth / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercentage = 0;

  React.useEffect(() => {
    onSegmentHover?.(hoveredSegment);
  }, [hoveredSegment, onSegmentHover]);

  return (
    <div
      className={cn("relative flex items-center justify-center", className)}
      style={{ width: size, height: size }}
      onMouseLeave={() => setHoveredSegment(null)}
      {...props}
    >
      <svg
        width={size}
        height={size}
        viewBox={`0 0 ${size} ${size}`}
        className="overflow-visible -rotate-90"
      >
        {/* Background ring */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="transparent"
          stroke="hsl(var(--border) / 0.5)"
          strokeWidth={strokeWidth}
        />

        {/* Data segments — plain <circle> with CSS transitions */}
        {data.map((segment, index) => {
          if (segment.value === 0) return null;

          const percentage =
            totalValue === 0 ? 0 : (segment.value / totalValue) * 100;

          const strokeDasharray = `${(percentage / 100) * circumference} ${circumference}`;
          const strokeDashoffset = (cumulativePercentage / 100) * circumference;
          const isActive = hoveredSegment?.label === segment.label;

          cumulativePercentage += percentage;

          return (
            <circle
              key={segment.label || index}
              cx={size / 2}
              cy={size / 2}
              r={radius}
              fill="transparent"
              stroke={segment.color}
              strokeWidth={strokeWidth}
              strokeDasharray={strokeDasharray}
              strokeDashoffset={-strokeDashoffset}
              strokeLinecap="round"
              className={cn(
                "origin-center transition-all duration-200",
                highlightOnHover && "cursor-pointer"
              )}
              style={{
                filter: isActive
                  ? `drop-shadow(0px 0px 6px ${segment.color}) brightness(1.1)`
                  : "none",
                transform: isActive ? "scale(1.03)" : "scale(1)",
                opacity: 1,
              }}
              onMouseEnter={() => setHoveredSegment(segment)}
            />
          );
        })}
      </svg>

      {/* Center Content */}
      {centerContent && (
        <div
          className="absolute flex flex-col items-center justify-center pointer-events-none"
          style={{
            width: size - strokeWidth * 2.5,
            height: size - strokeWidth * 2.5,
          }}
        >
          {centerContent}
        </div>
      )}
    </div>
  );
}

DonutChart.displayName = "DonutChart";

export { DonutChart };
