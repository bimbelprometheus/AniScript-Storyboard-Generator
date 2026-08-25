import React, { useState, useEffect } from 'react';
import { Storyboard, GenerateStoryboardRequest } from './types';
import { StoryPreset, STORY_PRESETS } from './data/presets';
import { Header } from './components/Header';
import { StoryForm } from './components/StoryForm';
import { StoryboardView } from './components/StoryboardView';
import { BatchExportModal } from './components/BatchExportModal';
import { CloudflareCodeModal } from './components/CloudflareCodeModal';
import { SavedStoryboardsModal } from './components/SavedStoryboardsModal';
import { PresetsModal } from './components/PresetsModal';
import { Sparkles, Film, Database, Code, AlertCircle, ArrowLeft, RefreshCw } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function App() {
  const [currentStoryboard, setCurrentStoryboard] = useState<Storyboard | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [savedList, setSavedList] = useState<any[]>([]);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Modals state
  const [showBatchExport, setShowBatchExport] = useState(false);
  const [showCodeModal, setShowCodeModal] = useState(false);
  const [showSavedModal, setShowSavedModal] = useState(false);
  const [showPresetsModal, setShowPresetsModal] = useState(false);

  // Fetch saved list from Cloudflare KV endpoint on mount
  useEffect(() => {
    fetchSavedStoryboards();
  }, []);

  const fetchSavedStoryboards = async () => {
    try {
      const res = await fetch('/api/storyboards');
      if (res.ok) {
        const data = await res.json();
        setSavedList(data.storyboards || []);
        // If no active storyboard and there is a demo, load the first one as initial preview or start with form
      }
    } catch (err) {
      console.warn('Failed to load initial KV storyboards:', err);
    }
  };

  const handleGenerate = async (payload: GenerateStoryboardRequest) => {
    setIsLoading(true);
    setErrorMessage(null);

    try {
      const response = await fetch('/api/generate-storyboard', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });

      if (!response.ok) {
        const errData = await response.json().catch(() => ({}));
        throw new Error(errData.error || `HTTP error ${response.status}`);
      }

      const storyboardData: Storyboard = await response.json();
      setCurrentStoryboard(storyboardData);
      fetchSavedStoryboards();

      try {
        confetti({
          particleCount: 50,
          spread: 70,
          origin: { y: 0.6 }
        });
      } catch (e) {}
    } catch (error: any) {
      console.error('Generation error:', error);
      setErrorMessage(
        error.message || 'Terjadi kesalahan saat memanggil Gemini API. Pastikan API key terpasang.'
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectSaved = async (id: string) => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/storyboards/${id}`);
      if (res.ok) {
        const data: Storyboard = await res.json();
        setCurrentStoryboard(data);
      }
    } catch (err) {
      console.error('Error fetching storyboard:', err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleDeleteSaved = async (id: string) => {
    try {
      const res = await fetch(`/api/storyboards/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setSavedList((prev) => prev.filter((item) => item.id !== id));
        if (currentStoryboard?.id === id) {
          setCurrentStoryboard(null);
        }
      }
    } catch (err) {
      console.error('Error deleting storyboard:', err);
    }
  };

  const handleSaveToKV = async () => {
    if (!currentStoryboard) return;
    try {
      await fetch('/api/storyboards/save', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(currentStoryboard)
      });
      fetchSavedStoryboards();
    } catch (err) {
      console.error('Error saving storyboard:', err);
    }
  };

  const handleSelectPreset = (preset: StoryPreset) => {
    // Generate preset directly or open form
    handleGenerate({
      storyIdea: preset.idea,
      genre: preset.genre,
      targetDuration: preset.targetDuration,
      artStyle: preset.artStyle,
      aspectRatio: preset.aspectRatio,
      tone: preset.tone,
      sceneCount: 6
    });
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#e0e0e0] selection:bg-[#f27d26]/30 selection:text-white flex flex-col font-sans">
      {/* Top Navigation */}
      <Header
        onNewStoryboard={() => setCurrentStoryboard(null)}
        onOpenSaved={() => setShowSavedModal(true)}
        onOpenCode={() => setShowCodeModal(true)}
        onOpenPresets={() => setShowPresetsModal(true)}
        savedCount={savedList.length}
      />

      {/* Main Content Area */}
      <main className="flex-1 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 py-8">
        {/* Error Notification Banner */}
        {errorMessage && (
          <div className="mb-6 flex items-center justify-between rounded border border-rose-900/60 bg-[#1a0c0e] p-4 text-xs sm:text-sm text-rose-300 shadow-lg">
            <div className="flex items-center gap-2">
              <AlertCircle className="h-5 w-5 text-rose-400 shrink-0" />
              <span>{errorMessage}</span>
            </div>
            <button
              onClick={() => setErrorMessage(null)}
              className="text-rose-400 hover:text-rose-200 font-bold px-2 py-1"
            >
              ✕
            </button>
          </div>
        )}

        {/* View Routing */}
        {currentStoryboard ? (
          <div>
            {/* Back to Form button */}
            <div className="mb-6 flex items-center justify-between">
              <button
                id="btn-back-to-generator"
                onClick={() => setCurrentStoryboard(null)}
                className="inline-flex items-center gap-1.5 rounded border border-[#333] bg-[#0e0e0e] px-3.5 py-2 text-xs font-mono font-semibold text-[#ccc] hover:border-[#f27d26] hover:text-[#f27d26] transition-colors shadow-sm"
              >
                <ArrowLeft className="h-4 w-4" />
                <span>Buat Storyboard Ide Lain</span>
              </button>

              <div className="flex items-center gap-2">
                <span className="text-xs font-mono text-[#666] hidden sm:inline">
                  ASTRO SSR // GEMINI 2.5 FLASH API
                </span>
              </div>
            </div>

            <StoryboardView
              storyboard={currentStoryboard}
              onOpenBatchExport={() => setShowBatchExport(true)}
              onOpenCode={() => setShowCodeModal(true)}
              onSaveToKV={handleSaveToKV}
              onNewStoryboard={() => setCurrentStoryboard(null)}
            />
          </div>
        ) : (
          <div className="space-y-10">
            {/* Hero Subtitle & Badge */}
            <div className="text-center max-w-3xl mx-auto space-y-3">
              <div className="inline-flex items-center gap-2 rounded border border-[#f27d26]/30 bg-[#f27d26]/10 px-3 py-1 text-xs font-mono font-medium text-[#f27d26]">
                <Sparkles className="h-3.5 w-3.5" />
                <span>ASTRO SSR • @ASTROJS/CLOUDFLARE • GEMINI 2.5 FLASH</span>
              </div>
              <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#e0e0e0]">
                Studio Storyboard & Visual Prompt Animasi
              </h1>
              <p className="text-sm sm:text-base text-[#777] leading-relaxed">
                Ubah konsep cerita animasi Anda menjadi breakdown 5–10 adegan sinematik lengkap dengan sudut kamera, durasi waktu, dialog, dan prompt AI dalam bahasa Inggris siap pakai untuk Midjourney, Flux, Sora, dan Runway.
              </p>
            </div>

            {/* Main Form */}
            <div className="max-w-4xl mx-auto">
              <StoryForm
                onGenerate={handleGenerate}
                isLoading={isLoading}
                onSelectPreset={handleSelectPreset}
              />
            </div>

            {/* Quick Demo Loader if savedList contains items */}
            {savedList.length > 0 && (
              <div className="max-w-4xl mx-auto pt-6 border-t border-[#1a1a1a]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-xs font-mono font-bold uppercase tracking-wider text-[#aaa] flex items-center gap-2">
                    <Database className="h-4 w-4 text-[#f27d26]" />
                    Proyek Tersimpan di Cloudflare KV
                  </h3>
                  <button
                    onClick={() => setShowSavedModal(true)}
                    className="text-xs font-mono text-[#f27d26] hover:text-[#ff8c3a]"
                  >
                    Lihat Semua ({savedList.length}) →
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {savedList.slice(0, 2).map((item) => (
                    <div
                      key={item.id}
                      onClick={() => handleSelectSaved(item.id)}
                      className="cursor-pointer flex flex-col justify-between rounded border border-[#222] bg-[#0a0a0a] p-4 hover:border-[#f27d26]/40 hover:bg-[#111] transition-all group"
                    >
                      <div>
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-bold text-sm text-[#e0e0e0] group-hover:text-[#f27d26] transition-colors">
                            {item.title}
                          </span>
                          <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#1a1a1a] text-[#f27d26] border border-[#333]">
                            {item.artStyle}
                          </span>
                        </div>
                        <p className="text-xs text-[#777] line-clamp-2">{item.logline}</p>
                      </div>
                      <div className="mt-3 flex items-center justify-between text-[11px] text-[#666] font-mono pt-2 border-t border-[#1a1a1a]">
                        <span>{item.sceneCount} Adegan</span>
                        <span>{item.totalDurationSeconds}s Durasi</span>
                        <span className="text-[#f27d26] group-hover:underline">Buka Proyek →</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[#1a1a1a] bg-[#080808] py-6 text-center text-xs text-[#666]">
        <div className="mx-auto max-w-7xl px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p>© {new Date().getFullYear()} Animation Storyboard Studio • Built with Astro SSR & @astrojs/cloudflare Architecture</p>
          <div className="flex items-center gap-4 text-[#888] font-mono">
            <button onClick={() => setShowCodeModal(true)} className="hover:text-[#f27d26]">
              Astro SSR Code
            </button>
            <span>•</span>
            <button onClick={() => setShowSavedModal(true)} className="hover:text-[#f27d26]">
              Cloudflare KV ({savedList.length})
            </button>
          </div>
        </div>
      </footer>

      {/* Modals */}
      {showBatchExport && currentStoryboard && (
        <BatchExportModal
          storyboard={currentStoryboard}
          onClose={() => setShowBatchExport(false)}
        />
      )}

      {showCodeModal && (
        <CloudflareCodeModal onClose={() => setShowCodeModal(false)} />
      )}

      {showSavedModal && (
        <SavedStoryboardsModal
          savedList={savedList}
          onSelect={handleSelectSaved}
          onDelete={handleDeleteSaved}
          onClose={() => setShowSavedModal(false)}
        />
      )}

      {showPresetsModal && (
        <PresetsModal
          onSelect={handleSelectPreset}
          onClose={() => setShowPresetsModal(false)}
        />
      )}
    </div>
  );
}
