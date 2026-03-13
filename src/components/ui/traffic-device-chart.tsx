"use client"

import { Label, PolarGrid, PolarRadiusAxis, RadialBar, RadialBarChart } from "recharts"
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/line-charts-6"

const chartData = [
  { device: "mobile", visitors: 12400, fill: "#3b82f6" },
  { device: "desktop", visitors: 8500, fill: "#8b5cf6" },
  { device: "tablet", visitors: 3200, fill: "#10b981" },
]

const chartConfig = {
  visitors: {
    label: "Visitors",
  },
  mobile: {
    label: "Mobile",
    color: "#3b82f6",
  },
  desktop: {
    label: "Desktop",
    color: "#8b5cf6",
  },
  tablet: {
    label: "Tablet",
    color: "#10b981",
  },
} satisfies ChartConfig

export function TrafficDeviceChart() {
  const totalVisitors = chartData.reduce((acc, curr) => acc + curr.visitors, 0)

  return (
    <div className="w-full h-[300px] flex items-center justify-center">
      <ChartContainer config={chartConfig} className="mx-auto aspect-square max-h-[250px] w-full">
        <RadialBarChart data={chartData} endAngle={250} innerRadius={80} outerRadius={110}>
          <PolarGrid
            gridType="circle"
            radialLines={false}
            stroke="none"
            className="first:fill-muted last:fill-background"
            polarRadius={[86, 74]}
          />
          <RadialBar dataKey="visitors" background cornerRadius={10} />
          <PolarRadiusAxis tick={false} tickLine={false} axisLine={false}>
            <Label
              content={({ viewBox }) => {
                if (viewBox && "cx" in viewBox && "cy" in viewBox) {
                  return (
                    <text
                      x={viewBox.cx}
                      y={viewBox.cy}
                      textAnchor="middle"
                      dominantBaseline="middle"
                    >
                      <tspan
                        x={viewBox.cx}
                        y={viewBox.cy}
                        className="fill-foreground text-3xl font-bold"
                      >
                        {totalVisitors.toLocaleString()}
                      </tspan>
                      <tspan
                        x={viewBox.cx}
                        y={(viewBox.cy || 0) + 24}
                        className="fill-muted-foreground"
                      >
                        Visitors
                      </tspan>
                    </text>
                  )
                }
              }}
            />
          </PolarRadiusAxis>
        </RadialBarChart>
      </ChartContainer>
    </div>
  )
}
