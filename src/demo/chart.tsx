import {
  ChartContainer,
  ChartLegend,
  ChartLegendContent,
  ChartTooltip,
  ChartTooltipContent,
  Page,
  VStack,
} from "@/lib/main";
import type { ChartConfig } from "@/lib/main";
import { Bar, BarChart, CartesianGrid, Line, LineChart, XAxis } from "recharts";

const chartData = [
  { month: "January", desktop: 186, mobile: 80 },
  { month: "February", desktop: 305, mobile: 200 },
  { month: "March", desktop: 237, mobile: 120 },
  { month: "April", desktop: 73, mobile: 190 },
  { month: "May", desktop: 209, mobile: 130 },
  { month: "June", desktop: 214, mobile: 140 },
];

const chartConfig = {
  desktop: {
    label: "Desktop",
  },
  mobile: {
    label: "Mobile",
  },
} satisfies ChartConfig;

export default function ChartDemo() {
  return (
    <Page.Block width="3xl" gutters>
      <h2>Chart</h2>
      <VStack gap={8}>
      <VStack gap={3}>
        <h3>Bar</h3>
      <ChartContainer config={chartConfig}>
        <BarChart accessibilityLayer data={chartData}>
          <CartesianGrid vertical={false} />
          <XAxis
            dataKey="month"
            tickLine={false}
            tickMargin={10}
            axisLine={false}
            tickFormatter={(value) =>
              typeof value === "string" ? value.slice(0, 3) : value
            }
          />
          <ChartTooltip content={<ChartTooltipContent />} />
          <ChartLegend content={<ChartLegendContent />} />
          <Bar dataKey="desktop" fill="var(--kf-color-blue-600)" radius={4} />
          <Bar dataKey="mobile" fill="var(--kf-color-red-700)" radius={4} />
        </BarChart>
      </ChartContainer>
      </VStack>
      <VStack gap={3}>
        <h3>Line</h3>
        <ChartContainer config={chartConfig}>
          <LineChart accessibilityLayer data={chartData}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="month"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
              tickFormatter={(value) =>
                typeof value === "string" ? value.slice(0, 3) : value
              }
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="desktop"
              stroke="var(--kf-color-blue-600)"
              strokeWidth={2}
              dot={false}
            />
            <Line
              dataKey="mobile"
              stroke="var(--kf-color-red-700)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </VStack>
      </VStack>
    </Page.Block>
  );
}
