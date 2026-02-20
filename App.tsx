
import React, { useState, useCallback, useRef } from 'react';
import { Sidebar } from './components/Sidebar';
import { Inspector } from './components/Inspector';
import { CanvasRenderer } from './components/CanvasRenderer';
import { Toolbar } from './components/Toolbar';
import { CodeExport } from './components/CodeExport';
import { LabSettings, BlobConfig, Preset } from './types';
import { DEFAULT_BLOBS, PRESETS } from './constants';

const App: React.FC = () => {
  const [blobs, setBlobs] = useState<BlobConfig[]>(DEFAULT_BLOBS);
  const [settings, setSettings] = useState<LabSettings>({
    globalSpeed: 1,
    blur: 60,
    background: '#09090b',
    showPoints: true,
    isPlaying: true,
    noiseComplexity: 2
  });
  const [selectedBlobId, setSelectedBlobId] = useState<string | null>(null);
  const [isExportOpen, setIsExportOpen] = useState(false);

  const updateBlob = useCallback((id: string, updates: Partial<BlobConfig>) => {
    setBlobs(prev => prev.map(b => b.id === id ? { ...b, ...updates } : b));
  }, []);

  const addBlob = useCallback(() => {
    const newBlob: BlobConfig = {
      id: Math.random().toString(36).substr(2, 9),
      x: Math.random() * 100,
      y: Math.random() * 100,
      color: '#' + Math.floor(Math.random()*16777215).toString(16),
      size: 600,
      speed: 0.5,
      noiseFreq: 0.002,
      noiseAmp: 100,
      opacity: 0.7
    };
    setBlobs(prev => [...prev, newBlob]);
    setSelectedBlobId(newBlob.id);
  }, []);

  const removeBlob = useCallback((id: string) => {
    setBlobs(prev => prev.filter(b => b.id !== id));
    if (selectedBlobId === id) setSelectedBlobId(null);
  }, [selectedBlobId]);

  const applyPreset = useCallback((preset: Preset) => {
    setBlobs(preset.blobs);
    setSettings(prev => ({
      ...prev,
      background: preset.background,
      blur: preset.blur
    }));
  }, []);

  return (
    <div className="flex h-screen w-full bg-zinc-950 text-zinc-100 overflow-hidden select-none">
      {/* Sidebar: Layers & Presets */}
      <Sidebar 
        blobs={blobs} 
        selectedId={selectedBlobId} 
        onSelect={setSelectedBlobId}
        onAdd={addBlob}
        onRemove={removeBlob}
        onApplyPreset={applyPreset}
      />

      {/* Main Content Area */}
      <div className="relative flex-1 flex flex-col h-full bg-black">
        <Toolbar 
          settings={settings} 
          onSettingsChange={setSettings} 
          onExport={() => setIsExportOpen(true)}
        />
        
        <div className="flex-1 relative overflow-hidden bg-zinc-900 shadow-inner">
          <CanvasRenderer 
            blobs={blobs} 
            settings={settings} 
            selectedId={selectedBlobId}
            onPointDrag={(id, x, y) => updateBlob(id, { x, y })}
            onSelect={setSelectedBlobId}
          />
        </div>

        {/* Timeline (Conceptual) */}
        <div className="h-10 bg-zinc-900/80 border-t border-zinc-800 flex items-center px-4 backdrop-blur-md">
           <div className="flex items-center space-x-4 w-full">
              <div className="flex items-center space-x-2">
                <button 
                  onClick={() => setSettings(s => ({ ...s, isPlaying: !s.isPlaying }))}
                  className="w-8 h-8 rounded-full hover:bg-zinc-800 flex items-center justify-center transition-colors"
                >
                  {settings.isPlaying ? (
                    <svg className="w-4 h-4 text-zinc-300" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z"/></svg>
                  ) : (
                    <svg className="w-4 h-4 text-zinc-300" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                  )}
                </button>
              </div>
              <div className="flex-1 h-1 bg-zinc-800 rounded-full relative overflow-hidden group cursor-pointer">
                <div className="absolute inset-0 bg-indigo-500/20 group-hover:bg-indigo-500/30 transition-colors"></div>
                <div className="h-full bg-indigo-500 w-[45%] rounded-full shadow-[0_0_8px_rgba(99,102,241,0.5)]"></div>
              </div>
              <span className="mono text-[10px] text-zinc-500 uppercase tracking-widest">Real-time Preview</span>
           </div>
        </div>
      </div>

      {/* Inspector: Properties */}
      <Inspector 
        blob={blobs.find(b => b.id === selectedBlobId) || null} 
        onUpdate={(updates) => selectedBlobId && updateBlob(selectedBlobId, updates)}
      />

      {/* Export Modal */}
      {isExportOpen && (
        <CodeExport 
          blobs={blobs} 
          settings={settings} 
          onClose={() => setIsExportOpen(false)} 
        />
      )}
    </div>
  );
};

export default App;
