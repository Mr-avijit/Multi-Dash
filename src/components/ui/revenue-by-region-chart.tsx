"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/line-charts-6"

const chartData = [
  { region: "North America", revenue: 450000, color: "#3b82f6" },
  { region: "Europe", revenue: 320000, color: "#8b5cf6" },
  { region: "Asia Pacific", revenue: 280000, color: "#10b981" },
  { region: "Latin America", revenue: 150000, color: "#f59e0b" },
  { region: "Middle East", revenue: 90000, color: "#ef4444" },
]

const chartConfig = {
  revenue: {
    label: "Revenue",
  },
} satisfies ChartConfig

export function RevenueByRegionChart() {
  return (
    <div className="w-full h-[300px]">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <BarChart accessibilityLayer data={chartData} layout="vertical" margin={{ left: 0, right: 20, top: 0, bottom: 0 }}>
          <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-neutral-800" />
          <XAxis type="number" hide />
          <YAxis
            dataKey="region"
            type="category"
            tickLine={false}
            axisLine={false}
            width={100}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <Bar dataKey="revenue" radius={[0, 4, 4, 0]} barSize={32}>
             {chartData.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} />
              ))}
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
