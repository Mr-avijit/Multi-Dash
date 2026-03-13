"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/line-charts-6"

const chartData = [
  { date: "2024-01-01", visitors: 2400, pageviews: 4000 },
  { date: "2024-01-02", visitors: 1398, pageviews: 3000 },
  { date: "2024-01-03", visitors: 9800, pageviews: 20000 },
  { date: "2024-01-04", visitors: 3908, pageviews: 2780 },
  { date: "2024-01-05", visitors: 4800, pageviews: 1890 },
  { date: "2024-01-06", visitors: 3800, pageviews: 2390 },
  { date: "2024-01-07", visitors: 4300, pageviews: 3490 },
  { date: "2024-01-08", visitors: 5400, pageviews: 6000 },
  { date: "2024-01-09", visitors: 6398, pageviews: 7000 },
  { date: "2024-01-10", visitors: 9800, pageviews: 12000 },
  { date: "2024-01-11", visitors: 7908, pageviews: 9780 },
  { date: "2024-01-12", visitors: 8800, pageviews: 10890 },
  { date: "2024-01-13", visitors: 9800, pageviews: 11390 },
  { date: "2024-01-14", visitors: 10300, pageviews: 12490 },
]

const chartConfig = {
  visitors: {
    label: "Unique Visitors",
    color: "#6366f1", // indigo-500
  },
  pageviews: {
    label: "Page Views",
    color: "#8b5cf6", // violet-500
  },
} satisfies ChartConfig

export function TrafficOverviewChart() {
  return (
    <div className="w-full h-[350px]">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <AreaChart accessibilityLayer data={chartData} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="fillVisitors" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-visitors)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-visitors)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="fillPageviews" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-pageviews)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-pageviews)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-neutral-800" />
          <XAxis
            dataKey="date"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => {
              const date = new Date(value)
              return date.toLocaleDateString("en-US", { month: "short", day: "numeric" })
            }}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `${value / 1000}k`}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Area
            dataKey="pageviews"
            type="monotone"
            fill="url(#fillPageviews)"
            stroke="var(--color-pageviews)"
            strokeWidth={2}
            stackId="1"
          />
          <Area
            dataKey="visitors"
            type="monotone"
            fill="url(#fillVisitors)"
            stroke="var(--color-visitors)"
            strokeWidth={2}
            stackId="2"
          />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
