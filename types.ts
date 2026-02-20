
export interface BlobConfig {
  id: string;
  x: number;
  y: number;
  color: string;
  size: number;
  speed: number;
  noiseFreq: number;
  noiseAmp: number;
  opacity: number;
}

export interface LabSettings {
  globalSpeed: number;
  blur: number;
  background: string;
  showPoints: boolean;
  isPlaying: boolean;
  noiseComplexity: number;
}

export interface Preset {
  id: string;
  name: string;
  description: string;
  background: string;
  blur: number;
  blobs: BlobConfig[];
}
