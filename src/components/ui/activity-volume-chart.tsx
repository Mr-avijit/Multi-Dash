"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/line-charts-6"

const chartData = [
  { time: "00:00", events: 12 },
  { time: "02:00", events: 8 },
  { time: "04:00", events: 5 },
  { time: "06:00", events: 15 },
  { time: "08:00", events: 35 },
  { time: "10:00", events: 65 },
  { time: "12:00", events: 85 },
  { time: "14:00", events: 95 },
  { time: "16:00", events: 120 },
  { time: "18:00", events: 90 },
  { time: "20:00", events: 65 },
  { time: "22:00", events: 40 },
]

const chartConfig = {
  events: {
    label: "Events",
    color: "#6366f1", // indigo-500
  },
} satisfies ChartConfig

export function ActivityVolumeChart() {
  return (
    <div className="w-full h-[250px]">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <BarChart accessibilityLayer data={chartData} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
          <defs>
            <linearGradient id="eventBarGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#6366f1" stopOpacity={1} />
              <stop offset="100%" stopColor="#8b5cf6" stopOpacity={1} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-neutral-800" />
          <XAxis
            dataKey="time"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <ChartTooltip cursor={{ fill: 'transparent' }} content={<ChartTooltipContent indicator="dot" />} />
          <Bar dataKey="events" fill="url(#eventBarGradient)" radius={[4, 4, 0, 0]} barSize={24} animationDuration={1500} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
