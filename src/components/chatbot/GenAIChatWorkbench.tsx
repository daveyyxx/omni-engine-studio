import React, { useState } from 'react';
import { Sparkles, Send, ShieldCheck, FileText, Code2, Copy, Check, Terminal, ExternalLink } from 'lucide-react';
import { INITIAL_CHUNKS, INITIAL_TOOLS } from '../../data/mockKnowledgeBase';
import { runAgentOrchestrationSession } from '../../engine/agentOrchestrator';
import { CreateUIScaffolder } from './CreateUIScaffolder';

export const GenAIChatWorkbench: React.FC = () => {
  const [messages, setMessages] = useState<
    { sender: 'user' | 'assistant'; text: string; citations?: string[]; isDeferredTool?: boolean }[]
  >([
    {
      sender: 'assistant',
      text: 'Hello! I am the OmniEngine Enterprise Assistant. Ask me anything about HR policies, system architecture, or trigger tool workflows.',
    }
  ]);

  const [inputQuery, setInputQuery] = useState('');
  const [activeSubTab, setActiveSubTab] = useState<'chat' | 'create-ui'>('chat');
  const [isProcessing, setIsProcessing] = useState(false);

  const handleSend = () => {
    if (!inputQuery.trim()) return;

    const userMessage = inputQuery;
    setInputQuery('');
    setMessages(prev => [...prev, { sender: 'user', text: userMessage }]);
    setIsProcessing(true);

    setTimeout(() => {
      const result = runAgentOrchestrationSession(userMessage, INITIAL_TOOLS, INITIAL_CHUNKS);
      setIsProcessing(false);

      setMessages(prev => [
        ...prev,
        {
          sender: 'assistant',
          text: result.finalResponse,
          citations: result.retrievedChunks.map(c => c.docTitle),
          isDeferredTool: result.sessionTrace.steps.some(s => s.isDeferredRetrieval)
        }
      ]);
    }, 400);
  };

  return (
    <div className="space-y-6">
      {/* Header Banner */}
      <div className="glass-panel rounded-2xl p-6 border border-cyan-500/20 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Open-Source Create-UI Toolkit & Chat Workbench
              </span>
              <span className="px-2.5 py-1 text-xs font-mono font-semibold rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
                10,000+ Developer Scaffolds
              </span>
            </div>
            <h2 className="font-heading text-2xl font-bold text-white">
              Enterprise GenAI Chatbot Workbench & UI Scaffolder
            </h2>
            <p className="text-slate-400 text-sm mt-1 max-w-2xl">
              Customizable React-based GenAI chatbot interface featuring real-time query processing, inline citations, hallucination mitigation, and developer package exporter.
            </p>
          </div>

          {/* Sub-tab switcher */}
          <div className="flex items-center gap-1 bg-slate-950 p-1.5 rounded-xl border border-slate-800 font-mono text-xs">
            <button
              onClick={() => setActiveSubTab('chat')}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                activeSubTab === 'chat'
                  ? 'bg-indigo-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              Live Chatbot Demo
            </button>
            <button
              onClick={() => setActiveSubTab('create-ui')}
              className={`px-4 py-2 rounded-lg font-bold transition-all ${
                activeSubTab === 'create-ui'
                  ? 'bg-cyan-600 text-white shadow-md'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              UI Scaffolder Code Exporter
            </button>
          </div>
        </div>
      </div>

      {activeSubTab === 'chat' ? (
        /* Chatbot Console */
        <div className="glass-panel rounded-xl border border-slate-800 max-w-4xl mx-auto flex flex-col h-[560px] overflow-hidden shadow-2xl">
          {/* Chat header */}
          <div className="p-4 bg-slate-950/80 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="h-8 w-8 rounded-lg bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center">
                <Sparkles className="w-4 h-4 text-white" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-white">OmniEngine Copilot (React GenAI SDK)</h3>
                <span className="text-[10px] text-emerald-400 font-mono flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  Authenticated: Customer ID • Corpus ID • API Key
                </span>
              </div>
            </div>
            <span className="px-2 py-0.5 text-[10px] font-mono rounded bg-slate-800 text-indigo-300">
              Vercel / Next.js Ready
            </span>
          </div>

          {/* Messages area */}
          <div className="flex-1 p-6 overflow-y-auto space-y-4">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex gap-3 ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                {msg.sender === 'assistant' && (
                  <div className="h-7 w-7 rounded-full bg-indigo-600/30 text-indigo-300 border border-indigo-500/40 flex items-center justify-center text-xs shrink-0 mt-1">
                    AI
                  </div>
                )}

                <div className={`max-w-xl space-y-2 ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`p-4 rounded-2xl text-xs font-mono leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none'
                        : 'bg-slate-950/80 border border-slate-800 text-slate-200 rounded-tl-none'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.citations && msg.citations.length > 0 && (
                    <div className="flex items-center gap-1.5 text-[10px] font-mono text-cyan-400 pl-1">
                      <FileText className="w-3 h-3 text-cyan-400" />
                      <span>Citation:</span>
                      <span className="underline font-semibold text-slate-300">{msg.citations[0]}</span>
                    </div>
                  )}

                  {msg.isDeferredTool && (
                    <div className="text-[10px] font-mono text-purple-300 bg-purple-950/40 px-2 py-0.5 rounded border border-purple-500/30">
                      ⚡ KB-as-a-Tool deferred retrieval executed
                    </div>
                  )}
                </div>
              </div>
            ))}

            {isProcessing && (
              <div className="flex gap-2 text-xs font-mono text-indigo-400 items-center">
                <Sparkles className="w-4 h-4 animate-spin text-cyan-400" />
                Querying hybrid dense+BM25 index...
              </div>
            )}
          </div>

          {/* Input Bar */}
          <div className="p-4 bg-slate-950/80 border-t border-slate-800 flex gap-2">
            <input
              type="text"
              value={inputQuery}
              onChange={(e) => setInputQuery(e.target.value)}
              onKeyDown={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Ask a question (e.g. 'What is the PTO leave policy?' or 'Create a Jira ticket')..."
              className="flex-1 bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 text-xs text-white focus:outline-none focus:border-indigo-500 font-mono"
            />
            <button
              onClick={handleSend}
              className="px-5 py-3 bg-gradient-to-r from-indigo-600 to-cyan-600 hover:from-indigo-500 hover:to-cyan-500 text-white rounded-xl font-bold text-xs flex items-center gap-1.5 shadow-md shadow-indigo-600/20"
            >
              <Send className="w-4 h-4" /> Send
            </button>
          </div>
        </div>
      ) : (
        /* Create-UI Code Scaffolder */
        <CreateUIScaffolder />
      )}
    </div>
  );
};
