import React, { useState } from 'react';
import { Cpu, FileText, Zap, Layers, RefreshCw, Eye, CheckCircle, Sliders } from 'lucide-react';
import { DocumentChunk, ChunkerConfig } from '../../types/rag';
import { chunkDocumentText } from '../../engine/chunker';
import { INITIAL_DOCUMENTS } from '../../data/mockKnowledgeBase';

export const ChunkerVisualizer: React.FC = () => {
  const [selectedDoc, setSelectedDoc] = useState(INITIAL_DOCUMENTS[0]);
  const [chunkConfig, setChunkConfig] = useState<ChunkerConfig>({
    strategy: 'Sentence',
    chunkSize: 250, // Shortened for clear UI visualization
    chunkOverlap: 40,
    enableOCR: true
  });

  const generatedChunks: DocumentChunk[] = chunkDocumentText(
    selectedDoc.id,
    selectedDoc.title,
    selectedDoc.category,
    selectedDoc.rawText,
    chunkConfig
  );

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/20 bg-gradient-to-r from-slate-900 via-cyan-950/30 to-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                <Cpu className="w-3.5 h-3.5 text-cyan-400" />
                Resilient Parallel Indexing Pipeline
              </span>
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                P95 Cut: 90s → 25s
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Document Ingestion & Chunking Boundary Visualizer
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Parallelized ingest workers parse uploads from S3 (PDF, DOCX, CSV), apply configurable chunkers (sentence-boundary aware vs naive window), and optionally invoke OCR.
            </p>
          </div>

          <div className="flex items-center gap-3 bg-slate-950/60 p-3 rounded-xl border border-slate-800 font-mono text-xs">
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">Total Chunks</div>
              <div className="text-lg font-bold text-cyan-400">{generatedChunks.length}</div>
            </div>
            <div className="px-3 border-r border-slate-800">
              <div className="text-slate-400">P95 Ingest Time</div>
              <div className="text-lg font-bold text-emerald-400">25 ms</div>
            </div>
            <div className="px-3">
              <div className="text-slate-400">OCR Support</div>
              <div className="text-lg font-bold text-indigo-400">Active</div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Document Selection & Configuration Controls */}
        <div className="lg:col-span-4 space-y-5">
          {/* Document Selector */}
          <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-3">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <FileText className="w-4 h-4 text-cyan-400" />
              Select Ingested Document Corpus
            </h3>

            <div className="space-y-2">
              {INITIAL_DOCUMENTS.map((doc) => (
                <button
                  key={doc.id}
                  onClick={() => setSelectedDoc(doc)}
                  className={`w-full text-left p-3 rounded-lg text-xs transition-all border ${
                    selectedDoc.id === doc.id
                      ? 'bg-cyan-950/60 border-cyan-500/50 text-white shadow-md'
                      : 'bg-slate-950/40 border-slate-800 text-slate-400 hover:text-white'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className="font-semibold">{doc.title}</span>
                    <span className="px-1.5 py-0.5 rounded bg-slate-800 text-[10px] font-mono text-cyan-300">
                      {doc.fileType}
                    </span>
                  </div>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 mt-2">
                    <span>{doc.category}</span>
                    <span className="font-mono">{doc.indexingTimeMs}ms indexing</span>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chunker Configuration */}
          <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-4">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-indigo-400" />
              Chunking Hyperparameters
            </h3>

            {/* Strategy selector */}
            <div className="space-y-1.5">
              <label className="text-xs text-slate-300 font-medium">Chunker Strategy</label>
              <div className="grid grid-cols-2 gap-2">
                {(['Sentence', 'Naive'] as const).map((strat) => (
                  <button
                    key={strat}
                    onClick={() => setChunkConfig({ ...chunkConfig, strategy: strat })}
                    className={`py-2 text-xs font-semibold rounded-lg border transition-all ${
                      chunkConfig.strategy === strat
                        ? 'bg-indigo-600/30 border-indigo-500 text-indigo-300'
                        : 'bg-slate-950/60 border-slate-800 text-slate-400'
                    }`}
                  >
                    {strat} Boundary
                  </button>
                ))}
              </div>
            </div>

            {/* Target Chunk Size */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Target Length:</span>
                <span className="text-cyan-400 font-bold">{chunkConfig.chunkSize} chars</span>
              </div>
              <input
                type="range"
                min="100"
                max="800"
                step="50"
                value={chunkConfig.chunkSize}
                onChange={(e) => setChunkConfig({ ...chunkConfig, chunkSize: parseInt(e.target.value) })}
                className="w-full accent-cyan-400 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>

            {/* Overlap Size */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-mono">
                <span className="text-slate-300">Overlap Window:</span>
                <span className="text-indigo-400 font-bold">{chunkConfig.chunkOverlap} chars</span>
              </div>
              <input
                type="range"
                min="0"
                max="150"
                step="10"
                value={chunkConfig.chunkOverlap}
                onChange={(e) => setChunkConfig({ ...chunkConfig, chunkOverlap: parseInt(e.target.value) })}
                className="w-full accent-indigo-500 cursor-pointer h-1.5 bg-slate-800 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Right Column: Chunk Boundary Inspector */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <Layers className="w-4 h-4 text-cyan-400" />
              Generated Document Chunks ({generatedChunks.length})
            </h3>
            <span className="text-xs font-mono text-slate-400 flex items-center gap-1">
              <Eye className="w-3.5 h-3.5 text-cyan-400" /> Boundary Preview
            </span>
          </div>

          <div className="space-y-3">
            {generatedChunks.map((chunk, index) => {
              const bgGradients = [
                'from-indigo-950/40 to-slate-900 border-indigo-500/30 text-indigo-200',
                'from-cyan-950/40 to-slate-900 border-cyan-500/30 text-cyan-200',
                'from-emerald-950/40 to-slate-900 border-emerald-500/30 text-emerald-200',
                'from-purple-950/40 to-slate-900 border-purple-500/30 text-purple-200'
              ];
              const styleClass = bgGradients[index % bgGradients.length];

              return (
                <div
                  key={chunk.id}
                  className={`glass-panel p-5 rounded-xl border bg-gradient-to-r ${styleClass} space-y-2`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className="px-2 py-0.5 text-xs font-mono font-bold rounded bg-slate-950/80 text-cyan-300 border border-cyan-500/30">
                        Chunk #{index + 1}
                      </span>
                      <span className="text-xs text-slate-400 font-mono">
                        Chars [{chunk.startIndex} - {chunk.endIndex}]
                      </span>
                    </div>

                    <div className="flex items-center gap-3 font-mono text-xs text-slate-400">
                      <span>Tokens: <strong className="text-white">{chunk.tokenCount}</strong></span>
                      <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px]">
                        {chunkConfig.strategy} Chunker
                      </span>
                    </div>
                  </div>

                  <p className="text-xs font-mono leading-relaxed bg-slate-950/80 p-3.5 rounded-lg border border-slate-800/80 text-slate-200">
                    "{chunk.content}"
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
