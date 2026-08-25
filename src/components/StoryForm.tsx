import React, { useState } from 'react';
import { Sparkles, Film, Clock, Palette, Sliders, ChevronDown, ChevronUp, Wand2, RefreshCw, Check, Layers, AlertCircle } from 'lucide-react';
import { GenerateStoryboardRequest } from '../types';
import { ART_STYLES, GENRE_OPTIONS, DURATION_OPTIONS, ASPECT_RATIOS, STORY_PRESETS, StoryPreset } from '../data/presets';

interface StoryFormProps {
  onGenerate: (payload: GenerateStoryboardRequest) => Promise<void>;
  isLoading: boolean;
  onSelectPreset?: (preset: StoryPreset) => void;
}

const RANDOM_INSPIRATIONS = [
  'Di sebuah kafe angkasa terapung di cincin Saturnus, seorang barista robot belajar merasakan rindu saat pelanggan terakhirnya hendak kembali ke Bumi.',
  'Dua anak kucing ninja bersaudara menyelinap ke kuil naga kuno di atas puncak Gunung Fuji untuk mengambil kembali bola benang sakti pembawa musim semi.',
  'Di pasar malam terapung Yogyakarta tahun 2088 yang futuristik, seorang musisi jalanan dengan biola laser menemukan partitur musik yang bisa menghidupkan hologram memori masa lalu.',
  'Seorang kakek pandai besi naga di desa bersalju menempa zirah kristal untuk anak naga terakhir yang sayapnya terluka oleh pemburu bayangan.'
];

