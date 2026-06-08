import React, { useState } from 'react';
import { Code2, Copy, Check, Terminal, Sparkles, Layers, Sliders } from 'lucide-react';

export const CreateUIScaffolder: React.FC = () => {
  const [customerId, setCustomerId] = useState('cust_enterprise_uba_99');
  const [corpusId, setCorpusId] = useState('corpus_hr_knowledge_base');
  const [apiKey, setApiKey] = useState('sk_live_9f81a7402b11');
  const [primaryTheme, setPrimaryTheme] = useState('indigo');
  const [copied, setCopied] = useState(false);

  const generatedReactCode = `import React from 'react';
import { GenAIChatbot } from '@omniengine/create-ui';

export default function EnterpriseChatWidget() {
  return (
    <GenAIChatbot
      config={{
        customerId: "${customerId}",
        corpusId: "${corpusId}",
        apiKey: "${apiKey}",
        theme: "${primaryTheme}",
        enableHybridSearch: true,
        enableFactualityCheck: true,
        citationMode: "inline-popover"
      }}
      onQuery={(query, metrics) => {
        console.log(\`Processed query: \${query} in \${metrics.latencyMs}ms\`);
      }}
    />
  );
}`;

  const generatedNpmCommand = `npx create-genai-ui my-rag-copilot \\
  --customer-id "${customerId}" \\
  --corpus-id "${corpusId}" \\
  --api-key "${apiKey}" \\
  --theme ${primaryTheme}`;

  const handleCopy = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      {/* Left Column: UI Customizer */}
      <div className="lg:col-span-5 glass-panel p-6 rounded-xl border border-slate-800 space-y-5">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Sliders className="w-4 h-4 text-cyan-400" />
          Scaffold Package Parameters
        </h3>

        <div className="space-y-3 font-mono text-xs">
          <div>
            <label className="text-slate-300 font-semibold mb-1 block">Customer ID</label>
            <input
              type="text"
              value={customerId}
              onChange={(e) => setCustomerId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold mb-1 block">Corpus ID</label>
            <input
              type="text"
              value={corpusId}
              onChange={(e) => setCorpusId(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold mb-1 block">API Key</label>
            <input
              type="text"
              value={apiKey}
              onChange={(e) => setApiKey(e.target.value)}
              className="w-full bg-slate-950 border border-slate-700 rounded-lg p-2.5 text-white focus:outline-none focus:border-cyan-500"
            />
          </div>

          <div>
            <label className="text-slate-300 font-semibold mb-1 block">Theme Palette</label>
            <div className="grid grid-cols-4 gap-2">
              {['indigo', 'cyan', 'emerald', 'purple'].map((theme) => (
                <button
                  key={theme}
                  onClick={() => setPrimaryTheme(theme)}
                  className={`py-2 rounded-lg text-[11px] font-bold capitalize border ${
                    primaryTheme === theme
                      ? 'bg-slate-800 text-white border-cyan-400'
                      : 'bg-slate-950 text-slate-400 border-slate-800'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Right Column: Code Snippet & CLI Exporter */}
      <div className="lg:col-span-7 space-y-4">
        {/* CLI Command */}
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Terminal className="w-4 h-4 text-cyan-400" />
              CLI Scaffolder One-Liner
            </span>
            <button
              onClick={() => handleCopy(generatedNpmCommand)}
              className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied!' : 'Copy Command'}
            </button>
          </div>
          <pre className="bg-slate-950 p-3.5 rounded-lg border border-slate-800 font-mono text-xs text-cyan-300 overflow-x-auto">
            {generatedNpmCommand}
          </pre>
        </div>

        {/* React Component Code */}
        <div className="glass-panel p-5 rounded-xl border border-slate-800 space-y-2">
          <div className="flex justify-between items-center text-xs font-mono">
            <span className="text-indigo-400 font-bold flex items-center gap-1.5">
              <Code2 className="w-4 h-4 text-indigo-400" />
              React / Next.js Component Snippet
            </span>
            <button
              onClick={() => handleCopy(generatedReactCode)}
              className="text-slate-400 hover:text-white flex items-center gap-1 text-[11px]"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              {copied ? 'Copied Code!' : 'Copy Code'}
            </button>
          </div>
          <pre className="bg-slate-950 p-4 rounded-lg border border-slate-800 font-mono text-xs text-indigo-200 overflow-x-auto">
            {generatedReactCode}
          </pre>
        </div>
      </div>
    </div>
  );
};
