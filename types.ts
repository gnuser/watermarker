export interface WatermarkSettings {
  text: string;
  fontSize: number;
  color: string;
  opacity: number;
  rotation: number;
  gapX: number;
  gapY: number;
}

export const DEFAULT_SETTINGS: WatermarkSettings = {
  text: 'FOR VERIFICATION ONLY',
  fontSize: 24,
  color: '#000000',
  opacity: 0.3,
  rotation: -30,
  gapX: 150,
  gapY: 150,
};

export interface Suggestion {
  label: string;
  text: string;
}
