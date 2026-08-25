import React from 'react';
import { STORY_PRESETS, StoryPreset } from '../data/presets';
import { X, Sparkles, ArrowRight, Palette, Clock } from 'lucide-react';

interface PresetsModalProps {
  onSelect: (preset: StoryPreset) => void;
  onClose: () => void;
}

export const PresetsModal: React.FC<PresetsModalProps> = ({ onSelect, onClose }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="flex max-h-[88vh] w-full max-w-3xl flex-col rounded-lg border border-[#222] bg-[#0a0a0a] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#222] bg-[#080808] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#f27d26]" />
            <div>
              <h3 className="text-base font-bold text-[#e0e0e0] font-mono">KOLEKSI PRESET // INSPIRASI</h3>
              <p className="text-xs text-[#777]">Pilih inspirasi genre dan gaya seni untuk langsung memuat ke generator.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1.5 text-[#777] hover:bg-[#141414] hover:text-[#e0e0e0] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* List */}
        <div className="flex-1 overflow-y-auto p-6 grid grid-cols-1 md:grid-cols-2 gap-3.5 bg-[#050505]">
          {STORY_PRESETS.map((preset) => (
            <div
              key={preset.id}
              className="flex flex-col justify-between rounded border border-[#222] bg-[#0f0f0f] p-4 hover:border-[#f27d26]/50 hover:bg-[#141414] transition-all space-y-3"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className="font-bold text-sm text-[#e0e0e0]">{preset.title}</span>
                  <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#1a1a1a] text-[#f27d26] border border-[#333]">
                    {preset.badge}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-[#777] mb-2">
                  <span className="flex items-center gap-1 text-[#aaa]">
                    <Palette className="h-3 w-3 text-[#f27d26]" /> {preset.artStyle}
                  </span>
                  <span>•</span>
                  <span className="flex items-center gap-1 text-[#aaa]">
                    <Clock className="h-3 w-3 text-[#f27d26]" /> {preset.targetDuration}
                  </span>
                </div>

                <p className="text-xs text-[#ccc] leading-relaxed bg-[#080808] p-2.5 rounded border border-[#222]">
                  {preset.idea}
                </p>
              </div>

              <button
                type="button"
                onClick={() => {
                  onSelect(preset);
                  onClose();
                }}
                className="w-full flex items-center justify-center gap-1.5 rounded bg-[#f27d26] hover:bg-[#ff8c3a] py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors"
              >
                <span>Terapkan Preset Ini</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

