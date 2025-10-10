import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LabelList,
} from "recharts";

const RatingsChart = ({ ratings }) => {
  const chartData = ratings
    .map((r) => ({
      name: r.name,
      count: r.count,
    }))
    .reverse();

  return (
    <ResponsiveContainer width="100.5%" height={300}>
      <BarChart layout="vertical" data={chartData}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis type="number" />
        <YAxis dataKey="name" type="category" />
        <Tooltip />
        <Bar dataKey="count" fill="#FF9900">
          <LabelList dataKey="count" position="right" />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
};

export default RatingsChart;
