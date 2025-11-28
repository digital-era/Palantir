import React from 'react';
import { TrendingUp, ArrowRight, Activity, ShieldCheck } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
      <div className="space-y-8 animate-fade-in-up">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-semibold uppercase tracking-wider">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
          </span>
          2025年第三季度财务报告分析
        </div>
        
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white leading-[1.1]">
          运营型 <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 via-blue-300 to-white">
            人工智能 (AI)
          </span>
        </h1>
        
        <p className="text-xl text-slate-400 max-w-lg leading-relaxed">
          从根本上推动企业从描述性分析转向自主、受控的执行。核心竞争力在于通过其<strong>本体论-AIP架构</strong>交付“运营型AI”。
        </p>

        <div className="flex flex-wrap gap-4 pt-4">
          <button 
             onClick={() => document.getElementById('strategy')?.scrollIntoView({behavior: 'smooth'})}
             className="group flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-lg hover:bg-slate-200 transition-all"
          >
            核心战略
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
           <button 
             onClick={() => document.getElementById('financials')?.scrollIntoView({behavior: 'smooth'})}
             className="flex items-center gap-2 px-6 py-3 bg-slate-800 border border-slate-700 text-white font-semibold rounded-lg hover:bg-slate-700 transition-all"
          >
            查看财务数据
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <StatCard 
            icon={<TrendingUp className="text-emerald-400" />}
            label="美国商业收入"
            value="+121%"
            subtext="同比增长 (2025 Q3)"
            color="border-emerald-500/30"
        />
        <StatCard 
            icon={<Activity className="text-blue-400" />}
            label="GAAP 净利润"
            value="$4.76亿"
            subtext="利润率 40%"
            color="border-blue-500/30"
        />
         <StatCard 
            icon={<ShieldCheck className="text-indigo-400" />}
            label="美国商业 TCV"
            value="+342%"
            subtext="总合同价值增长"
            color="border-indigo-500/30"
        />
        <StatCard 
            icon={<TrendingUp className="text-purple-400" />}
            label="总收入"
            value="$11.8亿"
            subtext="+63% 同比增长"
            color="border-purple-500/30"
        />
      </div>
    </div>
  );
};

const StatCard: React.FC<{ icon: React.ReactNode; label: string; value: string; subtext: string; color: string }> = ({ icon, label, value, subtext, color }) => (
  <div className={`p-6 bg-slate-900/50 backdrop-blur-sm border ${color} rounded-2xl flex flex-col justify-between h-40 hover:bg-slate-800/50 transition-colors`}>
    <div className="flex justify-between items-start">
        <span className="text-slate-400 text-sm font-medium">{label}</span>
        {icon}
    </div>
    <div>
        <div className="text-3xl font-bold text-white">{value}</div>
        <div className="text-xs text-slate-500 mt-1">{subtext}</div>
    </div>
  </div>
);