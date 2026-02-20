
import React from 'react';
import { BlobConfig, Preset } from '../types';
import { PRESETS } from '../constants';

interface SidebarProps {
  blobs: BlobConfig[];
  selectedId: string | null;
  onSelect: (id: string | null) => void;
  onAdd: () => void;
  onRemove: (id: string) => void;
  onApplyPreset: (p: Preset) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ 
  blobs, selectedId, onSelect, onAdd, onRemove, onApplyPreset 
}) => {
  return (
    <div className="w-72 h-full border-r border-zinc-800 bg-zinc-950 flex flex-col z-20">
      <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
        <h1 className="text-lg font-bold tracking-tight bg-gradient-to-br from-white to-zinc-500 bg-clip-text text-transparent">
          Gradient Motion Lab
        </h1>
        <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse shadow-[0_0_8px_rgba(34,197,94,0.5)]"></div>
      </div>

      <div className="flex-1 overflow-y-auto">
        <section className="p-4">
          <div className="flex items-center justify-between mb-3 px-2">
            <h2 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em]">Layers</h2>
            <button 
              onClick={onAdd}
              className="p-1 hover:bg-zinc-800 rounded text-zinc-400 transition-colors"
              title="Add Blob"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4v16m8-8H4"/></svg>
            </button>
          </div>
          
          <div className="space-y-1">
            {blobs.map((blob, idx) => (
              <div 
                key={blob.id}
                onClick={() => onSelect(blob.id)}
                className={`group flex items-center px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${
                  selectedId === blob.id ? 'bg-indigo-500/10 border border-indigo-500/30 ring-1 ring-indigo-500/20' : 'hover:bg-zinc-900 border border-transparent'
                }`}
              >
                <div 
                  className="w-3 h-3 rounded-full mr-3 shadow-sm" 
                  style={{ backgroundColor: blob.color, boxShadow: `0 0 8px ${blob.color}44` }}
                />
                <span className={`text-sm flex-1 ${selectedId === blob.id ? 'text-indigo-200 font-medium' : 'text-zinc-400'}`}>
                  Blob {idx + 1}
                </span>
                <button 
                  onClick={(e) => { e.stopPropagation(); onRemove(blob.id); }}
                  className="opacity-0 group-hover:opacity-100 p-1 hover:text-red-400 text-zinc-600 transition-all"
                >
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="p-4 border-t border-zinc-900/50">
          <h2 className="text-[10px] font-bold text-zinc-500 uppercase tracking-[0.2em] mb-4 px-2">Presets</h2>
          <div className="space-y-4">
            {PRESETS.map((preset) => (
              <div 
                key={preset.id}
                onClick={() => onApplyPreset(preset)}
                className="group relative h-20 rounded-xl overflow-hidden cursor-pointer border border-zinc-800/50 hover:border-zinc-700 transition-all"
              >
                <div 
                  className="absolute inset-0 opacity-40 transition-transform duration-700 group-hover:scale-110"
                  style={{ background: `linear-gradient(135deg, ${preset.blobs[0].color}, ${preset.blobs[1].color})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent p-3 flex flex-col justify-end">
                  <span className="text-xs font-semibold text-white">{preset.name}</span>
                  <span className="text-[10px] text-zinc-400 truncate opacity-0 group-hover:opacity-100 transition-opacity">
                    {preset.description}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <div className="p-4 border-t border-zinc-800 mt-auto">
        <div className="bg-zinc-900/50 rounded-xl p-3 border border-zinc-800/50">
          <p className="text-[10px] text-zinc-500 leading-relaxed">
            Gradient Motion Lab v1.0.0<br/>
            Engineered for high-performance creative workflows.
          </p>
        </div>
      </div>
    </div>
  );
};
