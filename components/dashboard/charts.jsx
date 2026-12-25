"use client";

import {
  Bar,
  BarChart,
  LabelList,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { formatMonth, formatShortMonth } from "@/lib/format";

const green = "#15803d"; // --primary
const amber = "#e0a100"; // a darker --accent, because light yellow is hard to see on white

const text = { fill: "#14251c", fontSize: 12 };
const mutedText = { fill: "#55655b", fontSize: 12 };
const tooltipStyle = { borderRadius: 12, borderColor: "#dde5da", fontSize: 13, color: "#14251c" };
const hoverStyle = { fill: "#eef3e9" };

// 12500 becomes 12.5K, so the numbers above the bars fit on a phone.
// The tooltip shows the exact value. Numbers below 1000 stay exact.
const compact = new Intl.NumberFormat("en", { notation: "compact", maximumFractionDigits: 1 });
const shortNumber = (value) => (value < 1000 ? String(value) : compact.format(value));

// Recharts writes no label on a bar without any size. This gives a 0 a size that nobody
// can see, so its label "0" is shown, and a very small value at least 2 pixels.
const getMinSize = (value) => (value === 0 ? 0.01 : 2);

// One standing bar for each month.
// data: [{ month: "2026-12", weight: 15.3 }], dataKey: "weight"
// name and format are for the tooltip: "Collected: 15.3 kg". prefix is for the short label: "৳"
export function MonthChart({ data, dataKey, name, format, prefix = "" }) {
  return (
    <ResponsiveContainer width="100%" height={240}>
      <BarChart data={data} margin={{ top: 24, right: 4, bottom: 0, left: 4 }}>
        <XAxis
          dataKey="month"
          tickFormatter={formatShortMonth}
          tick={mutedText}
          tickLine={false}
          axisLine={{ stroke: "#dde5da" }}
          interval={0}
        />
        <Tooltip
          labelFormatter={formatMonth}
          formatter={(value) => format(value)}
          contentStyle={tooltipStyle}
          itemStyle={{ color: "#14251c" }}
          cursor={hoverStyle}
        />
        <Bar dataKey={dataKey} name={name} fill={green} maxBarSize={36} minPointSize={getMinSize} radius={[4, 4, 0, 0]}>
          <LabelList
            dataKey={dataKey}
            position="top"
            formatter={(value) => `${prefix}${shortNumber(value)}`}
            {...text}
          />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// The chart grows with the number of rows, so the bars never become too thin
const getHeight = (rows) => rows * 44 + 16;

// One lying bar for each row, with room for long names on the left.
// data: [{ name: "Plastic", weight: 15.3 }]
export function RowChart({ data, dataKey, name, format }) {
  return (
    <ResponsiveContainer width="100%" height={getHeight(data.length)}>
      <BarChart layout="vertical" data={data} margin={{ top: 8, right: 72, bottom: 8, left: 0 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="name"
          width={112}
          tick={text}
          tickLine={false}
          axisLine={{ stroke: "#dde5da" }}
          interval={0}
        />
        <Tooltip
          formatter={(value) => format(value)}
          contentStyle={tooltipStyle}
          itemStyle={{ color: "#14251c" }}
          cursor={hoverStyle}
        />
        <Bar dataKey={dataKey} name={name} fill={green} maxBarSize={20} minPointSize={getMinSize} radius={[0, 4, 4, 0]}>
          <LabelList dataKey={dataKey} position="right" formatter={format} {...text} />
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  );
}

// One bar for each row, split into recyclable and non-recyclable weight.
// The same stackId puts the two parts in one bar.
export function RecyclingChart({ data, format }) {
  return (
    <ResponsiveContainer width="100%" height={getHeight(data.length) + 32}>
      <BarChart layout="vertical" data={data} margin={{ top: 8, right: 8, bottom: 8, left: 0 }}>
        <XAxis type="number" hide />
        <YAxis
          type="category"
          dataKey="name"
          width={112}
          tick={text}
          tickLine={false}
          axisLine={{ stroke: "#dde5da" }}
          interval={0}
        />
        <Tooltip
          formatter={(value) => format(value)}
          contentStyle={tooltipStyle}
          itemStyle={{ color: "#14251c" }}
          cursor={hoverStyle}
        />
        <Legend
          verticalAlign="top"
          align="left"
          height={32}
          iconSize={10}
          itemSorter={null}
          formatter={(label) => <span className="text-xs text-foreground">{label}</span>}
        />
        {/* The white line is the small gap between the two parts */}
        <Bar dataKey="recyclable" name="Recyclable" stackId="weight" fill={green} stroke="#ffffff" maxBarSize={20} />
        <Bar dataKey="nonRecyclable" name="Non-recyclable" stackId="weight" fill={amber} stroke="#ffffff" maxBarSize={20} />
      </BarChart>
    </ResponsiveContainer>
  );
}
