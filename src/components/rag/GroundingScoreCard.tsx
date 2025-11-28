import React, { useState } from 'react';
import { ShieldCheck, AlertTriangle, CheckCircle, RefreshCw, Cpu, FileCheck } from 'lucide-react';
import { FCSResult, DocumentChunk } from '../../types/rag';
import { evaluateFactualConsistency } from '../../engine/hhemEvaluator';
import { INITIAL_CHUNKS } from '../../data/mockKnowledgeBase';

export const GroundingScoreCard: React.FC = () => {
  const [responseText, setResponseText] = useState(
    'New employees must complete SOC-2 security training within 14 calendar days of employment. Workday accounts are scaffolded automatically upon HR ticket approval. Employees receive 90 days of fully paid sabbatical leave every quarter.'
  );

  const [retrievedChunks] = useState<DocumentChunk[]>(INITIAL_CHUNKS);

  const fcsResult: FCSResult = evaluateFactualConsistency(responseText, retrievedChunks);

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-emerald-500/20 bg-gradient-to-r from-slate-900 via-emerald-950/30 to-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                HHEM Backend Factuality Guardrail
              </span>
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                TensorFlow Serving + FastAPI
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Hallucination Evaluation Module (HHEM & FCS)
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Evaluates RAG model responses against source knowledge base context to compute real-time Factual Consistency Scores (FCS) and flag hallucination risks.
            </p>
          </div>

          <div className="flex items-center gap-4 bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
            <div className="text-center">
              <div className="text-xs text-slate-400 font-medium">FCS Factuality Score</div>
              <div className={`text-2xl font-mono font-bold ${
                fcsResult.overallScore >= 80 ? 'text-emerald-400' : fcsResult.overallScore >= 60 ? 'text-amber-400' : 'text-rose-400'
              }`}>
                {fcsResult.overallScore}%
              </div>
            </div>
            <div className="h-8 w-px bg-slate-800" />
            <div className="text-center">
              <div className="text-xs text-slate-400 font-medium">Hallucination Risk</div>
              <div className={`text-sm font-bold font-mono px-2 py-0.5 rounded mt-1 ${
                fcsResult.hallucinationRisk === 'Low'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  : fcsResult.hallucinationRisk === 'Medium'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                  : 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
              }`}>
                {fcsResult.hallucinationRisk} Risk
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Input Response Sandbox */}
        <div className="lg:col-span-5 space-y-4">
          <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-3">
            <label className="text-xs font-semibold text-slate-300 flex items-center justify-between">
              <span className="flex items-center gap-2">
                <FileCheck className="w-4 h-4 text-emerald-400" />
                ENTER LLM RESPONSE TO EVALUATE
              </span>
              <span className="text-[10px] text-slate-400 font-mono">FCS Evaluator</span>
            </label>
            <textarea
              rows={6}
              value={responseText}
              onChange={(e) => setResponseText(e.target.value)}
              placeholder="Paste generated response text to score factual grounding against retrieved KB..."
              className="w-full bg-slate-950/80 border border-slate-700/80 rounded-lg p-3 text-xs font-mono text-white focus:outline-none focus:border-emerald-500 shadow-inner"
            />
            
            <div className="flex gap-2">
              <button
                onClick={() => setResponseText(
                  'New employees must complete SOC-2 security awareness training within the first 14 calendar days of employment. Workday accounts are scaffolded automatically upon HR ticket approval.'
                )}
                className="flex-1 py-2 text-[11px] font-semibold bg-emerald-950/50 hover:bg-emerald-900/60 text-emerald-300 border border-emerald-500/30 rounded-lg transition-all"
              >
                Load Grounded Sample (100%)
              </button>
              <button
                onClick={() => setResponseText(
                  'New employees receive 90 days of paid vacation per quarter and free luxury sports cars upon joining the enterprise team.'
                )}
                className="flex-1 py-2 text-[11px] font-semibold bg-rose-950/50 hover:bg-rose-900/60 text-rose-300 border border-rose-500/30 rounded-lg transition-all"
              >
                Load Hallucinated Sample (0%)
              </button>
            </div>
          </div>
        </div>

        {/* Right Column: Grounding Claims Inspector */}
        <div className="lg:col-span-7 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-white flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Sentence-by-Sentence Grounding Matrix ({fcsResult.groundedSentences} / {fcsResult.totalSentences} Grounded)
            </h3>
            <span className="text-xs font-mono text-slate-400">
              Cross-Encoder Verification
            </span>
          </div>

          <div className="space-y-3">
            {fcsResult.claims.map((claim, index) => (
              <div
                key={index}
                className={`glass-panel p-4 rounded-xl border transition-all ${
                  claim.isGrounded
                    ? 'border-emerald-500/30 bg-emerald-950/20 text-slate-200'
                    : 'border-rose-500/40 bg-rose-950/20 text-slate-200'
                }`}
              >
                <div className="flex items-start justify-between gap-3 mb-2">
                  <div className="flex items-center gap-2">
                    {claim.isGrounded ? (
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    ) : (
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                    )}
                    <span className="text-xs font-semibold text-white">Statement #{index + 1}</span>
                  </div>

                  <div className="flex items-center gap-2 font-mono text-xs">
                    <span className={`px-2 py-0.5 rounded font-bold ${
                      claim.isGrounded ? 'bg-emerald-500/20 text-emerald-300' : 'bg-rose-500/20 text-rose-300'
                    }`}>
                      {claim.isGrounded ? 'GROUNDED' : 'UNGROUNDED (HALLUCINATION)'}
                    </span>
                    <span className="text-slate-400">Confidence: {(claim.confidence * 100).toFixed(0)}%</span>
                  </div>
                </div>

                <p className="text-xs font-mono bg-slate-950/80 p-3 rounded-lg border border-slate-800 text-slate-200">
                  "{claim.statement}"
                </p>

                {claim.matchedSnippet && (
                  <div className="mt-2 text-[11px] text-slate-400 font-mono flex items-center gap-1">
                    <span className="text-emerald-400 font-semibold">Matched Source Context:</span> "{claim.matchedSnippet}"
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
