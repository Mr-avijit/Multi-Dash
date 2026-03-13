"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent, ChartLegend, ChartLegendContent } from "@/components/ui/line-charts-6"

const chartData = [
  { month: "Jan", revenue: 18600, target: 15000 },
  { month: "Feb", revenue: 22000, target: 18000 },
  { month: "Mar", revenue: 28000, target: 22000 },
  { month: "Apr", revenue: 25000, target: 24000 },
  { month: "May", revenue: 32000, target: 28000 },
  { month: "Jun", revenue: 38000, target: 35000 },
  { month: "Jul", revenue: 35000, target: 35000 },
  { month: "Aug", revenue: 42000, target: 38000 },
  { month: "Sep", revenue: 45000, target: 42000 },
  { month: "Oct", revenue: 52000, target: 48000 },
  { month: "Nov", revenue: 58000, target: 55000 },
  { month: "Dec", revenue: 65000, target: 60000 },
]

const chartConfig = {
  revenue: {
    label: "Revenue",
    color: "#3b82f6", // blue-500
  },
  target: {
    label: "Target",
    color: "#e2e8f0", // slate-200
  },
} satisfies ChartConfig

export function AnalyticsBarChart() {
  return (
    <div className="w-full h-[350px]">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-neutral-800" />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) => value.slice(0, 3)}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <YAxis 
            tickLine={false}
            axisLine={false}
            tickFormatter={(value) => `$${value / 1000}k`}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <ChartTooltip content={<ChartTooltipContent indicator="dashed" />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="revenue" fill="var(--color-revenue)" radius={[4, 4, 0, 0]} maxBarSize={40} animationDuration={1500} />
          <Bar dataKey="target" fill="var(--color-target)" radius={[4, 4, 0, 0]} maxBarSize={40} className="dark:fill-neutral-700" animationDuration={1500} />
        </BarChart>
      </ChartContainer>
    </div>
  )
}
