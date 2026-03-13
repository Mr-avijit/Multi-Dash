"use client"

import { Pie, PieChart, Cell, Tooltip, Legend } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/line-charts-6"

const chartData = [
  { type: "Order", count: 45, fill: "#3b82f6" },
  { type: "Security", count: 12, fill: "#ef4444" },
  { type: "System", count: 25, fill: "#10b981" },
  { type: "Product", count: 30, fill: "#f59e0b" },
  { type: "User", count: 15, fill: "#8b5cf6" },
]

const chartConfig = {
  count: { label: "Count" },
  Order: { label: "Order", color: "#3b82f6" },
  Security: { label: "Security", color: "#ef4444" },
  System: { label: "System", color: "#10b981" },
  Product: { label: "Product", color: "#f59e0b" },
  User: { label: "User", color: "#8b5cf6" },
} satisfies ChartConfig

export function ActivityDistributionChart() {
  return (
    <div className="w-full h-[250px] flex items-center justify-center">
      <ChartContainer config={chartConfig} className="h-full aspect-square">
        <PieChart>
          <ChartTooltip content={<ChartTooltipContent hideLabel />} />
          <Pie 
            data={chartData} 
            dataKey="count" 
            nameKey="type" 
            innerRadius={60} 
            outerRadius={80} 
            paddingAngle={5}
            stroke="none"
            cornerRadius={6}
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={entry.fill} />
            ))}
          </Pie>
          <Legend 
            verticalAlign="bottom" 
            height={36} 
            iconType="circle"
            formatter={(value) => <span className="text-xs font-medium text-slate-600 dark:text-slate-300 ml-1">{value}</span>}
          />
        </PieChart>
      </ChartContainer>
    </div>
  )
}
