import React, { useState, useEffect } from 'react';
import { Navigation } from './components/Navigation';
import { Hero } from './components/Hero';
import { CoreBusiness } from './components/CoreBusiness';
import { Financials } from './components/Financials';
import { Analysis } from './components/Analysis';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [activeSection, setActiveSection] = useState<string>('hero');

  // Scroll spy effect to update active navigation state
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['hero', 'strategy', 'products', 'financials', 'analysis', 'risks'];
      
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top >= -100 && rect.top <= 400) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-slate-200 font-sans selection:bg-blue-500 selection:text-white">
      <Navigation activeSection={activeSection} />
      
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-20 space-y-32">
        <section id="hero" className="min-h-[80vh] flex items-center justify-center">
          <Hero />
        </section>

        <section id="strategy" className="scroll-mt-24">
          <div className="mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white mb-4">
              核心战略与架构
            </h2>
            <p className="text-slate-400 max-w-3xl text-lg">
              Palantir 的根本性差异化在于其架构目标：将数据融合、治理，并最终<span className="text-white font-semibold">运营化</span>为自动化工作流程。这一方法论的核心是本体论 (Ontology) 与人工智能平台 (AIP) 的结合。
            </p>
          </div>
          <CoreBusiness mode="architecture" />
        </section>

        <section id="products" className="scroll-mt-24">
          <div className="mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white mb-4">
              核心产品生态系统
            </h2>
            <p className="text-slate-400 max-w-3xl text-lg">
              Palantir 通过一个由多个核心平台组成的协调生态系统来交付其技术，每个平台都针对特定的客户需求（政府、商业、DevOps），但由底层的本体论和 AIP 统一起来。
            </p>
          </div>
          <CoreBusiness mode="products" />
        </section>

        <section id="financials" className="scroll-mt-24">
          <Financials />
        </section>

        <section id="analysis" className="scroll-mt-24">
           <div className="mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-white mb-4">
              市场影响与客户案例
            </h2>
          </div>
          <Analysis mode="market" />
        </section>

        <section id="risks" className="scroll-mt-24">
           <div className="mb-12">
             <h2 className="text-3xl md:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-orange-200 mb-4">
              争议、风险与公众监督
            </h2>
            <p className="text-slate-400 max-w-3xl text-lg">
              尽管取得了商业上的巨大成功，Palantir 仍面临持续的公众监督和伦理争议，主要涉及其与政府的合同及数据隐私问题。
            </p>
          </div>
          <Analysis mode="risks" />
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default App;