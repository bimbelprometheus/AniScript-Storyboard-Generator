import React from 'react';
import { Database, Trash2, ArrowRight, X, Clock, Layers, Sparkles } from 'lucide-react';

interface SavedStoryboardsModalProps {
  savedList: any[];
  onSelect: (id: string) => void;
  onDelete: (id: string) => void;
  onClose: () => void;
}

export const SavedStoryboardsModal: React.FC<SavedStoryboardsModalProps> = ({
  savedList,
  onSelect,
  onDelete,
  onClose
}) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 animate-fadeIn">
      <div className="flex max-h-[85vh] w-full max-w-2xl flex-col rounded-lg border border-[#222] bg-[#0a0a0a] shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#222] bg-[#080808] px-6 py-4">
          <div className="flex items-center gap-2.5">
            <Database className="h-5 w-5 text-[#f27d26]" />
            <div>
              <h3 className="text-base font-bold text-[#e0e0e0] font-mono">CLOUDFLARE KV // STORE</h3>
              <p className="text-xs text-[#777]">Penyimpanan sementara KV namespace (`STORYBOARD_KV`)</p>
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
        <div className="flex-1 overflow-y-auto p-6 space-y-3 bg-[#050505]">
          {savedList.length === 0 ? (
            <div className="text-center py-12 text-[#777] space-y-2">
              <Sparkles className="h-8 w-8 mx-auto text-[#444]" />
              <p className="text-sm font-medium text-[#aaa]">Belum ada storyboard yang tersimpan di Cloudflare KV.</p>
              <p className="text-xs text-[#666]">Buat storyboard baru untuk otomatis menyimpan ke KV store.</p>
            </div>
          ) : (
            savedList.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded border border-[#222] bg-[#0f0f0f] p-4 hover:border-[#333] hover:bg-[#141414] transition-all group"
              >
                <div className="space-y-1 max-w-[70%]">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-sm text-[#e0e0e0] group-hover:text-[#f27d26] transition-colors truncate">
                      {item.title}
                    </span>
                    <span className="text-[10px] font-mono font-semibold px-2 py-0.5 rounded bg-[#1a1a1a] text-[#f27d26] border border-[#333]">
                      {item.artStyle}
                    </span>
                  </div>
                  <p className="text-xs text-[#888] line-clamp-1">{item.logline}</p>
                  <div className="flex items-center gap-3 text-[11px] text-[#666] pt-1 font-mono">
                    <span className="flex items-center gap-1">
                      <Layers className="h-3 w-3 text-[#f27d26]" /> {item.sceneCount} Adegan
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="h-3 w-3" /> {item.totalDurationSeconds}s
                    </span>
                    <span>{new Date(item.createdAt).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    onClick={() => onDelete(item.id)}
                    className="p-2 rounded text-[#666] hover:text-rose-400 hover:bg-rose-950/30 transition-colors"
                    title="Hapus dari KV"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>

                  <button
                    onClick={() => {
                      onSelect(item.id);
                      onClose();
                    }}
                    className="flex items-center gap-1 rounded bg-[#f27d26] px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-black hover:bg-[#ff8c3a] transition-all shadow-md"
                  >
                    <span>Buka</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

