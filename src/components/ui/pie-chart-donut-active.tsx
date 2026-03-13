"use client"

import * as React from "react"
import { Label, Pie, PieChart, Sector } from "recharts"
import { PieSectorDataItem } from "recharts/types/polar/Pie"

import {
  Card,
  CardContent,
  CardHeader,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/line-charts-6"

const categoryData = [
  { category: "Electronics", sales: 45, fill: "var(--color-electronics)" },
  { category: "Fashion", sales: 32, fill: "var(--color-fashion)" },
  { category: "Home", sales: 15, fill: "var(--color-home)" },
  { category: "Beauty", sales: 8, fill: "var(--color-beauty)" },
]

const chartConfig = {
  sales: {
    label: "Sales",
  },
  electronics: {
    label: "Electronics",
    color: "#3b82f6", // blue-500
  },
  fashion: {
    label: "Fashion",
    color: "#ec4899", // pink-500
  },
  home: {
    label: "Home",
    color: "#14b8a6", // teal-500
  },
  beauty: {
    label: "Beauty",
    color: "#f97316", // orange-500
  },
} satisfies ChartConfig

export function PieChartDonutActive() {
  const [activeIndex, setActiveIndex] = React.useState(0)

  const onPieEnter = (_: any, index: number) => {
    setActiveIndex(index)
  }

  return (
    <Card className="flex flex-col border-0 shadow-none bg-transparent w-full h-full">
      <CardHeader className="items-center pb-0 p-0">
      </CardHeader>
      <CardContent className="flex-1 pb-0 p-0 min-h-0">
        <ChartContainer
          config={chartConfig}
          className="mx-auto aspect-square h-full max-h-none"
        >
          <PieChart>
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Pie
              data={categoryData}
              dataKey="sales"
              nameKey="category"
              innerRadius={60}
              strokeWidth={5}
              activeIndex={activeIndex}
              activeShape={({
                outerRadius = 0,
                ...props
              }: PieSectorDataItem) => (
                <Sector {...props} outerRadius={outerRadius + 10} />
              )}
              onMouseEnter={onPieEnter}
              {...({} as any)}
            >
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
                            className="fill-slate-900 dark:fill-white text-3xl font-bold"
                          >
                            {categoryData[activeIndex].sales.toLocaleString()}%
                          </tspan>
                          <tspan
                            x={viewBox.cx}
                            y={(viewBox.cy || 0) + 24}
                            className="fill-slate-500 dark:fill-slate-400 text-xs"
                          >
                            {categoryData[activeIndex].category}
                          </tspan>
                        </text>
                      )
                    }
                  }}
                />
            </Pie>
          </PieChart>
        </ChartContainer>
      </CardContent>
    </Card>
  )
}
