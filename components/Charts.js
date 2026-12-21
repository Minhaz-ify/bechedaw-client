"use client";
import { Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = ["#0b7a6b", "#f2a516", "#2b7de9", "#d64545", "#1c2b2d", "#8b5cf6"];

export const Panel = ({ title, children }) => (
  <div className="bg-base-100 rounded-box border border-base-300 p-5">
    <h3 className="font-bold text-secondary mb-4">{title}</h3>
    <div className="h-64">{children}</div>
  </div>
);

export const TrendChart = ({ title, data, lines }) => (
  <Panel title={title}>
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e7e3d8" />
        <XAxis dataKey="month" fontSize={12} />
        <YAxis fontSize={12} allowDecimals={false} />
        <Tooltip />
        <Legend />
        {lines.map((l, i) => <Line key={l} type="monotone" dataKey={l} stroke={COLORS[i]} strokeWidth={2} dot={false} />)}
      </LineChart>
    </ResponsiveContainer>
  </Panel>
);

export const BarsChart = ({ title, data, x = "name", y = "count" }) => (
  <Panel title={title}>
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={data}>
        <CartesianGrid strokeDasharray="3 3" stroke="#e7e3d8" />
        <XAxis dataKey={x} fontSize={12} />
        <YAxis fontSize={12} allowDecimals={false} />
        <Tooltip />
        <Bar dataKey={y} fill="#0b7a6b" radius={[6, 6, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  </Panel>
);

export const PieStat = ({ title, data }) => (
  <Panel title={title}>
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={data} dataKey="value" nameKey="name" innerRadius={50} outerRadius={85} paddingAngle={3}>
          {data?.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  </Panel>
);
