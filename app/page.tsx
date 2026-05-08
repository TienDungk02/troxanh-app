"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const data = [
  { month: "T1", revenue: 20 },
  { month: "T2", revenue: 35 },
  { month: "T3", revenue: 40 },
  { month: "T4", revenue: 55 },
  { month: "T5", revenue: 70 },
];

export default function HomePage() {
  return (
    <main className="min-h-screen bg-[#0b1739] text-white flex">

      {/* Sidebar */}
      <div className="w-64 bg-[#081028] p-6">

        <h1 className="text-3xl font-bold mb-10 text-green-400">
          TROXANH
        </h1>

        <div className="space-y-4">

          <div className="bg-green-500 p-4 rounded-2xl">
            Dashboard
          </div>

          <div className="p-4 hover:bg-[#101b45] rounded-2xl cursor-pointer">
            Phòng trọ
          </div>

          <div className="p-4 hover:bg-[#101b45] rounded-2xl cursor-pointer">
            Khách thuê
          </div>

          <div className="p-4 hover:bg-[#101b45] rounded-2xl cursor-pointer">
            Hóa đơn
          </div>

        </div>
      </div>

      {/* Main */}
      <div className="flex-1 p-8">

        <h1 className="text-4xl font-bold mb-8">
          Dashboard Tổng Quan
        </h1>

        {/* Cards */}
        <div className="grid grid-cols-3 gap-6 mb-8">

          <div className="bg-green-500 p-6 rounded-3xl shadow-xl">
            <p>Tổng phòng</p>
            <h2 className="text-5xl font-bold mt-3">
              300
            </h2>
          </div>

          <div className="bg-blue-500 p-6 rounded-3xl shadow-xl">
            <p>Đang thuê</p>
            <h2 className="text-5xl font-bold mt-3">
              238
            </h2>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-red-500 p-6 rounded-3xl shadow-xl">
            <p>Doanh thu</p>
            <h2 className="text-5xl font-bold mt-3">
              182tr
            </h2>
          </div>

        </div>

        {/* Chart */}
        <div className="bg-[#121e3b] p-6 rounded-3xl shadow-xl">

          <h2 className="text-2xl font-bold mb-6">
            Doanh thu 5 tháng
          </h2>

          <div className="h-[300px]">

            <ResponsiveContainer width="100%" height="100%">

              <LineChart data={data}>

                <XAxis dataKey="month" stroke="#ccc" />
                <YAxis stroke="#ccc" />

                <Tooltip />

                <Line
                  type="monotone"
                  dataKey="revenue"
                  stroke="#22c55e"
                  strokeWidth={4}
                />

              </LineChart>

            </ResponsiveContainer>

          </div>

        </div>

      </div>
    </main>
  );
}