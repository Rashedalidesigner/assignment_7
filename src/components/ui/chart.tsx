
"use client";

import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  PieChart,
  Pie,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Cell,
} from "recharts";

type ChartSeries = {
  dataKey: string;
  label: string;
};

type ChartData = {
  chartType: "bar" | "line" | "pie" | "area";
  xKey?: string;
  nameKey?: string;
  valueKey?: string;
  series: ChartSeries[];
  data: Record<string, any>[];
};

type ChartProps = {
  content: ChartData;
  height?: number;
};

const COLORS = [
  "#2563eb",
  "#16a34a",
  "#eab308",
  "#9333ea",
  "#ea580c",
  "#0891b2",
];

export function Chart({
  content,
  height = 300,
}: ChartProps) {
  const { chartType, data, series } = content;

  if (!data || data.length === 0) {
    return (
      <div className="flex h-64 items-center justify-center rounded-lg bg-gray-50 text-sm text-gray-500">
        No chart data available.
      </div>
    );
  }

  const commonProps = {
    data,
    margin: {
      top: 10,
      right: 10,
      left: 0,
      bottom: 5,
    },
  };

  const xKey = content.xKey || "name";

  return (
    <div className="w-full">
      <ResponsiveContainer width="100%" height={height}>
        {chartType === "bar" ? (
          <BarChart {...commonProps}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />
            <Legend />

            {series.map((item, index) => (
              <Bar
                key={item.dataKey}
                dataKey={item.dataKey}
                name={item.label}
                fill={COLORS[index % COLORS.length]}
                radius={[5, 5, 0, 0]}
              />
            ))}
          </BarChart>
        ) : chartType === "line" ? (
          <LineChart {...commonProps}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />
            <Legend />

            {series.map((item, index) => (
              <Line
                key={item.dataKey}
                type="monotone"
                dataKey={item.dataKey}
                name={item.label}
                stroke={COLORS[index % COLORS.length]}
                strokeWidth={2.5}
                dot={{ r: 4 }}
                activeDot={{ r: 6 }}
              />
            ))}
          </LineChart>
        ) : chartType === "area" ? (
          <AreaChart {...commonProps}>
            <CartesianGrid
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey={xKey}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              allowDecimals={false}
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <Tooltip />
            <Legend />

            {series.map((item, index) => (
              <Area
                key={item.dataKey}
                type="monotone"
                dataKey={item.dataKey}
                name={item.label}
                stroke={COLORS[index % COLORS.length]}
                fill={COLORS[index % COLORS.length]}
                fillOpacity={0.15}
                strokeWidth={2}
              />
            ))}
          </AreaChart>
        ) : (
          <PieChart>
            <Tooltip />
            <Legend />

            <Pie
              data={data}
              dataKey={content.valueKey || series[0]?.dataKey || "value"}
              nameKey={content.nameKey || xKey}
              cx="50%"
              cy="50%"
              outerRadius={100}
              innerRadius={55}
              paddingAngle={3}
              label
            >
              {data.map((_, index) => (
                <Cell
                  key={index}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
          </PieChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
