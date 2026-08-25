import React, { useState } from 'react';
import { Storyboard } from '../types';
import { formatPromptForAI, copyToClipboard } from '../utils/promptFormatter';
import { X, Copy, Check, Download, Sparkles } from 'lucide-react';
import confetti from 'canvas-confetti';

interface BatchExportModalProps {
  storyboard: Storyboard;
  onClose: () => void;
}

export const BatchExportModal: React.FC<BatchExportModalProps> = ({ storyboard, onClose }) => {
  const [activeTab, setActiveTab] = useState<'midjourney' | 'sora_runway' | 'flux' | 'json' | 'markdown'>('midjourney');
  const [copied, setCopied] = useState(false);

  const getExportContent = () => {
    switch (activeTab) {
      case 'midjourney':
        return storyboard.scenes
          .map(
            (s) =>
              `/imagine prompt: ${formatPromptForAI(s, storyboard.artStyle, storyboard.aspectRatio, 'midjourney')}`
          )
          .join('\n\n');

      case 'sora_runway':
        return storyboard.scenes
          .map(
            (s) =>
              `Shot ${s.sceneNumber} (${s.durationSeconds}s) [${s.shotType} | ${s.cameraMovement}]:\n${formatPromptForAI(
                s,
                storyboard.artStyle,
                storyboard.aspectRatio,
                'sora_runway'
              )}`
          )
          .join('\n\n');

      case 'flux':
        return storyboard.scenes
          .map(
            (s) =>
              `Scene ${s.sceneNumber}:\n${formatPromptForAI(
                s,
                storyboard.artStyle,
                storyboard.aspectRatio,
                'flux'
              )}`
          )
          .join('\n\n');

      case 'json':
        return JSON.stringify(storyboard, null, 2);

      case 'markdown': {
        let md = `# ${storyboard.title}\n\n`;
        md += `**Genre:** ${storyboard.genre} | **Art Style:** ${storyboard.artStyle} | **Duration:** ${storyboard.targetDuration}\n\n`;
        md += `## Logline\n${storyboard.logline}\n\n`;
        md += `## Synopsis\n${storyboard.synopsis}\n\n`;
        md += `## Characters\n`;
        storyboard.characters.forEach((c) => {
          md += `- **${c.name}** (${c.role}): ${c.visualDescription}\n`;
        });
        md += `\n## Storyboard Scenes\n\n`;
        storyboard.scenes.forEach((s) => {
          md += `### Scene ${s.sceneNumber}: ${s.title}\n`;
          md += `- **Shot:** ${s.shotType} | **Camera:** ${s.cameraMovement} | **Duration:** ${s.durationSeconds}s\n`;
          md += `- **Setting:** ${s.setting}\n`;
          md += `- **Action:** ${s.actionDescription}\n`;
          if (s.dialogue?.length) {
            md += `- **Dialogue:**\n`;
            s.dialogue.forEach((d) => {
              md += `  - *${d.speaker}* (${d.emotion || 'normal'}): "${d.text}"\n`;
            });
          }
          md += `- **Audio:** BGM: ${s.audioCues.bgm} | SFX: ${s.audioCues.sfx}\n`;
          md += `- **Visual Prompt (AI):** \`${s.visualPromptEn}\`\n\n`;
        });
        return md;
      }

      default:
        return '';
    }
  };

  const handleCopy = async () => {
    const text = getExportContent();
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      try {
        confetti({
          particleCount: 20,
          spread: 35,
          origin: { y: 0.7 },
          colors: ['#f27d26', '#ffffff']
        });
      } catch (e) {}
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleDownload = () => {
    const text = getExportContent();
    const extension = activeTab === 'json' ? 'json' : activeTab === 'markdown' ? 'md' : 'txt';
    const filename = `${storyboard.title.toLowerCase().replace(/[^a-z0-9]/g, '_')}_${activeTab}.${extension}`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="flex max-h-[90vh] w-full max-w-4xl flex-col rounded-lg border border-[#222] bg-[#0a0a0a] shadow-2xl overflow-hidden">
        {/* Modal Header */}
        <div className="flex items-center justify-between border-b border-[#222] bg-[#080808] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Sparkles className="h-5 w-5 text-[#f27d26]" />
            <div>
              <h3 className="text-base font-bold text-[#e0e0e0]">BATCH EXPORT // AI PROMPTS</h3>
              <p className="text-xs text-[#777]">Salin seluruh prompt adegan sekaligus untuk pipeline generator video / gambar AI.</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="rounded p-1.5 text-[#777] hover:bg-[#141414] hover:text-[#e0e0e0] transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex items-center border-b border-[#222] bg-[#0c0c0c] px-6 pt-2 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('midjourney')}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'midjourney'
                ? 'border-[#f27d26] text-[#f27d26]'
                : 'border-transparent text-[#777] hover:text-[#ccc]'
            }`}
          >
            Midjourney v6.1 List
          </button>
          <button
            onClick={() => setActiveTab('sora_runway')}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'sora_runway'
                ? 'border-[#f27d26] text-[#f27d26]'
                : 'border-transparent text-[#777] hover:text-[#ccc]'
            }`}
          >
            Sora / Runway Gen-3
          </button>
          <button
            onClick={() => setActiveTab('flux')}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'flux'
                ? 'border-[#f27d26] text-[#f27d26]'
                : 'border-transparent text-[#777] hover:text-[#ccc]'
            }`}
          >
            Flux.1 / SDXL
          </button>
          <button
            onClick={() => setActiveTab('json')}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'json'
                ? 'border-[#f27d26] text-[#f27d26]'
                : 'border-transparent text-[#777] hover:text-[#ccc]'
            }`}
          >
            JSON Raw Schema
          </button>
          <button
            onClick={() => setActiveTab('markdown')}
            className={`px-3.5 py-2 text-xs font-mono font-semibold border-b-2 transition-colors whitespace-nowrap ${
              activeTab === 'markdown'
                ? 'border-[#f27d26] text-[#f27d26]'
                : 'border-transparent text-[#777] hover:text-[#ccc]'
            }`}
          >
            Markdown Doc
          </button>
        </div>

        {/* Content Preview Box */}
        <div className="flex-1 overflow-y-auto p-6 bg-[#050505]">
          <textarea
            readOnly
            value={getExportContent()}
            rows={14}
            className="w-full rounded border border-[#222] bg-[#080808] p-4 font-mono text-xs text-[#ccc] leading-relaxed outline-none shadow-inner resize-none select-all focus:border-[#f27d26]"
          />
        </div>

        {/* Modal Footer */}
        <div className="flex items-center justify-between border-t border-[#222] bg-[#080808] px-6 py-4">
          <span className="text-xs font-mono text-[#777]">
            {storyboard.scenes.length} SCENES READY
          </span>
          <div className="flex items-center gap-3">
            <button
              onClick={handleDownload}
              className="flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-4 py-2 text-xs font-mono font-semibold text-[#ccc] hover:border-[#f27d26] hover:text-[#f27d26] transition-colors"
            >
              <Download className="h-4 w-4" /> Download File
            </button>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 rounded bg-[#f27d26] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black shadow-lg hover:bg-[#ff8c3a] transition-all"
            >
              {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Tersalin ke Clipboard!' : 'Copy Semua Prompt'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

