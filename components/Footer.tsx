import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-900 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
           <div className="flex items-center gap-2 mb-2">
            <div className="w-6 h-6 rounded-full bg-slate-800 flex items-center justify-center">
                <span className="font-bold text-white text-xs">P</span>
            </div>
            <span className="font-bold text-lg text-white">Palantir</span>
          </div>
          <p className="text-slate-500 text-sm">
            © 2025 执行摘要仪表板。仅供分析演示使用。
          </p>
        </div>
        
        <div className="flex gap-6 text-sm text-slate-400">
          <a href="#" className="hover:text-white transition-colors">投资者关系</a>
          <a href="#" className="hover:text-white transition-colors">隐私政策</a>
          <a href="#" className="hover:text-white transition-colors">公司治理</a>
        </div>
      </div>
    </footer>
  );
};