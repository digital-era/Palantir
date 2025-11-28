import React from 'react';
import { Database, Shield, Rocket, Brain, Layers, Workflow, CheckCircle2, ChevronRight } from 'lucide-react';
import { ProductInfo } from '../types';

interface CoreBusinessProps {
    mode: 'architecture' | 'products';
}

const products: ProductInfo[] = [
    {
        name: 'Gotham',
        target: '政府 / 国防 / 情报',
        features: ['高速数据融合', '分级安全架构', '操作员决策加速'],
        icon: Shield,
        color: 'text-indigo-400'
    },
    {
        name: 'Foundry',
        target: '商业企业 (制造/金融)',
        features: ['数字孪生 (本体论)', '数据集成连接器', '运营工作流自动化'],
        icon: Database,
        color: 'text-blue-400'
    },
    {
        name: 'Apollo',
        target: '交付与运维',
        features: ['自主部署编排', 'Day 2 运营', 'FedRAMP 合规骨干'],
        icon: Rocket,
        color: 'text-orange-400'
    },
    {
        name: 'AIP',
        target: 'AI 执行层',
        features: ['LLM 安全集成', 'Agent Studio (代理)', 'AIP Evals (评估与审计)'],
        icon: Brain,
        color: 'text-emerald-400'
    }
];

export const CoreBusiness: React.FC<CoreBusinessProps> = ({ mode }) => {
    if (mode === 'architecture') {
        return (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                {/* Ontology Section */}
                <div className="lg:col-span-5 bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Layers size={120} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <Layers className="text-blue-500" /> 本体论 (Ontology)
                    </h3>
                    <p className="text-slate-400 mb-6">
                        企业的动态<strong>数字孪生</strong>。它位于所有集成数据资产（数据集、模型）之上，将数字组件与其现实世界的对应物联系起来。
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <div>
                                <span className="text-slate-200 font-semibold block">语义元素 (Semantic)</span>
                                <span className="text-sm text-slate-500">对象、属性和链接，定义统一的数据模型。</span>
                            </div>
                        </li>
                        <li className="flex items-start gap-3">
                            <div className="mt-1 w-1.5 h-1.5 rounded-full bg-blue-500" />
                            <div>
                                <span className="text-slate-200 font-semibold block">动力学元素 (Kinetic)</span>
                                <span className="text-sm text-slate-500">行动、功能和安全控制，将分析转化为现实世界的执行。</span>
                            </div>
                        </li>
                    </ul>
                </div>

                {/* Arrow Connector (Desktop) */}
                <div className="hidden lg:flex lg:col-span-2 items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-slate-600">
                        <span className="text-xs uppercase tracking-widest">数据流向</span>
                        <ChevronRight size={32} />
                    </div>
                </div>

                {/* AIP Section */}
                <div className="lg:col-span-5 bg-gradient-to-b from-slate-800 to-slate-900 p-8 rounded-2xl border border-slate-700 relative overflow-hidden group">
                     <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Workflow size={120} />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-4 flex items-center gap-3">
                        <Workflow className="text-emerald-500" /> 人工智能平台 (AIP)
                    </h3>
                    <p className="text-slate-400 mb-6">
                        建立在本体论之上的<strong>受治理执行引擎</strong>。它使AI能够与企业专有数据交互，并驱动自动化流程。
                    </p>
                    <ul className="space-y-3">
                        <li className="flex items-start gap-3">
                            <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            <span className="text-slate-300"><strong>AIP Logic:</strong> 创建AI驱动功能的无代码/低代码环境。</span>
                        </li>
                        <li className="flex items-start gap-3">
                             <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            <span className="text-slate-300"><strong>Agent Studio:</strong> 创建可完成任务的自动化LLM代理。</span>
                        </li>
                        <li className="flex items-start gap-3">
                             <CheckCircle2 className="w-5 h-5 text-emerald-500 shrink-0" />
                            <span className="text-slate-300"><strong>AIP Evals:</strong> 严格的测试与评估工具，建立信任。</span>
                        </li>
                    </ul>
                </div>
            </div>
        );
    }

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {products.map((product) => (
                <div key={product.name} className="group relative bg-slate-900 border border-slate-800 rounded-xl p-6 hover:border-slate-600 transition-all duration-300 hover:-translate-y-1">
                    <div className="flex items-center justify-between mb-4">
                        <product.icon className={`w-8 h-8 ${product.color}`} />
                        <span className="text-xs font-mono text-slate-500 uppercase">{product.target}</span>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">{product.name}</h3>
                    <div className="space-y-2 mt-4">
                        {product.features.map((feature, idx) => (
                            <div key={idx} className="flex items-center gap-2 text-sm text-slate-400">
                                <div className={`w-1 h-1 rounded-full ${product.color.replace('text-', 'bg-')}`} />
                                {feature}
                            </div>
                        ))}
                    </div>
                    
                    {/* Hover Glow Effect */}
                    <div className={`absolute inset-0 rounded-xl bg-gradient-to-br ${product.color.replace('text', 'from')}/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none`} />
                </div>
            ))}
        </div>
    );
};