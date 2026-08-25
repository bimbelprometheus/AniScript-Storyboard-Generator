import React, { useState } from 'react';
import { Storyboard } from '../types';
import { SceneCard } from './SceneCard';
import { TimelineView } from './TimelineView';
import { ScreenplayView } from './ScreenplayView';
import {
  Film,
  Layers,
  Clock,
  Palette,
  Users,
  Download,
  Copy,
  Check,
  Code,
  Bookmark,
  CheckCircle2
} from 'lucide-react';
import { copyToClipboard } from '../utils/promptFormatter';
import confetti from 'canvas-confetti';

interface StoryboardViewProps {
  storyboard: Storyboard;
  onOpenBatchExport: () => void;
  onOpenCode: () => void;
  onSaveToKV: () => void;
  onNewStoryboard: () => void;
  isSaving?: boolean;
}

export const StoryboardView: React.FC<StoryboardViewProps> = ({
  storyboard,
  onOpenBatchExport,
  onOpenCode,
  onSaveToKV,
  onNewStoryboard,
  isSaving
}) => {
  const [activeTab, setActiveTab] = useState<'cards' | 'timeline' | 'screenplay'>('cards');
  const [savedNotification, setSavedNotification] = useState(false);
  const [copiedSummary, setCopiedSummary] = useState(false);

  const handleManualSave = () => {
    onSaveToKV();
    setSavedNotification(true);
    try {
      confetti({
        particleCount: 20,
        spread: 35,
        origin: { y: 0.8 },
        colors: ['#f27d26', '#ffffff']
      });
    } catch (e) {}
    setTimeout(() => setSavedNotification(false), 2500);
  };

  const handleCopySummary = async () => {
    const summaryText = `${storyboard.title.toUpperCase()}\nGenre: ${storyboard.genre} | Style: ${storyboard.artStyle}\nDuration: ${storyboard.targetDuration} (${storyboard.scenes.length} Scenes)\n\nLOGLINE:\n${storyboard.logline}\n\nSYNOPSIS:\n${storyboard.synopsis}`;
    const success = await copyToClipboard(summaryText);
    if (success) {
      setCopiedSummary(true);
      setTimeout(() => setCopiedSummary(false), 2000);
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Overview Hero Card */}
      <div className="relative overflow-hidden rounded-lg border border-[#222] bg-[#0a0a0a] p-6 sm:p-8 shadow-2xl">
        <div className="relative z-10 space-y-6">
          {/* Badges & Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-[#f27d26]/10 border border-[#f27d26]/30 px-2.5 py-1 text-xs font-mono font-bold text-[#f27d26]">
                {storyboard.artStyle}
              </span>
              <span className="rounded bg-[#141414] border border-[#222] px-2.5 py-1 text-xs font-mono text-[#ccc]">
                {storyboard.genre}
              </span>
              <span className="rounded bg-[#141414] border border-[#222] px-2.5 py-1 text-xs text-[#888] flex items-center gap-1 font-mono">
                <Clock className="h-3 w-3 text-[#f27d26]" />
                {storyboard.totalDurationSeconds}s Total
              </span>
              <span className="rounded bg-[#141414] border border-[#222] px-2.5 py-1 text-xs font-mono text-[#888]">
                AR: {storyboard.aspectRatio}
              </span>
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleManualSave}
                className="flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3.5 py-1.5 text-xs font-semibold text-[#ccc] hover:border-emerald-500 hover:text-emerald-400 transition-colors shadow-sm"
              >
                {savedNotification ? (
                  <>
                    <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Tersimpan di KV</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Simpan ke KV</span>
                  </>
                )}
              </button>

              <button
                type="button"
                onClick={onOpenBatchExport}
                className="flex items-center gap-1.5 rounded bg-[#f27d26] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-black shadow-md hover:bg-[#ff8c3a] transition-all"
              >
                <Download className="h-3.5 w-3.5" />
                <span>Batch Export Prompts</span>
              </button>
            </div>
          </div>

          {/* Title & Logline */}
          <div className="space-y-2">
            <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#e0e0e0]">
              {storyboard.title}
            </h1>
            <p className="text-sm sm:text-base font-normal text-[#999] leading-relaxed max-w-4xl italic">
              "{storyboard.logline}"
            </p>
          </div>

          {/* Synopsis */}
          <div className="rounded border border-[#222] bg-[#111] p-4 sm:p-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f27d26]">
                Sinopsis Animasi
              </h3>
              <button
                type="button"
                onClick={handleCopySummary}
                className="text-[11px] text-[#777] hover:text-[#f27d26] flex items-center gap-1 font-mono transition-colors"
              >
                {copiedSummary ? <Check className="h-3 w-3 text-emerald-400" /> : <Copy className="h-3 w-3" />}
                {copiedSummary ? 'Tersalin' : 'Copy Sinopsis'}
              </button>
            </div>
            <p className="text-xs sm:text-sm text-[#ccc] leading-relaxed">
              {storyboard.synopsis}
            </p>
          </div>

          {/* Character Roster & Color Palette Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 pt-2">
            {/* Characters */}
            <div className="lg:col-span-2 rounded border border-[#222] bg-[#0d0d0d] p-4">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777] mb-2.5 flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-[#f27d26]" /> Karakter Utama
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {storyboard.characters.map((c, idx) => (
                  <div
                    key={idx}
                    className="rounded border border-[#222] bg-[#111] p-3 space-y-1"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-xs text-[#e0e0e0]">{c.name}</span>
                      <span className="text-[10px] font-mono rounded bg-[#1a1a1a] px-1.5 py-0.5 text-[#f27d26] border border-[#333]">
                        {c.role}
                      </span>
                    </div>
                    <p className="text-[11px] text-[#888] leading-normal">{c.visualDescription}</p>
                    {c.personality && (
                      <p className="text-[10px] text-[#666] italic">Sifat: {c.personality}</p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Color Palette */}
            <div className="rounded border border-[#222] bg-[#0d0d0d] p-4 flex flex-col justify-between">
              <div>
                <h4 className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#777] mb-2.5 flex items-center gap-1.5">
                  <Palette className="h-3.5 w-3.5 text-[#f27d26]" /> Color Script & Palette
                </h4>
                <div className="space-y-2">
                  {storyboard.colorPalette.map((color, idx) => (
                    <div key={idx} className="flex items-center gap-2.5 text-xs">
                      <div
                        className="h-6 w-8 rounded border border-[#333] shadow-sm shrink-0"
                        style={{ backgroundColor: color.hex }}
                      />
                      <div className="truncate">
                        <span className="font-bold text-[#e0e0e0]">{color.name}</span>
                        <span className="font-mono text-[10px] text-[#666] ml-1.5">{color.hex}</span>
                        <p className="text-[10px] text-[#777] truncate">{color.mood}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main View Switcher Tabs */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-[#222] pb-4">
        <div className="flex items-center rounded bg-[#111] p-1 border border-[#222]">
          <button
            id="tab-scene-cards"
            onClick={() => setActiveTab('cards')}
            className={`flex items-center gap-2 rounded px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'cards'
                ? 'bg-[#f27d26] text-black shadow-md'
                : 'text-[#777] hover:text-[#ccc]'
            }`}
          >
            <Layers className="h-3.5 w-3.5" />
            <span>Kartu Adegan ({storyboard.scenes.length})</span>
          </button>

          <button
            id="tab-timeline"
            onClick={() => setActiveTab('timeline')}
            className={`flex items-center gap-2 rounded px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'timeline'
                ? 'bg-[#f27d26] text-black shadow-md'
                : 'text-[#777] hover:text-[#ccc]'
            }`}
          >
            <Clock className="h-3.5 w-3.5" />
            <span>Timeline & Pacing</span>
          </button>

          <button
            id="tab-screenplay"
            onClick={() => setActiveTab('screenplay')}
            className={`flex items-center gap-2 rounded px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider transition-all ${
              activeTab === 'screenplay'
                ? 'bg-[#f27d26] text-black shadow-md'
                : 'text-[#777] hover:text-[#ccc]'
            }`}
          >
            <Film className="h-3.5 w-3.5" />
            <span>Naskah / Script</span>
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenCode}
            className="flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-medium text-[#ccc] hover:border-[#f27d26] hover:text-[#f27d26] transition-colors"
          >
            <Code className="h-3.5 w-3.5 text-[#f27d26]" />
            <span className="font-mono">ASTRO SSR // CODE</span>
          </button>
        </div>
      </div>

      {/* Tab Views Content */}
      {activeTab === 'cards' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {storyboard.scenes.map((scene) => (
            <SceneCard
              key={scene.sceneNumber}
              scene={scene}
              artStyle={storyboard.artStyle}
              aspectRatio={storyboard.aspectRatio}
              colorPalette={storyboard.colorPalette}
            />
          ))}
        </div>
      )}

      {activeTab === 'timeline' && <TimelineView storyboard={storyboard} />}

      {activeTab === 'screenplay' && <ScreenplayView storyboard={storyboard} />}
    </div>
  );
};

