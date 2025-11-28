import React from 'react';
import { Zap, Handshake, AlertTriangle, Eye, Lock, Globe, Plane } from 'lucide-react';

interface AnalysisProps {
    mode: 'market' | 'risks';
}

export const Analysis: React.FC<AnalysisProps> = ({ mode }) => {
    if (mode === 'market') {
        return (
            <div className="space-y-12">
                {/* Bootcamps Strategy */}
                <div className="bg-gradient-to-r from-blue-900/40 to-slate-900 border border-blue-500/30 rounded-2xl p-8 relative overflow-hidden">
                    <div className="absolute top-0 right-0 p-8 opacity-5">
                        <Zap size={200} />
                    </div>
                    <div className="relative z-10">
                        <div className="flex items-center gap-3 mb-4">
                            <Zap className="text-yellow-400 fill-yellow-400" />
                            <h3 className="text-2xl font-bold text-white">AIP 训练营：高速客户转化引擎</h3>
                        </div>
                        <p className="text-slate-300 text-lg max-w-3xl mb-6">
                            Palantir 通过名为 AIP 训练营的高强度实战体验解决了企业AI应用的瓶颈，让客户在1到5天内<span className="text-white font-bold">从零到用例</span>。
                        </p>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="bg-black/30 p-4 rounded-lg">
                                <div className="text-blue-400 font-bold mb-1">低门槛 (Low Friction)</div>
                                <p className="text-sm text-slate-400">通常免费提供以降低获客成本 (CAC) 并展示即时价值。</p>
                            </div>
                            <div className="bg-black/30 p-4 rounded-lg">
                                <div className="text-blue-400 font-bold mb-1">快速转化</div>
                                <p className="text-sm text-slate-400">高效地将初步接触转化为长期合同 (TCV 同比增长 342%)。</p>
                            </div>
                            <div className="bg-black/30 p-4 rounded-lg">
                                <div className="text-blue-400 font-bold mb-1">实际产出</div>
                                <p className="text-sm text-slate-400">客户离场时带走的是可解决实际问题的 AI 应用，而非仅仅是 PPT。</p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Case Studies */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                         <div className="flex items-center gap-3 mb-4 text-blue-400">
                            <Plane className="w-6 h-6" />
                            <h4 className="font-bold text-white text-lg">空客 (Skywise平台)</h4>
                        </div>
                        <p className="text-slate-400 mb-4">
                            集成来自多个工厂的500万个零部件数据。帮助空客将 A350 交付速度<strong>加快了 33%</strong>。Skywise 现已成为连接 100 多家航空公司和 9000 多架飞机的行业标准平台。
                        </p>
                    </div>
                     <div className="bg-slate-900 border border-slate-800 rounded-xl p-6">
                         <div className="flex items-center gap-3 mb-4 text-blue-400">
                            <Handshake className="w-6 h-6" />
                            <h4 className="font-bold text-white text-lg">战略生态合作</h4>
                        </div>
                        <p className="text-slate-400 mb-4">
                            Palantir 不与 Snowflake 或 Databricks 直接竞争，而是定位为架设于其上的<strong>运营决策层</strong>。Databricks 提供存储与治理，Palantir 提供本体论与 AI 代理能力。
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // Risks & Controversies
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
             <div className="bg-slate-900/50 border border-red-900/30 rounded-2xl p-6">
                <div className="flex items-center gap-3 mb-4">
                    <AlertTriangle className="text-red-500" />
                    <h3 className="text-xl font-bold text-white">ICE 与人权争议</h3>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed mb-4">
                    与其与美国移民及海关执法局 (ICE) 的合同相关的持久争议。人权组织（如大赦国际）指控其技术被用于协助驱逐移民和导致家庭分离。
                </p>
                <div className="text-xs text-slate-500 bg-black/20 p-3 rounded">
                    <strong>公司立场：</strong> Palantir 声明其软件仅用于刑事调查 (HSI)，不为民事移民执法部门 (ERO) 服务，但批评者对此表示怀疑。
                </div>
            </div>

            <div className="space-y-6">
                <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-4">
                    <div className="bg-slate-800 p-2 rounded-lg h-fit">
                        <Lock className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-200 text-sm">隐私与保密文化</h4>
                        <p className="text-slate-400 text-xs mt-1">
                            源于情报界（CIA背景）的神秘企业文化，以及政府合同（如 NHS 数据平台）缺乏透明度，持续引发公众对隐私和权力的担忧。
                        </p>
                    </div>
                </div>
                
                 <div className="bg-slate-900 border border-slate-800 rounded-xl p-4 flex gap-4">
                    <div className="bg-slate-800 p-2 rounded-lg h-fit">
                        <Globe className="w-5 h-5 text-orange-400" />
                    </div>
                    <div>
                        <h4 className="font-bold text-slate-200 text-sm">规模化扩张的挑战</h4>
                        <p className="text-slate-400 text-xs mt-1">
                            AIP 训练营模式虽然有效，但高度依赖专业工程师资源。随着客户群以 40%+ 的速度增长，如何保持交付质量是一大运营挑战。
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};