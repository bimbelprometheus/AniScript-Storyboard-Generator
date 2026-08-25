import React from 'react';
import { Clapperboard, Sparkles, Database, Code, PlusCircle, Terminal } from 'lucide-react';

interface HeaderProps {
  onNewStoryboard: () => void;
  onOpenSaved: () => void;
  onOpenCode: () => void;
  onOpenPresets: () => void;
  savedCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  onNewStoryboard,
  onOpenSaved,
  onOpenCode,
  onOpenPresets,
  savedCount
}) => {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#222] bg-[#0a0a0a]/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-4">
          {/* Logo & Brand */}
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded bg-[#f27d26] font-bold text-black shadow-md shadow-[#f27d26]/10">
              <span className="font-mono text-base font-black">L</span>
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-base font-semibold tracking-tight text-[#e0e0e0] sm:text-lg">
                  Lumina <span className="font-light text-[#777]">Storyboard Engine</span>
                </span>
                <span className="hidden rounded border border-[#333] bg-[#141414] px-2 py-0.5 text-[10px] font-mono text-[#f27d26] sm:inline-flex items-center gap-1">
                  GEMINI-2.5-FLASH
                </span>
              </div>
              <p className="hidden text-[11px] text-[#777] sm:block">
                Astro SSR & @astrojs/cloudflare Architecture
              </p>
            </div>
          </div>

          {/* System Status & Action Buttons */}
          <div className="flex items-center gap-3 sm:gap-5">
            {/* Status Pills */}
            <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono uppercase tracking-widest text-[#666]">
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                <span>KV: CONNECTED</span>
              </div>
              <div className="flex items-center gap-1.5">
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500"></span>
                <span>D1: STABLE</span>
              </div>
            </div>

            {/* Presets Button */}
            <button
              id="btn-presets"
              onClick={onOpenPresets}
              className="inline-flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#f27d26] hover:text-white"
              title="Pilih contoh ide cerita animasi"
            >
              <Sparkles className="h-3.5 w-3.5 text-[#f27d26]" />
              <span className="hidden sm:inline">Preset</span> Ide
            </button>

            {/* Saved in KV Button */}
            <button
              id="btn-saved-kv"
              onClick={onOpenSaved}
              className="inline-flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-medium text-[#ccc] transition-colors hover:border-[#f27d26] hover:text-white"
              title="Buka storyboard yang tersimpan di Cloudflare KV"
            >
              <Database className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden sm:inline">KV</span> Store
              {savedCount > 0 && (
                <span className="ml-0.5 rounded bg-[#f27d26]/20 px-1.5 py-0.2 text-[10px] font-mono font-bold text-[#f27d26] border border-[#f27d26]/30">
                  {savedCount}
                </span>
              )}
            </button>

            {/* Astro SSR Code Button */}
            <button
              id="btn-astro-code"
              onClick={onOpenCode}
              className="inline-flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-medium text-[#e0e0e0] transition-colors hover:border-[#f27d26] hover:text-[#f27d26]"
              title="Lihat kode Astro SSR & @astrojs/cloudflare adapter"
            >
              <Code className="h-3.5 w-3.5 text-[#f27d26]" />
              <span className="hidden md:inline font-mono">ASTRO SSR v4.12</span>
            </button>

            {/* New Storyboard Action Button */}
            <button
              id="btn-new-storyboard"
              onClick={onNewStoryboard}
              className="inline-flex items-center gap-1.5 rounded bg-[#f27d26] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-black shadow-sm transition-all hover:bg-[#ff8c3a] active:scale-95"
            >
              <PlusCircle className="h-3.5 w-3.5" />
              <span>Buat Baru</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

