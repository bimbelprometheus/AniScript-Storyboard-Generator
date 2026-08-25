import React from 'react';
import { Storyboard } from '../types';
import { Clock, Film, Camera, Volume2, Copy, Check } from 'lucide-react';
import { copyToClipboard } from '../utils/promptFormatter';

interface TimelineViewProps {
  storyboard: Storyboard;
}

export const TimelineView: React.FC<TimelineViewProps> = ({ storyboard }) => {
  const [copiedScene, setCopiedScene] = React.useState<number | null>(null);

  let cumulativeSeconds = 0;

  const handleCopyPrompt = async (sceneNumber: number, prompt: string) => {
    await copyToClipboard(prompt);
    setCopiedScene(sceneNumber);
    setTimeout(() => setCopiedScene(null), 2000);
  };

  return (
    <div className="space-y-6">
      {/* Pacing Overview Bar */}
      <div className="rounded-lg border border-[#222] bg-[#0a0a0a] p-5 shadow-xl">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Clock className="h-4 w-4 text-[#f27d26]" />
            <h3 className="text-xs font-bold uppercase tracking-wider text-[#e0e0e0]">
              Distribusi Durasi & Pacing ({storyboard.totalDurationSeconds}s Total)
            </h3>
          </div>
          <span className="text-xs font-mono text-[#f27d26]">
            {storyboard.scenes.length} SEQUENCE NODES
          </span>
        </div>

        {/* Proportional Timeline Bar */}
        <div className="h-6 w-full flex rounded overflow-hidden border border-[#222] bg-black p-0.5 gap-0.5">
          {storyboard.scenes.map((scene, idx) => {
            const percentage = ((scene.durationSeconds || 5) / (storyboard.totalDurationSeconds || 60)) * 100;
            const colors = [
              'bg-[#f27d26] hover:bg-[#ff8c3a]',
              'bg-[#d96a1a] hover:bg-[#ff8c3a]',
              'bg-[#bf5810] hover:bg-[#ff8c3a]',
              'bg-[#a44808] hover:bg-[#ff8c3a]',
              'bg-[#8a3a04] hover:bg-[#ff8c3a]',
              'bg-[#6e2d00] hover:bg-[#ff8c3a]'
            ];
            const color = colors[idx % colors.length];

            return (
              <div
                key={scene.sceneNumber}
                style={{ width: `${Math.max(percentage, 5)}%` }}
                className={`h-full ${color} transition-all relative group cursor-pointer flex items-center justify-center`}
                title={`Scene #${scene.sceneNumber}: ${scene.title} (${scene.durationSeconds}s)`}
              >
                <span className="text-[10px] font-mono font-bold text-black drop-shadow-sm truncate px-1">
                  {String(scene.sceneNumber).padStart(2, '0')}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Chronological Sequence List */}
      <div className="relative border-l-2 border-[#222] ml-4 pl-6 space-y-6">
        {storyboard.scenes.map((scene) => {
          const startSec = cumulativeSeconds;
          cumulativeSeconds += scene.durationSeconds || 5;
          const endSec = cumulativeSeconds;

          const formatTime = (sec: number) => {
            const m = Math.floor(sec / 60);
            const s = sec % 60;
            return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
          };

          return (
            <div key={scene.sceneNumber} className="relative group">
              {/* Timeline Bullet Node */}
              <div className="absolute -left-[35px] top-1.5 flex h-6 w-6 items-center justify-center rounded-full bg-[#0a0a0a] border-2 border-[#f27d26] text-[10px] font-mono font-bold text-[#f27d26] shadow-md">
                {scene.sceneNumber}
              </div>

              {/* Sequence Card */}
              <div className="rounded-lg border border-[#222] bg-[#0a0a0a] p-4 hover:border-[#333] transition-all">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#141414] px-2 py-0.5 font-mono text-xs font-bold text-[#f27d26] border border-[#222]">
                      {formatTime(startSec)} - {formatTime(endSec)} ({scene.durationSeconds}s)
                    </span>
                    <h4 className="text-sm font-bold text-[#e0e0e0]">{scene.title}</h4>
                  </div>

                  <div className="flex items-center gap-2">
                    <span className="rounded bg-[#141414] border border-[#222] px-2 py-0.5 text-[11px] font-mono text-[#ccc]">
                      <Camera className="inline h-3 w-3 mr-1 text-[#f27d26]" />
                      {scene.shotType}
                    </span>
                    <span className="rounded bg-[#141414] border border-[#222] px-2 py-0.5 text-[11px] font-mono text-[#ccc]">
                      <Film className="inline h-3 w-3 mr-1 text-[#f27d26]" />
                      {scene.cameraMovement}
                    </span>
                  </div>
                </div>

                <p className="text-xs text-[#ccc] leading-relaxed bg-[#111] p-2.5 rounded border border-[#222]">
                  {scene.actionDescription}
                </p>

                {/* Prompt & Quick Copy */}
                <div className="mt-2.5 flex items-center justify-between gap-3 bg-black p-2.5 rounded border border-[#1a1a1a]">
                  <p className="text-[11px] font-mono text-[#f27d26]/80 truncate">
                    {scene.visualPromptEn}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCopyPrompt(scene.sceneNumber, scene.visualPromptEn)}
                    className="shrink-0 rounded bg-[#f27d26] px-2.5 py-1 text-[10px] font-mono font-bold uppercase tracking-wider text-black hover:bg-[#ff8c3a] transition-colors flex items-center gap-1"
                  >
                    {copiedScene === scene.sceneNumber ? (
                      <>
                        <Check className="h-3 w-3" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3 w-3" /> Copy
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

