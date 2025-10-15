import React, { useState } from 'react';
import { Terminal, Key, Shield, Play, Plus, CheckCircle, Lock, Server, Sparkles } from 'lucide-react';
import { RegisteredTool } from '../../types/tools';
import { INITIAL_TOOLS } from '../../data/mockKnowledgeBase';

export const ToolRegistry: React.FC = () => {
  const [tools, setTools] = useState<RegisteredTool[]>(INITIAL_TOOLS);
  const [selectedTool, setSelectedTool] = useState<RegisteredTool>(INITIAL_TOOLS[0]);
  const [testResult, setTestResult] = useState<string | null>(null);
  const [isExecuting, setIsExecuting] = useState(false);

  const handleTestExecution = () => {
    setIsExecuting(true);
    setTestResult(null);

    setTimeout(() => {
      setIsExecuting(false);
      setTestResult(selectedTool.mockResponseSchema);
      setTools(prev => prev.map(t => t.id === selectedTool.id ? { ...t, callCount: t.callCount + 1, lastExecuted: 'Just now' } : t));
    }, 450);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-purple-500/20 bg-gradient-to-r from-slate-900 via-purple-950/30 to-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-purple-400" />
                Enterprise Tool Registry & Sandboxing
              </span>
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                Org & Project Scoped Secrets
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Sandboxed Tool Registry & Secrets Management
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Register custom system tools (HTTP requests, SQL queries, document exporters, Jira creators) with tenant-scoped credentials and sandboxed dry-run executions.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800 font-mono text-xs">
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">Registered Tools</div>
              <div className="text-lg font-bold text-purple-400">{tools.length}</div>
            </div>
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">Execution Mode</div>
              <div className="text-lg font-bold text-emerald-400">Sandboxed</div>
            </div>
            <div className="px-3">
              <div className="text-slate-400">Cross-Org Security</div>
              <div className="text-lg font-bold text-cyan-400">Isolated</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Registered Tools List */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Server className="w-4 h-4 text-purple-400" />
              Available System Tools
            </h3>
            <span className="text-[10px] font-mono text-slate-400">Scoped Credentials</span>
          </div>

          <div className="space-y-3">
            {tools.map((tool) => (
              <button
                key={tool.id}
                onClick={() => { setSelectedTool(tool); setTestResult(null); }}
                className={`w-full text-left p-4 rounded-xl transition-all border ${
                  selectedTool.id === tool.id
                    ? 'bg-purple-950/40 border-purple-500/50 text-white shadow-lg shadow-purple-500/10'
                    : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className="font-semibold text-sm text-white flex items-center gap-2">
                    {tool.name}
                  </span>
                  <span className="px-2 py-0.5 text-[10px] font-mono font-bold rounded bg-slate-800 text-purple-300">
                    {tool.category}
                  </span>
                </div>
                <p className="text-xs text-slate-400 line-clamp-2">{tool.description}</p>
                <div className="flex items-center justify-between text-[10px] font-mono text-slate-500 mt-3 pt-2 border-t border-slate-800/60">
                  <span>Scope: {tool.orgScope}</span>
                  <span>{tool.callCount} runs</span>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Right Column: Tool Sandbox Tester */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-panel p-6 rounded-xl border border-slate-800 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div>
                <h3 className="text-base font-bold text-white">{selectedTool.name}</h3>
                <span className="text-xs font-mono text-slate-400">{selectedTool.endpointOrCommand}</span>
              </div>

              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded text-xs font-mono font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1">
                  <Lock className="w-3 h-3 text-emerald-400" /> Sandboxed
                </span>
              </div>
            </div>

            {/* Configured Secrets & Env Vars */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 flex items-center gap-2">
                <Key className="w-3.5 h-3.5 text-amber-400" />
                Configured Secret Tokens & Scope
              </label>
              <div className="flex flex-wrap gap-2">
                {selectedTool.requiredEnvVars.map((env) => (
                  <span
                    key={env}
                    className="px-2.5 py-1 text-xs font-mono bg-slate-900 text-amber-300 rounded border border-amber-500/30 flex items-center gap-1"
                  >
                    <Lock className="w-3 h-3 text-amber-400" />
                    {env}=sk_env_*****
                  </span>
                ))}
              </div>
            </div>

            {/* Test Execution Trigger */}
            <div className="pt-2">
              <button
                onClick={handleTestExecution}
                disabled={isExecuting}
                className="w-full py-3 bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-semibold rounded-lg text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-600/25 transition-all disabled:opacity-50"
              >
                {isExecuting ? (
                  <span>Executing Sandboxed Tool Call...</span>
                ) : (
                  <>
                    <Play className="w-4 h-4 text-cyan-300" />
                    Execute Sandboxed Dry-Run Tool Call
                  </>
                )}
              </button>
            </div>

            {/* Execution Result Log */}
            {testResult && (
              <div className="space-y-2 pt-2">
                <div className="flex justify-between items-center text-xs font-mono">
                  <span className="text-emerald-400 font-bold flex items-center gap-1.5">
                    <CheckCircle className="w-4 h-4 text-emerald-400" />
                    Tool Call Execution Succeeded
                  </span>
                  <span className="text-slate-400">Latency: 85 ms • Tokens: 45</span>
                </div>
                <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-emerald-300 overflow-x-auto">
                  {testResult}
                </pre>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
