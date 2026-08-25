import React from 'react';
import { Storyboard } from '../types';
import { Copy, Printer, Check, FileText } from 'lucide-react';
import { copyToClipboard } from '../utils/promptFormatter';

interface ScreenplayViewProps {
  storyboard: Storyboard;
}

export const ScreenplayView: React.FC<ScreenplayViewProps> = ({ storyboard }) => {
  const [copied, setCopied] = React.useState(false);

  const generateFullScriptText = () => {
    let script = `${storyboard.title.toUpperCase()}\n`;
    script += `Written for Animation Storyboard Studio\n`;
    script += `Art Style: ${storyboard.artStyle} | Genre: ${storyboard.genre}\n`;
    script += `Target Duration: ${storyboard.targetDuration}\n`;
    script += `========================================================\n\n`;
    script += `LOGLINE:\n${storyboard.logline}\n\n`;
    script += `SYNOPSIS:\n${storyboard.synopsis}\n\n`;
    script += `CHARACTERS:\n`;
    storyboard.characters.forEach((c) => {
      script += `- ${c.name.toUpperCase()} (${c.role}): ${c.visualDescription}\n`;
    });
    script += `\n========================================================\n\n`;

    storyboard.scenes.forEach((s) => {
      script += `SCENE ${s.sceneNumber}: ${s.setting.toUpperCase()} - [${s.shotType.toUpperCase()} / ${s.cameraMovement.toUpperCase()}] (${s.durationSeconds}s)\n\n`;
      script += `${s.actionDescription}\n\n`;

      if (s.dialogue && s.dialogue.length > 0) {
        s.dialogue.forEach((d) => {
          script += `          ${d.speaker.toUpperCase()}${d.emotion ? ` (${d.emotion})` : ''}\n`;
          script += `     "${d.text}"\n\n`;
        });
      }

      script += `AUDIO CUES: BGM: ${s.audioCues.bgm} | SFX: ${s.audioCues.sfx}\n`;
      script += `AI VISUAL PROMPT: ${s.visualPromptEn}\n`;
      script += `--------------------------------------------------------\n\n`;
    });

    return script;
  };

  const handleCopyScript = async () => {
    const text = generateFullScriptText();
    const success = await copyToClipboard(text);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="space-y-4">
      {/* Control Bar */}
      <div className="flex items-center justify-between rounded border border-[#222] bg-[#0a0a0a] px-4 py-3">
        <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#e0e0e0]">
          <FileText className="h-4 w-4 text-[#f27d26]" />
          <span>FORMAT NASKAH // SCREENPLAY</span>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={handleCopyScript}
            className="flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-mono font-medium text-[#ccc] hover:border-[#f27d26] hover:text-[#f27d26] transition-colors"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Copy className="h-3.5 w-3.5" />}
            <span>{copied ? 'Tersalin' : 'Copy Naskah Lengkap'}</span>
          </button>
          <button
            type="button"
            onClick={handlePrint}
            className="flex items-center gap-1.5 rounded border border-[#333] bg-[#111] px-3 py-1.5 text-xs font-mono font-medium text-[#ccc] hover:border-[#f27d26] hover:text-[#f27d26] transition-colors"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Cetak / PDF</span>
          </button>
        </div>
      </div>

      {/* Screenplay Paper Container */}
      <div className="rounded border border-[#222] bg-[#080808] p-6 sm:p-10 font-mono text-[#ccc] text-xs sm:text-sm leading-relaxed shadow-2xl space-y-6">
        {/* Title Header */}
        <div className="text-center pb-6 border-b border-[#222] space-y-1">
          <h1 className="text-xl sm:text-2xl font-bold tracking-wider text-[#e0e0e0]">
            {storyboard.title.toUpperCase()}
          </h1>
          <p className="text-xs text-[#888]">
            Art Style: {storyboard.artStyle} • Genre: {storyboard.genre}
          </p>
          <p className="text-xs text-[#666]">
            Target Duration: {storyboard.targetDuration} ({storyboard.totalDurationSeconds}s total)
          </p>
        </div>

        {/* Logline & Synopsis */}
        <div className="space-y-2 bg-[#111] p-4 rounded border border-[#222]">
          <p>
            <strong className="text-[#f27d26]">LOGLINE:</strong> {storyboard.logline}
          </p>
          <p>
            <strong className="text-[#f27d26]">SYNOPSIS:</strong> {storyboard.synopsis}
          </p>
        </div>

        {/* Characters List */}
        <div>
          <h3 className="font-bold text-[#f27d26] uppercase tracking-wider text-xs mb-2">
            DAFTAR KARAKTER (CHARACTER ROSTER)
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {storyboard.characters.map((c, idx) => (
              <div key={idx} className="p-2.5 rounded bg-[#111] border border-[#222] text-xs">
                <span className="font-bold text-[#e0e0e0]">{c.name.toUpperCase()}</span>
                <span className="text-[#888]"> ({c.role})</span>
                <p className="text-[#aaa] mt-1">{c.visualDescription}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Scenes List */}
        <div className="space-y-8 pt-4">
          {storyboard.scenes.map((scene) => (
            <div key={scene.sceneNumber} className="space-y-3 border-t border-[#222] pt-4">
              {/* Scene Slugline */}
              <div className="flex flex-wrap items-center justify-between gap-2 font-bold text-[#e0e0e0] bg-[#141414] px-3 py-1.5 rounded border border-[#222]">
                <span>
                  SCENE {String(scene.sceneNumber).padStart(2, '0')}: {scene.setting.toUpperCase()}
                </span>
                <span className="text-xs text-[#f27d26] font-mono">
                  [{scene.shotType.toUpperCase()} • {scene.cameraMovement.toUpperCase()}] ({scene.durationSeconds}s)
                </span>
              </div>

              {/* Action Description */}
              <p className="text-[#bbb] pl-2">{scene.actionDescription}</p>

              {/* Dialogues */}
              {scene.dialogue && scene.dialogue.length > 0 && (
                <div className="space-y-3 py-2">
                  {scene.dialogue.map((d, i) => (
                    <div key={i} className="text-center max-w-lg mx-auto">
                      <div className="font-bold text-[#f27d26] uppercase">{d.speaker}</div>
                      {d.emotion && <div className="text-[11px] text-[#777] italic">({d.emotion})</div>}
                      <div className="text-[#e0e0e0] mt-0.5">"{d.text}"</div>
                    </div>
                  ))}
                </div>
              )}

              {/* Audio and AI Prompt Box */}
              <div className="text-[11px] text-[#888] space-y-1 bg-[#111] p-2.5 rounded border border-[#222]">
                <div>
                  <span className="text-[#f27d26] font-bold">AUDIO:</span> BGM: {scene.audioCues.bgm} | SFX: {scene.audioCues.sfx}
                </div>
                <div>
                  <span className="text-[#ccc] font-bold">PROMPT AI:</span> {scene.visualPromptEn}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

