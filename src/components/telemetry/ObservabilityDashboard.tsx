import React from 'react';
import { Activity, TrendingUp, Cpu, DollarSign, BarChart2, ShieldAlert, Zap } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, BarChart, Bar, CartesianGrid } from 'recharts';
import { INITIAL_TELEMETRY, INITIAL_INGESTION_LOGS } from '../../data/mockKnowledgeBase';

export const ObservabilityDashboard: React.FC = () => {
  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/20 bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950/40">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-cyan-400" />
                Datadog & PromQL Observability Telemetry
              </span>
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                SOC-2 Compliant Monitoring
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              LLM Response Quality & Ingestion Latency Telemetry
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              OpenTelemetry hooks track embedding drift, retriever hit rate, token consumption, and ECS worker scaling logic to sustain 50K+ docs/hour under $0.02/file.
            </p>
          </div>

          <div className="grid grid-cols-2 md:flex items-center gap-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800 font-mono text-xs">
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">P95 Latency</div>
              <div className="text-lg font-bold text-emerald-400">25 ms</div>
            </div>
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">Throughput</div>
              <div className="text-lg font-bold text-cyan-400">50K / hr</div>
            </div>
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">Hit Rate Precision</div>
              <div className="text-lg font-bold text-indigo-400">96.0%</div>
            </div>
            <div className="px-3">
              <div className="text-slate-400 font-medium">Cost / Doc</div>
              <div className="text-lg font-bold text-amber-400">$0.012</div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Metric Visualizations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Latency Reduction Chart */}
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <Zap className="w-4 h-4 text-emerald-400" />
                P95 Ingestion Latency (ms) - Worker Parallelization Impact
              </h3>
              <p className="text-xs text-slate-400">Indexing time reduced from 90s baseline down to 25ms</p>
            </div>
            <span className="text-xs font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
              -72% Latency
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={INITIAL_TELEMETRY}>
                <defs>
                  <linearGradient id="p95Color" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Area type="monotone" dataKey="p95IndexingMs" stroke="#10b981" strokeWidth={2} fillOpacity={1} fill="url(#p95Color)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Token Savings & Retriever Precision */}
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-sm font-bold text-white flex items-center gap-2">
                <BarChart2 className="w-4 h-4 text-indigo-400" />
                Context Tokens Saved vs Consumed
              </h3>
              <p className="text-xs text-slate-400">Context optimization saving 35% tokens downstream</p>
            </div>
            <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2 py-0.5 rounded border border-indigo-500/20">
              35% Savings
            </span>
          </div>

          <div className="h-64 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={INITIAL_TELEMETRY}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="timestamp" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '8px' }} />
                <Bar dataKey="tokensSavedContext" fill="#6366f1" radius={[4, 4, 0, 0]} name="Saved Tokens" />
                <Bar dataKey="tokensConsumed" fill="#06b6d4" radius={[4, 4, 0, 0]} name="Consumed Tokens" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Ingestion Stream Logs */}
      <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-3">
        <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
          <Cpu className="w-4 h-4 text-cyan-400" />
          Real-Time Worker Ingestion Pipeline Log Stream
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead className="bg-slate-950/80 text-slate-400 border-b border-slate-800">
              <tr>
                <th className="p-3">Document Name</th>
                <th className="p-3">Size</th>
                <th className="p-3">Chunking Strategy</th>
                <th className="p-3">OCR</th>
                <th className="p-3">Indexing Time</th>
                <th className="p-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {INITIAL_INGESTION_LOGS.map((log) => (
                <tr key={log.id} className="hover:bg-slate-900/40 text-slate-300">
                  <td className="p-3 font-semibold text-white">{log.documentName}</td>
                  <td className="p-3">{log.fileSizeKb} KB</td>
                  <td className="p-3 text-cyan-300">{log.chunkStrategy}</td>
                  <td className="p-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] ${log.ocrApplied ? 'bg-indigo-500/20 text-indigo-300' : 'bg-slate-800 text-slate-400'}`}>
                      {log.ocrApplied ? 'YES' : 'NO'}
                    </span>
                  </td>
                  <td className="p-3 text-emerald-400 font-bold">{log.indexingTimeMs} ms</td>
                  <td className="p-3">
                    <span className="px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px]">
                      {log.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};