export const StoryForm: React.FC<StoryFormProps> = ({ onGenerate, isLoading, onSelectPreset }) => {
  const [storyIdea, setStoryIdea] = useState('');
  const [genre, setGenre] = useState('Cyberpunk Sci-Fi');
  const [customGenre, setCustomGenre] = useState('');
  const [targetDuration, setTargetDuration] = useState('60 Detik (Cinematic Reel / TikTok)');
  const [artStyle, setArtStyle] = useState('Makoto Shinkai 2D Anime');
  const [aspectRatio, setAspectRatio] = useState('16:9');
  const [sceneCount, setSceneCount] = useState<number>(6);
  const [tone, setTone] = useState('Sinematik, Emosional, Dinamis');
  const [targetAudience, setTargetAudience] = useState('Remaja & Dewasa Muda');
  const [additionalCharacters, setAdditionalCharacters] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleApplyPreset = (preset: StoryPreset) => {
    setStoryIdea(preset.idea);
    setGenre(preset.genre);
    setArtStyle(preset.artStyle);
    setTargetDuration(preset.targetDuration);
    setAspectRatio(preset.aspectRatio);
    setTone(preset.tone);
    setErrorMsg('');
  };

  const handleRandomInspiration = () => {
    const randomIndex = Math.floor(Math.random() * RANDOM_INSPIRATIONS.length);
    setStoryIdea(RANDOM_INSPIRATIONS[randomIndex]);
    setErrorMsg('');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyIdea.trim()) {
      setErrorMsg('Silakan tuliskan ide cerita atau premis animasi Anda.');
      return;
    }
    setErrorMsg('');

    const effectiveGenre = genre === 'Custom' && customGenre.trim() ? customGenre.trim() : genre;

    await onGenerate({
      storyIdea: storyIdea.trim(),
      genre: effectiveGenre,
      targetDuration,
      artStyle,
      aspectRatio,
      tone,
      targetAudience,
      sceneCount,
      additionalCharacters: additionalCharacters.trim()
    });
  };

  return (
    <div className="w-full rounded-lg border border-[#222] bg-[#0a0a0a] p-6 shadow-2xl sm:p-8">
      {/* Header Info */}
      <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-[#222] pb-5">
        <div>
          <h2 className="text-lg font-bold uppercase tracking-[0.1em] text-[#e0e0e0] sm:text-xl flex items-center gap-2.5">
            <div className="flex h-7 w-7 items-center justify-center rounded bg-[#f27d26]/15 border border-[#f27d26]/30 text-[#f27d26]">
              <Film className="h-4 w-4" />
            </div>
            Project Narrative Configuration
          </h2>
          <p className="text-xs text-[#777] mt-1">
            Rancang breakdown 5–10 scene animasi sinematik dengan visual prompts terstandarisasi untuk model AI.
          </p>
        </div>
      </div>

      {/* Quick Presets Pills */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#f27d26] flex items-center gap-1.5">
            <Sparkles className="h-3 w-3" /> Preset Cerita Instan
          </span>
          <button
            type="button"
            onClick={handleRandomInspiration}
            className="text-xs text-[#777] hover:text-[#f27d26] flex items-center gap-1 transition-colors font-mono"
          >
            <Wand2 className="h-3 w-3" /> Ide Acak
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
          {STORY_PRESETS.slice(0, 3).map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleApplyPreset(p)}
              className="flex flex-col text-left p-3 rounded border border-[#222] bg-[#111] hover:border-[#f27d26]/60 transition-all group"
            >
              <div className="flex items-center justify-between w-full">
                <span className="text-xs font-semibold text-[#e0e0e0] group-hover:text-[#f27d26] transition-colors">
                  {p.title}
                </span>
                <span className="text-[9px] px-1.5 py-0.5 rounded bg-[#1a1a1a] text-[#f27d26] border border-[#222] font-mono">
                  {p.badge}
                </span>
              </div>
              <p className="text-[11px] text-[#777] line-clamp-2 mt-1 leading-relaxed">
                {p.idea}
              </p>
            </button>
          ))}
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Main Idea Input */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <label htmlFor="storyIdea" className="text-[11px] font-bold uppercase tracking-wider text-[#777] flex items-center gap-1.5">
              Ide Cerita & Premis Animasi <span className="text-[#f27d26]">*</span>
            </label>
            <span className="text-[10px] font-mono text-[#555]">{storyIdea.length} chars</span>
          </div>
          <div className="relative">
            <textarea
              id="storyIdea"
              rows={4}
              value={storyIdea}
              onChange={(e) => {
                setStoryIdea(e.target.value);
                if (errorMsg) setErrorMsg('');
              }}
              placeholder="Contoh: Di sebuah metropolis neon di mana bayangan bernafas, seorang robot pemeliharaan yang telah dinonaktifkan menemukan piringan hitam kuno, memicu ingatan sensorik terlarang tentang matahari yang belum pernah ia lihat..."
              className="w-full rounded border border-[#222] bg-[#111] p-3.5 text-sm text-[#e0e0e0] placeholder-[#555] shadow-inner outline-none transition-all focus:border-[#f27d26]"
            />
          </div>
          {errorMsg && (
            <p className="mt-1.5 text-xs text-rose-400 flex items-center gap-1">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" /> {errorMsg}
            </p>
          )}
        </div>

        {/* Art Style Selection */}
        <div>
          <label className="text-[11px] font-bold uppercase tracking-wider text-[#777] flex items-center gap-1.5 mb-2.5">
            <Palette className="h-3.5 w-3.5 text-[#f27d26]" />
            Gaya Seni Animasi (Art Style) <span className="text-[#f27d26]">*</span>
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
            {ART_STYLES.map((style) => {
              const isSelected = artStyle === style.name;
              return (
                <button
                  key={style.id}
                  type="button"
                  onClick={() => setArtStyle(style.name)}
                  className={`flex flex-col text-left p-3 rounded border transition-all text-xs ${
                    isSelected
                      ? 'border-[#f27d26] bg-[#f27d26] text-black font-medium shadow-md'
                      : 'border-[#222] bg-[#111] text-[#888] hover:border-[#333] hover:text-[#ccc]'
                  }`}
                >
                  <div className="flex items-center justify-between font-semibold">
                    <span className={isSelected ? 'text-black font-bold uppercase tracking-wide text-[11px]' : 'text-[#e0e0e0]'}>
                      {style.name}
                    </span>
                    {isSelected && <Check className="h-3.5 w-3.5 text-black shrink-0 font-bold" />}
                  </div>
                  <p className={`text-[11px] mt-1 line-clamp-2 leading-relaxed ${isSelected ? 'text-black/80 font-normal' : 'text-[#666]'}`}>
                    {style.description}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1">
                    {style.tags.slice(0, 2).map((t, idx) => (
                      <span
                        key={idx}
                        className={`text-[9px] px-1.5 py-0.5 rounded font-mono ${
                          isSelected
                            ? 'bg-black/20 text-black font-semibold'
                            : 'bg-[#1a1a1a] text-[#777]'
                        }`}
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-Column: Genre, Target Duration, Aspect Ratio */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Genre */}
          <div>
            <label htmlFor="genre-select" className="text-[11px] font-bold uppercase tracking-wider text-[#777] block mb-2">
              Genre Animasi
            </label>
            <select
              id="genre-select"
              value={genre}
              onChange={(e) => setGenre(e.target.value)}
              className="w-full rounded border border-[#222] bg-[#111] px-3 py-2.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
            >
              {GENRE_OPTIONS.map((g) => (
                <option key={g} value={g} className="bg-[#111] text-[#e0e0e0]">
                  {g}
                </option>
              ))}
              <option value="Custom" className="bg-[#111] text-[#e0e0e0]">
                + Genre Lainnya (Kustom)
              </option>
            </select>
            {genre === 'Custom' && (
              <input
                type="text"
                value={customGenre}
                onChange={(e) => setCustomGenre(e.target.value)}
                placeholder="Tuliskan genre..."
                className="mt-2 w-full rounded border border-[#222] bg-[#111] px-3 py-1.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
              />
            )}
          </div>

          {/* Duration */}
          <div>
            <label htmlFor="duration-select" className="text-[11px] font-bold uppercase tracking-wider text-[#777] flex items-center gap-1.5 mb-2">
              <Clock className="h-3.5 w-3.5 text-[#f27d26]" /> Target Durasi
            </label>
            <select
              id="duration-select"
              value={targetDuration}
              onChange={(e) => setTargetDuration(e.target.value)}
              className="w-full rounded border border-[#222] bg-[#111] px-3 py-2.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
            >
              {DURATION_OPTIONS.map((d) => (
                <option key={d.value} value={d.value} className="bg-[#111] text-[#e0e0e0]">
                  {d.label}
                </option>
              ))}
            </select>
          </div>

          {/* Aspect Ratio */}
          <div>
            <label htmlFor="aspect-select" className="text-[11px] font-bold uppercase tracking-wider text-[#777] block mb-2">
              Rasio Aspek Video
            </label>
            <select
              id="aspect-select"
              value={aspectRatio}
              onChange={(e) => setAspectRatio(e.target.value)}
              className="w-full rounded border border-[#222] bg-[#111] px-3 py-2.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
            >
              {ASPECT_RATIOS.map((ar) => (
                <option key={ar.value} value={ar.value} className="bg-[#111] text-[#e0e0e0]">
                  {ar.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Scene Count Slider */}
        <div className="rounded border border-[#222] bg-[#111] p-4">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <Layers className="h-4 w-4 text-[#f27d26]" />
              <label htmlFor="sceneCount" className="text-xs font-semibold text-[#e0e0e0]">
                Jumlah Breakdown Adegan (Scene Count)
              </label>
            </div>
            <span className="rounded bg-[#1a1a1a] border border-[#333] px-2.5 py-0.5 text-xs font-mono font-bold text-[#f27d26]">
              {sceneCount} SCENES
            </span>
          </div>
          <input
            id="sceneCount"
            type="range"
            min="5"
            max="10"
            step="1"
            value={sceneCount}
            onChange={(e) => setSceneCount(Number(e.target.value))}
            className="h-1.5 w-full cursor-pointer appearance-none rounded-lg bg-[#222] accent-[#f27d26]"
          />
          <div className="flex justify-between text-[10px] font-mono text-[#666] mt-1.5">
            <span>5 Scenes (Padat)</span>
            <span>7 Scenes (Standar)</span>
            <span>10 Scenes (Sinematik Maksimal)</span>
          </div>
        </div>

        {/* Advanced Options Toggle */}
        <div>
          <button
            type="button"
            onClick={() => setShowAdvanced(!showAdvanced)}
            className="flex items-center gap-1.5 text-xs font-medium text-[#777] hover:text-[#f27d26] transition-colors"
          >
            <Sliders className="h-3.5 w-3.5 text-[#f27d26]" />
            <span>Pengaturan Tambahan (Karakter, Tone, Target Penonton)</span>
            {showAdvanced ? <ChevronUp className="h-3.5 w-3.5" /> : <ChevronDown className="h-3.5 w-3.5" />}
          </button>

          {showAdvanced && (
            <div className="mt-3 grid grid-cols-1 sm:grid-cols-3 gap-3.5 rounded border border-[#222] bg-[#111] p-4 animate-fadeIn">
              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#777] block mb-1">
                  Catatan Karakter Khusus
                </label>
                <input
                  type="text"
                  value={additionalCharacters}
                  onChange={(e) => setAdditionalCharacters(e.target.value)}
                  placeholder="Misal: Maya, Unit 7-B"
                  className="w-full rounded border border-[#222] bg-[#0a0a0a] px-3 py-1.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#777] block mb-1">
                  Tone Emosional
                </label>
                <input
                  type="text"
                  value={tone}
                  onChange={(e) => setTone(e.target.value)}
                  placeholder="Misal: Cyberpunk Neo-Noir, Epik"
                  className="w-full rounded border border-[#222] bg-[#0a0a0a] px-3 py-1.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
                />
              </div>

              <div>
                <label className="text-[10px] uppercase tracking-wider text-[#777] block mb-1">
                  Target Audiens
                </label>
                <input
                  type="text"
                  value={targetAudience}
                  onChange={(e) => setTargetAudience(e.target.value)}
                  placeholder="Misal: Remaja & Dewasa Muda"
                  className="w-full rounded border border-[#222] bg-[#0a0a0a] px-3 py-1.5 text-xs text-[#e0e0e0] outline-none focus:border-[#f27d26]"
                />
              </div>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            id="btn-submit-generate"
            type="submit"
            disabled={isLoading}
            className={`w-full py-4 rounded font-bold uppercase tracking-widest text-xs transition-all ${
              isLoading
                ? 'cursor-not-allowed bg-[#222] text-[#666]'
                : 'bg-[#f27d26] text-black hover:bg-[#ff8c3a] active:scale-[0.99] shadow-lg shadow-[#f27d26]/10'
            }`}
          >
            {isLoading ? (
              <div className="flex items-center justify-center gap-2">
                <RefreshCw className="h-4 w-4 animate-spin text-black" />
                <span>Generating Storyboard with Gemini 2.5 Flash...</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Sparkles className="h-4 w-4" />
                <span>Generate Storyboard ({sceneCount} Scenes)</span>
              </div>
            )}
          </button>

          {isLoading && (
            <div className="mt-3 flex items-center justify-center gap-2 text-xs font-mono text-[#888]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#f27d26] animate-pulse"></span>
              <span>Astro SSR pipeline parsing cinematography breakdown & AI visual prompts...</span>
            </div>
          )}
        </div>
      </form>
    </div>
  );
};

