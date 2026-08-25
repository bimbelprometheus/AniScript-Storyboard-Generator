import React, { useState } from 'react';
import { Scene, ColorSwatch } from '../types';
import { Camera, Grid } from 'lucide-react';

interface SceneVisualGeneratorProps {
  scene: Scene;
  artStyle: string;
  aspectRatio: string;
  colorPalette: ColorSwatch[];
}

export const SceneVisualGenerator: React.FC<SceneVisualGeneratorProps> = ({
  scene,
  artStyle,
  aspectRatio,
  colorPalette
}) => {
  const [showGrid, setShowGrid] = useState(false);

  // Aspect ratio class
  const getAspectClass = () => {
    switch (aspectRatio) {
      case '9:16':
        return 'aspect-[9/16] max-h-72';
      case '2.39:1':
        return 'aspect-[21/9] max-h-48';
      case '1:1':
        return 'aspect-square max-h-56';
      case '4:3':
        return 'aspect-[4/3] max-h-52';
      case '16:9':
      default:
        return 'aspect-video max-h-52';
    }
  };

  // Accent colors for visual simulator
  const p1 = colorPalette[scene.sceneNumber % colorPalette.length]?.hex || '#f27d26';

  return (
    <div className="relative w-full overflow-hidden rounded border border-[#222] bg-[#050505] shadow-inner group">
      {/* Visual Canvas Simulation Frame */}
      <div
        className={`relative w-full ${getAspectClass()} overflow-hidden transition-all flex items-center justify-center`}
        style={{
          background: `radial-gradient(ellipse at 50% 35%, ${p1}22 0%, #0a0a0a 70%, #050505 100%)`
        }}
      >
        {/* Subtle procedural art lines / atmosphere */}
        <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] [background-size:16px_16px] opacity-40"></div>

        {/* Ambient lighting streak */}
        <div
          className="absolute -top-12 -left-12 h-36 w-36 rounded-full blur-3xl opacity-20"
          style={{ backgroundColor: p1 }}
        />

        {/* Rule of Thirds Grid Overlay (Toggleable) */}
        {showGrid && (
          <div className="absolute inset-0 grid grid-cols-3 grid-rows-3 pointer-events-none z-10">
            <div className="border-r border-b border-[#f27d26]/20"></div>
            <div className="border-r border-b border-[#f27d26]/20"></div>
            <div className="border-b border-[#f27d26]/20"></div>
            <div className="border-r border-b border-[#f27d26]/20"></div>
            <div className="border-r border-b border-[#f27d26]/20"></div>
            <div className="border-b border-[#f27d26]/20"></div>
            <div className="border-r border-b border-[#f27d26]/20"></div>
            <div className="border-r border-b border-[#f27d26]/20"></div>
            <div></div>
          </div>
        )}

        {/* Cinematic Letterbox Bars */}
        <div className="absolute top-0 inset-x-0 h-1.5 bg-black/80 z-10"></div>
        <div className="absolute bottom-0 inset-x-0 h-1.5 bg-black/80 z-10"></div>

        {/* Center Visual Mockup & Character silhouettes */}
        <div className="relative z-20 flex flex-col items-center justify-center p-4 text-center">
          <div className="flex items-center gap-1.5 rounded bg-black/90 px-2.5 py-1 border border-[#333] backdrop-blur-md shadow-lg mb-2">
            <Camera className="h-3 w-3 text-[#f27d26]" />
            <span className="text-[10px] font-mono font-bold tracking-wider uppercase text-[#e0e0e0]">
              {scene.shotType}
            </span>
          </div>

          <p className="text-xs font-semibold text-[#e0e0e0] max-w-[280px] line-clamp-2 drop-shadow-md">
            "{scene.title}"
          </p>

          <span className="text-[10px] font-mono text-[#777] mt-1 max-w-[240px] line-clamp-1">
            {scene.setting}
          </span>
        </div>

        {/* Top-Left Camera Movement Tag */}
        <div className="absolute top-2.5 left-2.5 z-20">
          <span className="rounded bg-black/80 px-1.5 py-0.5 text-[9px] font-mono text-[#f27d26] border border-[#f27d26]/30 backdrop-blur-xs flex items-center gap-1">
            <span className="h-1.5 w-1.5 rounded-full bg-[#f27d26] animate-pulse"></span>
            REC // {scene.cameraMovement}
          </span>
        </div>

        {/* Top-Right Duration Badge */}
        <div className="absolute top-2.5 right-2.5 z-20">
          <span className="rounded bg-black/80 px-1.5 py-0.5 text-[9px] font-mono text-[#888] border border-[#333] backdrop-blur-xs">
            {scene.durationSeconds}s
          </span>
        </div>

        {/* Bottom Overlay Controls */}
        <div className="absolute bottom-2.5 right-2.5 z-20 flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
          <button
            type="button"
            onClick={() => setShowGrid(!showGrid)}
            className={`rounded p-1 text-[10px] border backdrop-blur-md transition-colors ${
              showGrid
                ? 'bg-[#f27d26] text-black border-[#f27d26] font-bold'
                : 'bg-black/80 border-[#333] text-[#777] hover:text-[#e0e0e0]'
            }`}
            title="Toggle Rule of Thirds Grid"
          >
            <Grid className="h-3 w-3" />
          </button>
        </div>
      </div>
    </div>
  );
};
