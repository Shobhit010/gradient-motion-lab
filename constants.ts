
import { Preset, BlobConfig } from './types';

export const DEFAULT_BLOBS: BlobConfig[] = [
  {
    id: '1',
    x: 20,
    y: 30,
    color: '#3b82f6',
    size: 600,
    speed: 0.5,
    noiseFreq: 0.002,
    noiseAmp: 150,
    opacity: 0.8
  },
  {
    id: '2',
    x: 80,
    y: 20,
    color: '#8b5cf6',
    size: 700,
    speed: 0.4,
    noiseFreq: 0.0015,
    noiseAmp: 200,
    opacity: 0.7
  },
  {
    id: '3',
    x: 50,
    y: 80,
    color: '#ec4899',
    size: 550,
    speed: 0.6,
    noiseFreq: 0.0025,
    noiseAmp: 180,
    opacity: 0.6
  }
];

export const PRESETS: Preset[] = [
  {
    id: 'aurora-borealis',
    name: 'Aurora Borealis',
    description: 'Ethereal northern lights with deep greens and cyans.',
    background: '#020617',
    blur: 60,
    blobs: [
      { id: 'a1', x: 20, y: 40, color: '#10b981', size: 800, speed: 0.3, noiseFreq: 0.001, noiseAmp: 100, opacity: 0.6 },
      { id: 'a2', x: 70, y: 30, color: '#06b6d4', size: 900, speed: 0.2, noiseFreq: 0.0008, noiseAmp: 120, opacity: 0.5 },
      { id: 'a3', x: 50, y: 70, color: '#8b5cf6', size: 700, speed: 0.4, noiseFreq: 0.0015, noiseAmp: 80, opacity: 0.4 }
    ]
  },
  {
    id: 'cyber-sunset',
    name: 'Cyber Sunset',
    description: 'Electric oranges and deep purples for high-energy layouts.',
    background: '#180024',
    blur: 50,
    blobs: [
      { id: 'c1', x: 10, y: 80, color: '#f97316', size: 1000, speed: 0.8, noiseFreq: 0.003, noiseAmp: 200, opacity: 0.9 },
      { id: 'c2', x: 90, y: 20, color: '#d946ef', size: 600, speed: 0.6, noiseFreq: 0.002, noiseAmp: 150, opacity: 0.8 },
      { id: 'c3', x: 50, y: 50, color: '#6366f1', size: 800, speed: 0.4, noiseFreq: 0.001, noiseAmp: 100, opacity: 0.7 }
    ]
  },
  {
    id: 'minimal-slate',
    name: 'Minimal Slate',
    description: 'Sophisticated monochromatic shifts for professional interfaces.',
    background: '#09090b',
    blur: 80,
    blobs: [
      { id: 'm1', x: 30, y: 30, color: '#27272a', size: 900, speed: 0.2, noiseFreq: 0.0005, noiseAmp: 50, opacity: 0.5 },
      { id: 'm2', x: 70, y: 70, color: '#3f3f46', size: 800, speed: 0.15, noiseFreq: 0.0004, noiseAmp: 40, opacity: 0.4 },
      { id: 'm3', x: 50, y: 50, color: '#18181b', size: 1000, speed: 0.1, noiseFreq: 0.0003, noiseAmp: 30, opacity: 1 }
    ]
  }
];
