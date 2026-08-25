import React, { useState } from 'react';
import { ASTRO_CLOUDFLARE_CODEBASE, AstroCodeFile } from '../data/astroTemplates';
import { X, Code, Copy, Check, FileCode, Server, Database, Cloud } from 'lucide-react';
import { copyToClipboard } from '../utils/promptFormatter';

interface CloudflareCodeModalProps {
  onClose: () => void;
}

export const CloudflareCodeModal: React.FC<CloudflareCodeModalProps> = ({ onClose }) => {
  const [selectedFile, setSelectedFile] = useState<AstroCodeFile>(ASTRO_CLOUDFLARE_CODEBASE[1]); // Default to api/generate-storyboard.ts
  const [copied, setCopied] = useState(false);

  const handleCopyCode = async () => {
    const success = await copyToClipboard(selectedFile.code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="flex max-h-[92vh] w-full max-w-5xl flex-col rounded-lg border border-[#222] bg-[#0a0a0a] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#222] bg-[#080808] px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#f27d26]/10 border border-[#f27d26]/30 text-[#f27d26]">
              <Cloud className="h-5 w-5" />
            </div>
            <div>
              <h3 className="text-base font-bold text-[#e0e0e0] flex items-center gap-2 font-mono">
                ASTRO SSR // @ASTROJS/CLOUDFLARE
              </h3>
              <p className="text-xs text-[#777]">
                Struktur kode serverless endpoint, Gemini 2.5 Flash SDK, dan Cloudflare KV/D1 runtime locals.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1.5 text-[#777] hover:bg-[#141414] hover:text-[#e0e0e0] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Info Highlights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 border-b border-[#222] bg-[#0c0c0c] p-4 text-xs">
          <div className="flex items-start gap-2.5 rounded bg-[#111] p-2.5 border border-[#222]">
            <Server className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#e0e0e0] block">Astro SSR Serverless</span>
              <p className="text-[11px] text-[#777]">Mode `output: 'server'` dengan `@astrojs/cloudflare` adapter untuk edge latency minimum.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded bg-[#111] p-2.5 border border-[#222]">
            <Database className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#e0e0e0] block">Cloudflare KV & D1 Bindings</span>
              <p className="text-[11px] text-[#777]">Diakses langsung lewat `Astro.locals.runtime.env.STORYBOARD_KV` untuk cache dan penyimpanan cepat.</p>
            </div>
          </div>

          <div className="flex items-start gap-2.5 rounded bg-[#111] p-2.5 border border-[#222]">
            <Code className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
            <div>
              <span className="font-bold text-[#e0e0e0] block">Gemini 2.5 Flash SDK</span>
              <p className="text-[11px] text-[#777]">Menggunakan official `@google/genai` dengan responseSchema structured object untuk output JSON terjamin.</p>
            </div>
          </div>
        </div>

        {/* Main Explorer */}
        <div className="flex flex-1 flex-col md:flex-row overflow-hidden">
          {/* File Sidebar */}
          <div className="w-full md:w-64 border-b md:border-b-0 md:border-r border-[#222] bg-[#080808] p-3 space-y-1 overflow-y-auto">
            <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-[#666]">
              Astro Architecture Files
            </div>
            {ASTRO_CLOUDFLARE_CODEBASE.map((file) => {
              const isSelected = selectedFile.filename === file.filename;
              return (
                <button
                  key={file.filename}
                  onClick={() => setSelectedFile(file)}
                  className={`flex w-full items-center gap-2 rounded px-3 py-2 text-left text-xs font-mono transition-colors ${
                    isSelected
                      ? 'bg-[#1a1a1a] text-[#f27d26] border border-[#f27d26]/40 font-bold'
                      : 'text-[#888] hover:bg-[#111] hover:text-[#ccc]'
                  }`}
                >
                  <FileCode className="h-4 w-4 shrink-0 text-[#666]" />
                  <span className="truncate">{file.filename}</span>
                </button>
              );
            })}
          </div>

          {/* Code Viewer */}
          <div className="flex flex-1 flex-col overflow-hidden bg-[#050505]">
            {/* File Header */}
            <div className="flex items-center justify-between border-b border-[#222] bg-[#0d0d0d] px-4 py-2.5">
              <div>
                <span className="font-mono text-xs font-bold text-[#f27d26]">
                  {selectedFile.filename}
                </span>
                <p className="text-[11px] text-[#777]">{selectedFile.description}</p>
              </div>
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 rounded border border-[#333] bg-[#141414] px-3 py-1.5 text-xs font-mono font-semibold text-[#ccc] hover:border-[#f27d26] hover:text-[#f27d26] transition-colors"
              >
                {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
                <span>{copied ? 'Tersalin' : 'Copy File'}</span>
              </button>
            </div>

            {/* Code Content */}
            <div className="flex-1 overflow-auto p-4">
              <pre className="font-mono text-xs text-[#ccc] leading-relaxed select-all">
                <code>{selectedFile.code}</code>
              </pre>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

