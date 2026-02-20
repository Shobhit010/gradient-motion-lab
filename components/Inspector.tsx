
import React from 'react';
import { BlobConfig } from '../types';

interface InspectorProps {
  blob: BlobConfig | null;
  onUpdate: (updates: Partial<BlobConfig>) => void;
}

export const Inspector: React.FC<InspectorProps> = ({ blob, onUpdate }) => {
  if (!blob) {
    return (
      <div className="w-80 h-full border-l border-zinc-800 bg-zinc-950 p-8 flex flex-col items-center justify-center text-center">
        <div className="w-12 h-12 rounded-2xl bg-zinc-900 flex items-center justify-center mb-4 border border-zinc-800">
           <svg className="w-6 h-6 text-zinc-600" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M15 15l-2 5L9 9l11 4-5 2zm0 0l5 5M7.188 2.239l.777 2.897M5.136 7.965l-2.898-.777M13.95 4.05l-2.122 2.122m-5.657 5.656l-2.12 2.122"/></svg>
        </div>
        <h3 className="text-zinc-300 font-medium text-sm mb-1">No Layer Selected</h3>
        <p className="text-zinc-500 text-xs leading-relaxed px-4">
          Select a blob on the canvas or from the layers panel to adjust its properties.
        </p>
      </div>
    );
  }

  const Slider = ({ label, value, min, max, step, onChange, unit = "" }: any) => (
    <div className="mb-6">
      <div className="flex justify-between items-center mb-2">
        <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider">{label}</label>
        <span className="mono text-[11px] text-zinc-400 bg-zinc-900 px-1.5 py-0.5 rounded border border-zinc-800">{value}{unit}</span>
      </div>
      <input 
        type="range" 
        min={min} 
        max={max} 
        step={step} 
        value={value} 
        onChange={(e) => onChange(parseFloat(e.target.value))}
        className="w-full h-1.5 bg-zinc-800 rounded-lg appearance-none cursor-pointer accent-indigo-500"
      />
    </div>
  );

  return (
    <div className="w-80 h-full border-l border-zinc-800 bg-zinc-950 flex flex-col z-20 overflow-y-auto">
      <div className="p-6 border-b border-zinc-800">
        <div className="flex items-center space-x-3 mb-1">
          <div className="w-4 h-4 rounded-full border border-zinc-700" style={{ background: blob.color }} />
          <h2 className="font-semibold text-zinc-100">Properties</h2>
        </div>
        <p className="text-[10px] text-zinc-500 mono uppercase">UUID: {blob.id.slice(0, 8)}</p>
      </div>

      <div className="p-6">
        <div className="mb-8">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-3">Color & Appearance</label>
          <div className="flex items-center space-x-3 bg-zinc-900 p-3 rounded-xl border border-zinc-800">
            <input 
              type="color" 
              value={blob.color} 
              onChange={(e) => onUpdate({ color: e.target.value })}
              className="w-10 h-10 rounded-lg overflow-hidden border-none cursor-pointer bg-transparent"
            />
            <input 
              type="text" 
              value={blob.color.toUpperCase()} 
              onChange={(e) => onUpdate({ color: e.target.value })}
              className="bg-transparent border-none focus:ring-0 text-sm mono text-zinc-300 w-full"
            />
          </div>
        </div>

        <Slider label="Radius" value={blob.size} min={100} max={2000} step={10} onChange={(val: number) => onUpdate({ size: val })} unit="px" />
        <Slider label="Opacity" value={blob.opacity} min={0} max={1} step={0.05} onChange={(val: number) => onUpdate({ opacity: val })} />
        
        <div className="pt-6 mt-6 border-t border-zinc-900">
          <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-wider block mb-6">Motion Dynamics</label>
          <Slider label="Base Speed" value={blob.speed} min={0} max={5} step={0.1} onChange={(val: number) => onUpdate({ speed: val })} />
          <Slider label="Noise Frequency" value={blob.noiseFreq} min={0.0001} max={0.01} step={0.0001} onChange={(val: number) => onUpdate({ noiseFreq: val })} />
          <Slider label="Noise Amplitude" value={blob.noiseAmp} min={0} max={500} step={5} onChange={(val: number) => onUpdate({ noiseAmp: val })} />
        </div>

        <div className="mt-8 grid grid-cols-2 gap-3">
           <button className="flex items-center justify-center space-x-2 py-2 px-3 bg-zinc-900 hover:bg-zinc-800 rounded-lg border border-zinc-800 transition-colors">
              <span className="text-[10px] font-bold text-zinc-400 uppercase tracking-wider">Duplicate</span>
           </button>
           <button className="flex items-center justify-center space-x-2 py-2 px-3 bg-red-500/10 hover:bg-red-500/20 rounded-lg border border-red-500/20 transition-colors">
              <span className="text-[10px] font-bold text-red-500 uppercase tracking-wider">Delete</span>
           </button>
        </div>
      </div>
    </div>
  );
};
