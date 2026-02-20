
import React from 'react';
import { LabSettings } from '../types';

interface ToolbarProps {
  settings: LabSettings;
  onSettingsChange: (s: LabSettings) => void;
  onExport: () => void;
}

export const Toolbar: React.FC<ToolbarProps> = ({ settings, onSettingsChange, onExport }) => {
  return (
    <div className="h-16 border-b border-zinc-800 bg-zinc-950 flex items-center justify-between px-6 z-10">
      <div className="flex items-center space-x-6">
        <div className="flex items-center bg-zinc-900 border border-zinc-800 rounded-lg p-1">
           <button 
             onClick={() => onSettingsChange({ ...settings, showPoints: true })}
             className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
               settings.showPoints ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
             }`}
           >
             Design
           </button>
           <button 
             onClick={() => onSettingsChange({ ...settings, showPoints: false })}
             className={`px-3 py-1.5 rounded-md text-[10px] font-bold uppercase tracking-wider transition-all ${
               !settings.showPoints ? 'bg-zinc-800 text-white shadow-sm' : 'text-zinc-500 hover:text-zinc-300'
             }`}
           >
             Preview
           </button>
        </div>

        <div className="flex items-center space-x-4">
           <div className="flex flex-col">
              <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Global Speed</span>
              <input 
                type="range" 
                min="0" max="2" step="0.1" 
                value={settings.globalSpeed}
                onChange={(e) => onSettingsChange({ ...settings, globalSpeed: parseFloat(e.target.value) })}
                className="w-24 h-1 bg-zinc-800 rounded-full appearance-none accent-indigo-500"
              />
           </div>
           <div className="flex flex-col">
              <span className="text-[9px] font-bold text-zinc-600 uppercase tracking-widest mb-1">Global Blur</span>
              <input 
                type="range" 
                min="0" max="200" step="1" 
                value={settings.blur}
                onChange={(e) => onSettingsChange({ ...settings, blur: parseFloat(e.target.value) })}
                className="w-24 h-1 bg-zinc-800 rounded-full appearance-none accent-indigo-500"
              />
           </div>
        </div>
      </div>

      <div className="flex items-center space-x-3">
        <div className="flex items-center px-3 py-1.5 bg-zinc-900/50 rounded-lg border border-zinc-800 space-x-3">
           <span className="text-[10px] text-zinc-500 mono uppercase tracking-tight">BG</span>
           <input 
             type="color" 
             value={settings.background}
             onChange={(e) => onSettingsChange({ ...settings, background: e.target.value })}
             className="w-5 h-5 rounded-full overflow-hidden border-none cursor-pointer p-0 bg-transparent"
           />
        </div>
        
        <button 
          onClick={onExport}
          className="flex items-center space-x-2 bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-all shadow-lg shadow-indigo-500/10 active:scale-95"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16v1a2 2 0 002 2h12a2 2 0 002-2v-1m-4-4l-4 4m0 0l-4-4m4 4V4"/></svg>
          <span className="text-xs font-semibold">Export Code</span>
        </button>
      </div>
    </div>
  );
};
