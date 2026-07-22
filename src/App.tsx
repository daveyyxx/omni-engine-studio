import React, { useState } from 'react';
import { Navbar } from './components/layout/Navbar';
import { HybridSearchLab } from './components/rag/HybridSearchLab';
import { ChunkerVisualizer } from './components/rag/ChunkerVisualizer';
import { ToolRegistry } from './components/tools/ToolRegistry';
import { GroundingScoreCard } from './components/rag/GroundingScoreCard';
import { ObservabilityDashboard } from './components/telemetry/ObservabilityDashboard';
import { GenAIChatWorkbench } from './components/chatbot/GenAIChatWorkbench';

export function App() {
  const [activeTab, setActiveTab] = useState('hybrid-search');

  return (
    <div className="min-h-screen bg-[#0b0f19] text-slate-100 selection:bg-indigo-500 selection:text-white flex flex-col font-sans">
      {/* Sticky Glassmorphic Navbar */}
      <Navbar activeTab={activeTab} setActiveTab={setActiveTab} />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 lg:px-8 py-8">
        {activeTab === 'hybrid-search' && <HybridSearchLab />}
        {activeTab === 'chunker-lab' && <ChunkerVisualizer />}
        {activeTab === 'tool-registry' && <ToolRegistry />}
        {activeTab === 'hhem-factuality' && <GroundingScoreCard />}
        {activeTab === 'telemetry' && <ObservabilityDashboard />}
        {activeTab === 'chat-workbench' && <GenAIChatWorkbench />}
      </main>

      {/* Footer Branding */}
      <footer className="border-t border-slate-800/80 bg-slate-950/80 py-6 px-4 text-center text-xs text-slate-500 font-mono">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
          <div>
            OmniEngine Studio • Enterprise Workflow & Data Engine
          </div>
          <div className="flex items-center gap-4 text-slate-400">
            <span>FastAPI • pgvector • Redis</span>
            <span>•</span>
            <span>React • Next.js • TypeScript</span>
            <span>•</span>
            <span>Kafka • Kubernetes</span>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
