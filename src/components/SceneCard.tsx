import React, { useState } from 'react';
import { Scene, ColorSwatch, PromptTargetFormat } from '../types';
import { SceneVisualGenerator } from './SceneVisualGenerator';
import { formatPromptForAI, copyToClipboard } from '../utils/promptFormatter';
import {
  Copy,
  Check,
  Camera,
  Film,
  Volume2,
  MessageSquare,
  Sparkles,
  ChevronDown,
  Clock,
  Compass,
  User,
  Info
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SceneCardProps {
  scene: Scene;
  artStyle: string;
  aspectRatio: string;
  colorPalette: ColorSwatch[];
  onPromptCopied?: (text: string) => void;
}

export const SceneCard: React.FC<SceneCardProps> = ({
  scene,
  artStyle,
  aspectRatio,
  colorPalette,
  onPromptCopied
}) => {
  const [copiedFormat, setCopiedFormat] = useState<string | null>(null);
  const [showDropdown, setShowDropdown] = useState(false);
  const [activePromptTab, setActivePromptTab] = useState<PromptTargetFormat>('raw');

  const handleCopy = async (format: PromptTargetFormat = 'raw', e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    const formatted = formatPromptForAI(scene, artStyle, aspectRatio, format);
    const success = await copyToClipboard(formatted);
    if (success) {
      setCopiedFormat(format);
      setShowDropdown(false);
      if (onPromptCopied) onPromptCopied(formatted);

      // Trigger subtle celebration confetti
      try {
        confetti({
          particleCount: 20,
          spread: 35,
          origin: { y: 0.8 },
          colors: ['#f27d26', '#ffffff', '#ff8c3a']
        });
      } catch (err) {
        // silent catch
      }

      setTimeout(() => {
        setCopiedFormat(null);
      }, 2500);
    }
  };

  const currentFormattedPrompt = formatPromptForAI(scene, artStyle, aspectRatio, activePromptTab);

  return (
    <div
      id={`scene-card-${scene.sceneNumber}`}
      className="flex flex-col overflow-hidden rounded-lg border border-[#222] bg-[#0a0a0a] shadow-xl transition-all duration-200 hover:border-[#333]"
    >
      {/* Header Bar */}
      <div className="flex items-center justify-between border-b border-[#222] bg-[#0d0d0d] px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2.5">
          <span className="flex h-7 w-7 items-center justify-center rounded bg-[#141414] font-mono text-xs font-bold text-[#f27d26] border border-[#222]">
            {String(scene.sceneNumber).padStart(2, '0')}
          </span>
          <div>
            <h3 className="text-sm font-bold text-[#e0e0e0] sm:text-base line-clamp-1">
              {scene.title}
            </h3>
            <span className="text-[11px] text-[#777] flex items-center gap-1">
              <Compass className="h-3 w-3 text-[#555]" /> {scene.setting}
            </span>
          </div>
        </div>

        {/* Duration badge */}
        <div className="flex items-center gap-1.5 rounded bg-[#141414] px-2.5 py-1 text-xs font-mono text-[#888] border border-[#222]">
          <Clock className="h-3 w-3 text-[#f27d26]" />
          <span>{scene.durationSeconds}s</span>
        </div>
      </div>

      {/* Main Content Body */}
      <div className="p-4 sm:p-5 space-y-4 flex-1 flex flex-col justify-between">
        {/* Top Section: Visual Preview + Camera & Shot Badges */}
        <div>
          <SceneVisualGenerator
            scene={scene}
            artStyle={artStyle}
            aspectRatio={aspectRatio}
            colorPalette={colorPalette}
          />

          {/* Camera and Shot Tags */}
          <div className="mt-3 flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1 rounded bg-[#141414] border border-[#222] px-2.5 py-1 text-xs font-mono text-[#ccc]">
              <Camera className="h-3 w-3 text-[#f27d26]" />
              {scene.shotType}
            </span>

            <span className="inline-flex items-center gap-1 rounded bg-[#141414] border border-[#222] px-2.5 py-1 text-xs font-mono text-[#ccc]">
              <Film className="h-3 w-3 text-[#f27d26]" />
              {scene.cameraMovement}
            </span>

            {scene.charactersInvolved && scene.charactersInvolved.length > 0 && (
              <span className="inline-flex items-center gap-1 rounded bg-[#141414] border border-[#222] px-2.5 py-1 text-xs text-[#888]">
                <User className="h-3 w-3 text-[#666]" />
                {scene.charactersInvolved.join(', ')}
              </span>
            )}
          </div>

          {/* Action Description */}
          <div className="mt-3.5">
            <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#777] mb-1">
              Aksi & Arahan Sinematografi
            </h4>
            <p className="text-xs text-[#ccc] leading-relaxed bg-[#111] rounded p-3 border border-[#222]">
              {scene.actionDescription}
            </p>
          </div>

          {/* Dialogue Section (if any) */}
          {scene.dialogue && scene.dialogue.length > 0 && (
            <div className="mt-3">
              <h4 className="text-[10px] font-bold uppercase tracking-[0.15em] text-[#777] mb-1.5 flex items-center gap-1">
                <MessageSquare className="h-3 w-3 text-[#f27d26]" /> Dialog
              </h4>
              <div className="space-y-1.5">
                {scene.dialogue.map((d, i) => (
                  <div
                    key={i}
                    className="flex flex-col text-xs rounded bg-[#111] border border-[#222] p-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[#f27d26]">{d.speaker}</span>
                      {d.emotion && (
                        <span className="text-[10px] text-[#777] italic">
                          ({d.emotion})
                        </span>
                      )}
                    </div>
                    <p className="text-[#ccc] mt-0.5 font-sans">"{d.text}"</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Audio Cues */}
          {scene.audioCues && (
            <div className="mt-3 flex items-start gap-2 rounded bg-[#111] p-2.5 text-[11px] border border-[#222]">
              <Volume2 className="h-4 w-4 text-[#f27d26] shrink-0 mt-0.5" />
              <div className="space-y-0.5 text-[#888]">
                <div>
                  <span className="font-mono text-[#f27d26]">BGM:</span> {scene.audioCues.bgm}
                </div>
                <div>
                  <span className="font-mono text-[#ff8c3a]">SFX:</span> {scene.audioCues.sfx}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Section: Visual AI Prompt Box + Copy Button */}
        <div className="mt-4 pt-3 border-t border-[#222]">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-1.5">
              <Sparkles className="h-3.5 w-3.5 text-[#f27d26]" />
              <span className="text-xs font-bold uppercase tracking-wider text-[#e0e0e0]">
                Visual AI Prompt (English)
              </span>
            </div>

            {/* Prompt Format Selector Tabs */}
            <div className="flex items-center rounded bg-[#141414] p-0.5 border border-[#222] text-[10px] font-mono">
              <button
                type="button"
                onClick={() => setActivePromptTab('raw')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activePromptTab === 'raw'
                    ? 'bg-[#f27d26] text-black font-bold'
                    : 'text-[#777] hover:text-[#e0e0e0]'
                }`}
              >
                Standard
              </button>
              <button
                type="button"
                onClick={() => setActivePromptTab('midjourney')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activePromptTab === 'midjourney'
                    ? 'bg-[#f27d26] text-black font-bold'
                    : 'text-[#777] hover:text-[#e0e0e0]'
                }`}
              >
                Midjourney
              </button>
              <button
                type="button"
                onClick={() => setActivePromptTab('sora_runway')}
                className={`px-2 py-0.5 rounded transition-colors ${
                  activePromptTab === 'sora_runway'
                    ? 'bg-[#f27d26] text-black font-bold'
                    : 'text-[#777] hover:text-[#e0e0e0]'
                }`}
              >
                Video AI
              </button>
            </div>
          </div>

          {/* Prompt Display Box */}
          <div className="relative rounded border border-[#1a1a1a] bg-black p-3 shadow-inner">
            <p className="text-xs font-mono text-[#f27d26]/90 leading-relaxed break-words select-all">
              {currentFormattedPrompt}
            </p>
          </div>

          {/* Action Buttons: Prominent Copy Prompt */}
          <div className="mt-3 flex items-center gap-2">
            <button
              id={`btn-copy-scene-${scene.sceneNumber}`}
              type="button"
              onClick={(e) => handleCopy(activePromptTab, e)}
              className={`flex-1 flex items-center justify-center gap-2 rounded py-2.5 px-4 text-xs font-bold uppercase tracking-wider transition-all shadow-md active:scale-98 ${
                copiedFormat
                  ? 'bg-emerald-600 text-white'
                  : 'bg-[#f27d26] text-black hover:bg-[#ff8c3a]'
              }`}
            >
              {copiedFormat ? (
                <>
                  <Check className="h-4 w-4 text-white" />
                  <span>Prompt Berhasil Di-copy!</span>
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  <span>Copy Prompt ({activePromptTab.toUpperCase()})</span>
                </>
              )}
            </button>

            {/* Dropdown Options */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setShowDropdown(!showDropdown)}
                className="flex items-center justify-center rounded border border-[#222] bg-[#141414] p-2.5 text-[#ccc] hover:border-[#f27d26] hover:text-white transition-colors"
                title="Pilih format generator AI lainnya"
              >
                <ChevronDown className="h-4 w-4" />
              </button>

              {showDropdown && (
                <div className="absolute right-0 bottom-full mb-2 w-56 rounded border border-[#222] bg-[#111] p-1.5 shadow-2xl z-30 space-y-1">
                  <div className="px-2 py-1 text-[10px] font-mono font-bold uppercase text-[#666]">
                    Format Generator
                  </div>
                  <button
                    type="button"
                    onClick={(e) => handleCopy('midjourney', e)}
                    className="flex w-full items-center justify-between rounded px-2.5 py-1.5 text-xs text-[#ccc] hover:bg-[#f27d26] hover:text-black font-mono transition-colors"
                  >
                    <span>Midjourney v6.1 / Niji 6</span>
                    <span className="text-[10px] opacity-70">--ar {aspectRatio}</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleCopy('flux', e)}
                    className="flex w-full items-center justify-between rounded px-2.5 py-1.5 text-xs text-[#ccc] hover:bg-[#f27d26] hover:text-black font-mono transition-colors"
                  >
                    <span>Flux.1 / SDXL</span>
                    <span className="text-[10px] opacity-70">8k Render</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleCopy('sora_runway', e)}
                    className="flex w-full items-center justify-between rounded px-2.5 py-1.5 text-xs text-[#ccc] hover:bg-[#f27d26] hover:text-black font-mono transition-colors"
                  >
                    <span>Sora / Runway Gen-3 / Kling</span>
                    <span className="text-[10px] opacity-70">Motion Prompt</span>
                  </button>
                  <button
                    type="button"
                    onClick={(e) => handleCopy('raw', e)}
                    className="flex w-full items-center justify-between rounded px-2.5 py-1.5 text-xs text-[#ccc] hover:bg-[#f27d26] hover:text-black font-mono transition-colors"
                  >
                    <span>Raw English Prompt</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
