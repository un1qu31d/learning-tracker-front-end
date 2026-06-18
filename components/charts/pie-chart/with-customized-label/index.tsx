"use client";

import { Legend, Pie, PieChart, PieLabelRenderProps } from "recharts";

const RADIAN = Math.PI / 180;

const renderCustomizedLabel = ({
  cx,
  cy,
  midAngle,
  innerRadius,
  outerRadius,
  percent,
}: PieLabelRenderProps) => {
  if (cx == null || cy == null || innerRadius == null || outerRadius == null) {
    return null;
  }
  const radius = innerRadius + (outerRadius - innerRadius) * 0.5;
  const ncx = Number(cx);
  const x = ncx + radius * Math.cos(-(midAngle ?? 0) * RADIAN);
  const ncy = Number(cy);
  const y = ncy + radius * Math.sin(-(midAngle ?? 0) * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill="white"
      textAnchor={x > ncx ? "start" : "end"}
      dominantBaseline="central"
    >
      {`${((percent ?? 1) * 100).toFixed(0)}%`}
    </text>
  );
};

export default function PieChartWithCustomizedLabel({
  data,
  isAnimationActive = true,
  hideLabel = false,
  hideLegend = false,
}: {
  data: {
    name: string;
    value: number;
    fill: string;
  }[];
  isAnimationActive?: boolean;
  hideLabel?: boolean;
  hideLegend?: boolean;
}) {
  return (
    <PieChart
      style={{
        width: "100%",
        aspectRatio: 1,
      }}
      responsive
    >
      <Pie
        data={data}
        labelLine={false}
        label={hideLabel ? false : renderCustomizedLabel}
        dataKey="value"
        isAnimationActive={isAnimationActive}
      />
      {!hideLegend && <Legend />}
    </PieChart>
  );
}
