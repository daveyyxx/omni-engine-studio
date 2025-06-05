import React from 'react';
import { Cpu, ShieldCheck, Sparkles, Terminal, Activity, Layers } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ activeTab, setActiveTab }) => {
  const tabs = [
    { id: 'hybrid-search', label: 'Hybrid RAG Studio', icon: Layers, badge: 'Dense+BM25' },
    { id: 'chunker-lab', label: 'Ingest & Chunker Lab', icon: Cpu, badge: 'P95: 25s' },
    { id: 'tool-registry', label: 'Tool Sandbox Registry', icon: Terminal, badge: 'KB as a Tool' },
    { id: 'hhem-factuality', label: 'Factuality (HHEM/FCS)', icon: ShieldCheck, badge: 'FCS Evaluator' },
    { id: 'telemetry', label: 'Observability & PromQL', icon: Activity, badge: 'Telemetry' },
    { id: 'chat-workbench', label: 'Chat Workbench & Create-UI', icon: Sparkles, badge: 'React SDK' },
  ];

  return (
    <header className="sticky top-0 z-50 glass-panel border-b border-slate-800/80 px-4 lg:px-8 py-3">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
        {/* Logo & Author Branding */}
        <div className="flex items-center gap-3">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-indigo-600 via-purple-600 to-cyan-400 flex items-center justify-center shadow-lg shadow-indigo-500/20 glow-indigo">
            <Cpu className="w-6 h-6 text-white animate-pulse-slow" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="font-heading text-xl font-bold tracking-tight text-white">
                OmniEngine <span className="bg-gradient-to-r from-indigo-400 to-cyan-400 bg-clip-text text-transparent">Studio</span>
              </h1>
              <span className="px-2 py-0.5 text-[10px] font-mono font-semibold rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/30">
                Enterprise Data Platform
              </span>
            </div>
            <p className="text-xs text-slate-400 flex items-center gap-2">
              Engineered by <span className="text-indigo-300 font-medium">Ajayi David</span>
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <nav className="flex items-center gap-1 overflow-x-auto max-w-full pb-1 md:pb-0 scrollbar-none">
          {tabs.map((t) => {
            const Icon = t.icon;
            const isActive = activeTab === t.id;
            return (
              <button
                key={t.id}
                onClick={() => setActiveTab(t.id)}
                className={`flex items-center gap-2 px-3 py-2 rounded-lg text-xs font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-gradient-to-r from-indigo-600/90 to-purple-600/90 text-white shadow-md shadow-indigo-600/25 border border-indigo-400/30 font-semibold'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className={`w-3.5 h-3.5 ${isActive ? 'text-cyan-300' : 'text-slate-400'}`} />
                <span>{t.label}</span>
                <span
                  className={`text-[9px] font-mono px-1.5 py-0.2 rounded ${
                    isActive ? 'bg-indigo-950/80 text-cyan-300 border border-cyan-500/30' : 'bg-slate-800 text-slate-400'
                  }`}
                >
                  {t.badge}
                </span>
              </button>
            );
          })}
        </nav>
      </div>
    </header>
  );
};
