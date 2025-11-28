import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell, LineChart, Line, CartesianGrid } from 'recharts';

const revenueData = [
  { name: '2024 Q3', value: 720 },
  { name: '2024 Q4', value: 850 },
  { name: '2025 Q1', value: 950 },
  { name: '2025 Q2', value: 1050 },
  { name: '2025 Q3', value: 1181 },
];

const segmentData = [
  { name: '政府增长', value: 52, color: '#6366f1' }, // Indigo
  { name: '总增长', value: 63, color: '#a855f7' }, // Purple
  { name: '美国商业增长', value: 121, color: '#10b981' }, // Emerald
];

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-slate-900 border border-slate-700 p-3 rounded-lg shadow-xl">
        <p className="text-slate-200 font-bold mb-1">{label}</p>
        <p className="text-blue-400 text-sm">
          {payload[0].value} {payload[0].dataKey === 'value' && label.includes('Q') ? 'M (百万美元)' : '%'}
        </p>
      </div>
    );
  }
  return null;
};

export const Financials: React.FC = () => {
  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
        <div>
           <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white mb-2">
            财务表现 (2025财年)
          </h2>
          <p className="text-slate-400 text-lg">
            2025年第三季度财务报告显示，其美国商业收入同比增长高达 121%，成为公司增长的主要引擎。
          </p>
        </div>
        <div className="text-right">
             <div className="text-sm text-slate-500 font-mono">2025 全年指引大幅上调</div>
             <div className="text-2xl font-bold text-white">44亿美元 总收入</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Revenue Trend Chart */}
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">总收入轨迹 (百万美元)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={revenueData}>
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" vertical={false} />
                <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `$${value}`} />
                <Tooltip content={<CustomTooltip />} cursor={{stroke: '#3b82f6', strokeWidth: 1}} />
                <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={3} dot={{r: 4, fill: '#3b82f6'}} activeDot={{r: 6, fill: '#fff'}} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Growth Comparison Chart */}
        <div className="bg-slate-900/50 border border-slate-800 p-6 rounded-2xl">
          <h3 className="text-lg font-semibold text-white mb-6">各部门同比增长 (%)</h3>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={segmentData} layout="vertical">
                 <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" stroke="#64748b" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={120} />
                <Tooltip content={<CustomTooltip />} cursor={{fill: 'rgba(255,255,255,0.05)'}} />
                <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                  {segmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Key Metrics Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
         <div className="bg-slate-800/30 p-4 rounded-xl border-l-4 border-blue-500">
            <div className="text-slate-400 text-xs uppercase mb-1">GAAP 净利润</div>
            <div className="text-2xl font-bold text-white">4.76亿美元</div>
         </div>
         <div className="bg-slate-800/30 p-4 rounded-xl border-l-4 border-emerald-500">
            <div className="text-slate-400 text-xs uppercase mb-1">美国商业 TCV 增长</div>
            <div className="text-2xl font-bold text-white">342%</div>
         </div>
         <div className="bg-slate-800/30 p-4 rounded-xl border-l-4 border-purple-500">
            <div className="text-slate-400 text-xs uppercase mb-1">40 法则 (Rule of 40)</div>
            <div className="text-2xl font-bold text-white">大幅超越</div>
         </div>
         <div className="bg-slate-800/30 p-4 rounded-xl border-l-4 border-orange-500">
            <div className="text-slate-400 text-xs uppercase mb-1">调整后自由现金流</div>
            <div className="text-2xl font-bold text-white">~20亿美元 (预估)</div>
         </div>
      </div>
    </div>
  );
};