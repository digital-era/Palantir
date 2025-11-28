import React from 'react';

interface NavigationProps {
  activeSection: string;
}

export const Navigation: React.FC<NavigationProps> = ({ activeSection }) => {
  const links = [
    { id: 'hero', label: '概览' },
    { id: 'strategy', label: '战略' },
    { id: 'products', label: '产品' },
    { id: 'financials', label: '财务' },
    { id: 'analysis', label: '市场' },
    { id: 'risks', label: '风险' },
  ];

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-[#0a0a0a]/80 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('hero')}>
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-blue-600 to-white flex items-center justify-center">
                <span className="font-bold text-black text-sm">PLTR</span>
            </div>
            <span className="font-bold text-xl tracking-tight text-white hidden sm:block">Palantir</span>
          </div>
          
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {links.map((link) => (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activeSection === link.id
                      ? 'text-white bg-slate-800'
                      : 'text-slate-400 hover:text-white hover:bg-slate-900'
                  }`}
                >
                  {link.label}
                </button>
              ))}
            </div>
          </div>
          
          <div className="md:hidden flex items-center">
            <span className="text-xs text-slate-500 font-mono uppercase mr-2">{links.find(l => l.id === activeSection)?.label || activeSection}</span>
          </div>
        </div>
      </div>
    </nav>
  );
};