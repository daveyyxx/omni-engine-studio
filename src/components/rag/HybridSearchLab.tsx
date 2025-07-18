import React, { useState } from 'react';
import { Search, Sliders, Filter, Sparkles, Database, CheckCircle2, TrendingUp, Zap, Info } from 'lucide-react';
import { DocumentChunk, SearchConfig } from '../../types/rag';
import { executeHybridSearch } from '../../engine/rrfFusion';
import { INITIAL_CHUNKS } from '../../data/mockKnowledgeBase';

export const HybridSearchLab: React.FC = () => {
  const [query, setQuery] = useState('how does deferred vector search reduce token consumption?');
  const [chunks] = useState<DocumentChunk[]>(INITIAL_CHUNKS);

  const [config, setConfig] = useState<SearchConfig>({
    alpha: 0.65, // 65% Vector, 35% BM25
    filterMode: 'Strict',
    selectedCategory: 'Architecture',
    enableReranker: true,
    queryTransform: true,
    topK: 4
  });

  const searchResults = executeHybridSearch(query, chunks, config);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-indigo-500/20 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 relative overflow-hidden">
        <div className="absolute right-0 top-0 bottom-0 w-1/3 bg-indigo-500/5 blur-3xl pointer-events-none" />
        
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 relative z-10">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Resilient RAG Retrieval Pipeline
              </span>
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                +12 pp Top-1 Accuracy
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Hybrid Dense Vector + BM25 Keyword Search Studio
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Combines pgvector cosine similarity with BM25 term matching, metadata filters (Strict/Loose/None), and XGBoost reranking to drop average LLM context tokens by 35%.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800">
            <div className="text-center px-3 border-r border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Context Tokens</div>
              <div className="text-lg font-mono font-bold text-emerald-400">-35%</div>
            </div>
            <div className="text-center px-3 border-r border-slate-800">
              <div className="text-xs text-slate-400 font-medium">Top-1 Accuracy</div>
              <div className="text-lg font-mono font-bold text-cyan-400">+12 pp</div>
            </div>
            <div className="text-center px-3">
              <div className="text-xs text-slate-400 font-medium">Query Latency</div>
              <div className="text-lg font-mono font-bold text-indigo-400">18 ms</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Search & Controls */}
        <div className="lg:col-span-5 space-y-5">
          {/* Query Bar */}
          <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <Search className="w-4 h-4 text-indigo-400" />
                ENTER HYBRID SEARCH QUERY
              </span>
              <span className="text-[10px] text-slate-400 font-mono">Live RRF Fusion</span>
            </label>
            <div className="relative">
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type query to trigger vector + BM25 fusion..."
                className="w-full bg-slate-950/80 border border-slate-700/80 rounded-lg px-4 py-3 text-sm text-white focus:outline-none focus:border-indigo-500 font-mono shadow-inner"
              />
            </div>
          </div>

          {/* Configuration Controls */}
          <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-5">
            <h3 className="text-xs font-bold tracking-wider text-slate-400 uppercase flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              Retrieval Hyperparameters & Filters
            </h3>

            {/* Alpha Weighting Slider */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className="text-slate-300 font-medium flex items-center gap-1.5">
                  <Database className="w-3.5 h-3.5 text-cyan-400" />
                  Alpha Weighting (Dense vs Sparse)
                </span>
                <span className="font-mono text-cyan-300 font-semibold">
                  {(config.alpha * 100).toFixed(0)}% Vector / {((1 - config.alpha) * 100).toFixed(0)}% BM25
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="1"
                step="0.05"
                value={config.alpha}
                onChange={(e) => setConfig({ ...config, alpha: parseFloat(e.target.value) })}
                className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
              <div className="flex justify-between text-[10px] font-mono text-slate-500">
                <span>0% (BM25 Keyword Only)</span>
                <span>50% (Balanced RRF)</span>
                <span>100% (Dense Vector Only)</span>
              </div>
            </div>

            {/* Metadata Filtering Toggles */}
            <div className="space-y-2">
              <label className="text-xs text-slate-300 font-medium flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-indigo-400" />
                Metadata Filtering Policy
              </label>
              <div className="grid grid-cols-3 gap-2">
                {(['Strict', 'Loose', 'None'] as const).map((mode) => (
                  <button
                    key={mode}
                    onClick={() => setConfig({ ...config, filterMode: mode })}
                    className={`py-2 px-3 rounded-lg text-xs font-semibold transition-all border ${
                      config.filterMode === mode
                        ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300 shadow-sm'
                        : 'bg-slate-900/60 border-slate-800 text-slate-400 hover:text-white'
                    }`}
                  >
                    {mode} Mode
                  </button>
                ))}
              </div>
            </div>

            {/* XGBoost Reranking Pass Toggle */}
            <div className="flex items-center justify-between p-3 rounded-lg bg-slate-950/60 border border-slate-800">
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-amber-400" />
                <div>
                  <div className="text-xs font-semibold text-white">XGBoost Reranking Pass</div>
                  <div className="text-[10px] text-slate-400">Applies recency, user intent, & diversity weighting</div>
                </div>
              </div>
              <button
                onClick={() => setConfig({ ...config, enableReranker: !config.enableReranker })}
                className={`w-11 h-6 rounded-full transition-colors p-1 flex items-center ${
                  config.enableReranker ? 'bg-indigo-600 justify-end' : 'bg-slate-800 justify-start'
                }`}
              >
                <div className="w-4 h-4 rounded-full bg-white shadow-md" />
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Retrieval Results Inspector */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Top Retrieved Corpus Chunks ({searchResults.length})
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Sorted by RRF + Rerank Score
            </span>
          </div>

          <div className="space-y-3">
            {searchResults.map((result, idx) => (
              <div
                key={result.id}
                className="glass-panel p-5 rounded-xl border border-slate-800/80 hover:border-indigo-500/40 transition-all space-y-3"
              >
                <div className="flex items-start justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span className="h-6 w-6 rounded-full bg-indigo-500/20 text-indigo-300 font-mono text-xs font-bold flex items-center justify-center border border-indigo-500/40">
                      #{idx + 1}
                    </span>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{result.docTitle}</h4>
                      <div className="flex items-center gap-2 text-[11px] text-slate-400 mt-0.5">
                        <span className="px-1.5 py-0.5 rounded bg-slate-800 text-slate-300 font-mono">
                          {result.metadata.category}
                        </span>
                        <span>• {result.metadata.author}</span>
                        <span>• Updated {result.metadata.updatedAt}</span>
                      </div>
                    </div>
                  </div>

                  <div className="text-right">
                    <div className="text-xs font-mono font-bold text-indigo-400 bg-indigo-950/80 px-2 py-1 rounded border border-indigo-500/30">
                      Rerank: {result.rerankScore}
                    </div>
                    <div className="text-[10px] text-slate-400 font-mono mt-1">
                      RRF: {result.rrfScore}
                    </div>
                  </div>
                </div>

                {/* Content Snippet */}
                <p className="text-xs text-slate-300 bg-slate-950/80 p-3 rounded-lg border border-slate-800 font-mono leading-relaxed">
                  "{result.content}"
                </p>

                {/* Score Breakdown Bar */}
                <div className="grid grid-cols-3 gap-3 pt-2 text-[11px] border-t border-slate-800/60 font-mono">
                  <div className="flex items-center justify-between bg-slate-900/60 p-2 rounded">
                    <span className="text-slate-400">pgvector Dense:</span>
                    <span className="text-cyan-400 font-bold">{result.vectorScore}</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-900/60 p-2 rounded">
                    <span className="text-slate-400">BM25 Sparse:</span>
                    <span className="text-emerald-400 font-bold">{result.bm25Score}</span>
                  </div>
                  <div className="flex items-center justify-between bg-slate-900/60 p-2 rounded">
                    <span className="text-slate-400">Tag Policy:</span>
                    <span className="text-purple-400 font-bold">{result.metadata.strictTag || 'Standard'}</span>
                  </div>
                </div>
              </div>
            ))}

            {searchResults.length === 0 && (
              <div className="p-8 text-center glass-panel rounded-xl text-slate-400">
                <Info className="w-8 h-8 text-indigo-400 mx-auto mb-2 opacity-50" />
                No matching chunks found for current metadata filter mode. Try changing filter to "None" or adjusting query.
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
