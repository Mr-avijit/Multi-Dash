"use client"

import { Area, AreaChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/line-charts-6"

const chartData = [
  { month: "Jan", revenue: 45000, profit: 28000 },
  { month: "Feb", revenue: 52000, profit: 32000 },
  { month: "Mar", revenue: 48000, profit: 29000 },
  { month: "Apr", revenue: 61000, profit: 38000 },
  { month: "May", revenue: 55000, profit: 34000 },
  { month: "Jun", revenue: 67000, profit: 42000 },
  { month: "Jul", revenue: 72000, profit: 46000 },
  { month: "Aug", revenue: 69000, profit: 44000 },
  { month: "Sep", revenue: 78000, profit: 51000 },
  { month: "Oct", revenue: 85000, profit: 56000 },
  { month: "Nov", revenue: 92000, profit: 61000 },
  { month: "Dec", revenue: 105000, profit: 72000 },
]

const chartConfig = {
  revenue: {
    label: "Total Revenue",
    color: "#3b82f6", // blue-500
  },
  profit: {
    label: "Net Profit",
    color: "#10b981", // emerald-500
  },
} satisfies ChartConfig

export function RevenueAreaChart() {
  return (
    <div className="w-full h-[350px]">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <AreaChart accessibilityLayer data={chartData} margin={{ left: 0, right: 0, top: 10, bottom: 0 }}>
          <defs>
            <linearGradient id="fillRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-revenue)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-revenue)" stopOpacity={0} />
            </linearGradient>
            <linearGradient id="fillProfit" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="var(--color-profit)" stopOpacity={0.3} />
              <stop offset="95%" stopColor="var(--color-profit)" stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-neutral-800" />
          <XAxis
            dataKey="month"
            tickLine={false}
            axisLine={false}
            tickMargin={10}
            tickFormatter={(value) => value.slice(0, 3)}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <YAxis
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <ChartTooltip content={<ChartTooltipContent indicator="dot" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Area
            dataKey="revenue"
            type="monotone"
            fill="url(#fillRevenue)"
            stroke="var(--color-revenue)"
            strokeWidth={2}
            stackId="1"
          />
          <Area
            dataKey="profit"
            type="monotone"
            fill="url(#fillProfit)"
            stroke="var(--color-profit)"
            strokeWidth={2}
            stackId="2"
          />
        </AreaChart>
      </ChartContainer>
    </div>
  )
}
