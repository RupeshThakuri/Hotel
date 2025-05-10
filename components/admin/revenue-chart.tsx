"use client"

import { Bar, BarChart, CartesianGrid, Legend, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts"

const data = [
  {
    name: "Jan",
    roomRevenue: 4000,
    foodRevenue: 2400,
    spaRevenue: 1200,
  },
  {
    name: "Feb",
    roomRevenue: 4200,
    foodRevenue: 2800,
    spaRevenue: 1300,
  },
  {
    name: "Mar",
    roomRevenue: 5800,
    foodRevenue: 3200,
    spaRevenue: 1700,
  },
  {
    name: "Apr",
    roomRevenue: 6200,
    foodRevenue: 3800,
    spaRevenue: 2000,
  },
  {
    name: "May",
    roomRevenue: 7000,
    foodRevenue: 4000,
    spaRevenue: 2200,
  },
  {
    name: "Jun",
    roomRevenue: 8200,
    foodRevenue: 4800,
    spaRevenue: 2500,
  },
  {
    name: "Jul",
    roomRevenue: 9000,
    foodRevenue: 5200,
    spaRevenue: 2800,
  },
  {
    name: "Aug",
    roomRevenue: 8800,
    foodRevenue: 5000,
    spaRevenue: 2600,
  },
  {
    name: "Sep",
    roomRevenue: 7500,
    foodRevenue: 4500,
    spaRevenue: 2300,
  },
  {
    name: "Oct",
    roomRevenue: 6800,
    foodRevenue: 4200,
    spaRevenue: 2100,
  },
  {
    name: "Nov",
    roomRevenue: 6000,
    foodRevenue: 3800,
    spaRevenue: 1900,
  },
  {
    name: "Dec",
    roomRevenue: 7200,
    foodRevenue: 4600,
    spaRevenue: 2400,
  },
]

export function RevenueChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" />
          <YAxis tickFormatter={(value) => `$${value}`} width={80} />
          <Tooltip
            formatter={(value) => [`$${value}`, null]}
            contentStyle={{
              borderRadius: "8px",
              border: "1px solid #e2e8f0",
              boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)",
            }}
          />
          <Legend />
          <Bar dataKey="roomRevenue" name="Room Revenue" fill="#3b82f6" radius={[4, 4, 0, 0]} />
          <Bar dataKey="foodRevenue" name="Food Revenue" fill="#22c55e" radius={[4, 4, 0, 0]} />
          <Bar dataKey="spaRevenue" name="Spa Revenue" fill="#f59e0b" radius={[4, 4, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}
