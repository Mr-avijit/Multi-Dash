"use client"

import { Bar, BarChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LabelList } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/line-charts-6"

const chartData = [
  { country: "USA", visitors: 45000, color: "#3b82f6" },
  { country: "India", visitors: 32000, color: "#8b5cf6" },
  { country: "Germany", visitors: 28000, color: "#10b981" },
  { country: "UK", visitors: 24000, color: "#f59e0b" },
  { country: "France", visitors: 18000, color: "#ef4444" },
  { country: "Canada", visitors: 15000, color: "#06b6d4" },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
} satisfies ChartConfig

export function TrafficGeoChart() {
  return (
    <div className="w-full h-[350px]">
      <ChartContainer config={chartConfig} className="h-full w-full">
        <BarChart
          accessibilityLayer
          data={chartData}
          layout="vertical"
          margin={{
            left: 30,
            right: 30,
            top: 10,
            bottom: 10,
          }}
        >
          <CartesianGrid horizontal={false} strokeDasharray="3 3" stroke="#e5e7eb" className="dark:stroke-neutral-800" />
          <XAxis type="number" hide />
          <YAxis
            dataKey="country"
            type="category"
            tickLine={false}
            axisLine={false}
            width={80}
            className="text-xs font-medium text-slate-500 dark:text-slate-400"
          />
          <ChartTooltip cursor={false} content={<ChartTooltipContent hideLabel />} />
          <Bar dataKey="visitors" radius={4} barSize={32}>
            {chartData.map((entry, index) => (
               <Cell key={`cell-${index}`} fill={entry.color} />
             ))}
             <LabelList
                dataKey="visitors"
                position="right"
                offset={8}
                className="fill-slate-600 dark:fill-slate-300 text-xs font-medium"
                formatter={(value: number) => value.toLocaleString()}
              />
          </Bar>
        </BarChart>
      </ChartContainer>
    </div>
  )
}
