
import React, { useState } from 'react';
import { BlobConfig, LabSettings } from '../types';

interface CodeExportProps {
  blobs: BlobConfig[];
  settings: LabSettings;
  onClose: () => void;
}

export const CodeExport: React.FC<CodeExportProps> = ({ blobs, settings, onClose }) => {
  const [activeTab, setActiveTab] = useState<'react' | 'css'>('react');

  const reactCode = `
import React, { useEffect, useRef } from 'react';

const GradientMotion = () => {
  const canvasRef = useRef(null);
  const blobs = ${JSON.stringify(blobs, null, 2)};
  const settings = ${JSON.stringify(settings, null, 2)};
  
  useEffect(() => {
    let time = 0;
    let animationFrame;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    
    const render = () => {
      time += 1 * settings.globalSpeed;
      ctx.fillStyle = settings.background;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.filter = \`blur(\${settings.blur}px)\`;
      
      blobs.forEach(blob => {
        const t = time * blob.speed;
        const offsetX = Math.sin(t * blob.noiseFreq * 10) * blob.noiseAmp;
        const offsetY = Math.cos(t * blob.noiseFreq * 12) * blob.noiseAmp;
        const centerX = (blob.x / 100) * canvas.width + offsetX;
        const centerY = (blob.y / 100) * canvas.height + offsetY;
        
        const g = ctx.createRadialGradient(centerX, centerY, 0, centerX, centerY, blob.size);
        g.addColorStop(0, blob.color + Math.round(blob.opacity * 255).toString(16));
        g.addColorStop(1, 'transparent');
        
        ctx.fillStyle = g;
        ctx.globalCompositeOperation = 'lighter';
        ctx.beginPath();
        ctx.arc(centerX, centerY, blob.size, 0, Math.PI * 2);
        ctx.fill();
      });
      
      animationFrame = requestAnimationFrame(render);
    };
    
    render();
    return () => cancelAnimationFrame(animationFrame);
  }, []);

  return <canvas ref={canvasRef} style={{ width: '100%', height: '100%' }} />;
};
  `;

  const cssCode = `
/* Static CSS Backup */
.gradient-bg {
  background-color: ${settings.background};
  position: relative;
  overflow: hidden;
  filter: blur(${settings.blur}px);
}

${blobs.map((b, i) => `
.blob-${i} {
  position: absolute;
  top: ${b.y}%;
  left: ${b.x}%;
  width: ${b.size}px;
  height: ${b.size}px;
  background: radial-gradient(circle, ${b.color} 0%, transparent 70%);
  opacity: ${b.opacity};
  transform: translate(-50%, -50%);
}`).join('\n')}
  `;

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-6">
      <div className="bg-zinc-950 border border-zinc-800 rounded-3xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-2xl">
        <div className="p-6 border-b border-zinc-800 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-white mb-1">Export Handoff</h2>
            <p className="text-zinc-500 text-xs uppercase tracking-widest mono">Project_Manifest_v1.json</p>
          </div>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-zinc-900 rounded-full text-zinc-500 transition-colors"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"/></svg>
          </button>
        </div>

        <div className="flex-1 overflow-hidden flex flex-col">
          <div className="flex border-b border-zinc-900 p-2">
             <button 
               onClick={() => setActiveTab('react')}
               className={`px-4 py-2 rounded-lg text-sm transition-all ${activeTab === 'react' ? 'bg-indigo-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
             >
               React / Canvas
             </button>
             <button 
               onClick={() => setActiveTab('css')}
               className={`px-4 py-2 rounded-lg text-sm transition-all ${activeTab === 'css' ? 'bg-indigo-600 text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
             >
               Static CSS
             </button>
          </div>
          
          <div className="flex-1 overflow-auto bg-black/50 p-6">
            <pre className="mono text-xs text-indigo-300 leading-relaxed">
              <code>{activeTab === 'react' ? reactCode : cssCode}</code>
            </pre>
          </div>
        </div>

        <div className="p-6 border-t border-zinc-800 flex justify-end items-center space-x-4">
           <span className="text-[10px] text-zinc-500 mono uppercase">Ready for production implementation</span>
           <button className="bg-white text-black px-6 py-2.5 rounded-xl font-bold text-sm hover:bg-zinc-200 transition-all active:scale-95">
             Copy to Clipboard
           </button>
        </div>
      </div>
    </div>
  );
};
