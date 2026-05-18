import React, { useEffect, useRef, useState } from 'react';
import { WatermarkSettings } from '../types';
import { useLocale } from '../i18n/LocaleContext';

interface WatermarkCanvasProps {
  imageSrc: string | null;
  settings: WatermarkSettings;
  onDownloadRef: React.MutableRefObject<(() => void) | null>;
}

const WatermarkCanvas: React.FC<WatermarkCanvasProps> = ({ imageSrc, settings, onDownloadRef }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [naturalSize, setNaturalSize] = useState({ width: 0, height: 0 });
  const { t } = useLocale();

  // Expose download function to parent
  useEffect(() => {
    onDownloadRef.current = async () => {
      const canvas = canvasRef.current;
      if (!canvas || !imageSrc) return;

      const fileName = `watermarked_${Date.now()}.png`;

      // Convert canvas to blob
      const blob = await new Promise<Blob | null>((resolve) => {
        canvas.toBlob(resolve, 'image/png');
      });

      if (!blob) return;

      // Try Web Share API first (works well on mobile)
      if (navigator.share && navigator.canShare) {
        const file = new File([blob], fileName, { type: 'image/png' });
        const shareData = { files: [file] };

        if (navigator.canShare(shareData)) {
          try {
            await navigator.share(shareData);
            return;
          } catch (err) {
            // User cancelled or share failed, fall through to download
            if ((err as Error).name === 'AbortError') return;
          }
        }
      }

      // Fallback: create object URL and trigger download
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = fileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    };
  }, [imageSrc, onDownloadRef]);

  // Main drawing effect
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !imageSrc) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.src = imageSrc;

    img.onload = () => {
      // Set canvas size to match actual image resolution
      canvas.width = img.width;
      canvas.height = img.height;
      setNaturalSize({ width: img.width, height: img.height });

      // 1. Draw original image
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      ctx.drawImage(img, 0, 0);

      // 2. Configure text style
      ctx.font = `bold ${settings.fontSize}px sans-serif`;
      ctx.fillStyle = settings.color;
      ctx.globalAlpha = settings.opacity;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';

      // 3. Calculate grid layout
      const diag = Math.sqrt(canvas.width ** 2 + canvas.height ** 2);
      const angleRad = (settings.rotation * Math.PI) / 180;

      // Save state before loop
      ctx.save();

      const gutterX = settings.gapX + ctx.measureText(settings.text).width;
      const gutterY = settings.gapY + settings.fontSize;

      ctx.translate(canvas.width / 2, canvas.height / 2);
      ctx.rotate(angleRad);
      ctx.translate(-diag, -diag);

      for (let y = 0; y < diag * 2; y += gutterY) {
        for (let x = 0; x < diag * 2; x += gutterX) {
           const offsetX = (y / gutterY) % 2 === 0 ? 0 : gutterX / 2;

           ctx.fillText(settings.text, x + offsetX, y);
        }
      }

      ctx.restore();
    };

  }, [imageSrc, settings]);

  if (!imageSrc) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-400 bg-slate-100 rounded-xl border-2 border-dashed border-slate-300 mx-4">
        <svg xmlns="http://www.w3.org/2000/svg" className="h-16 w-16 mb-4 opacity-50" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
        </svg>
        <p className="text-lg font-medium">{t('canvas.emptyTitle')}</p>
        <p className="text-sm">{t('canvas.emptyDesc')}</p>
      </div>
    );
  }

  return (
    <div
        ref={containerRef}
        className="w-full h-full flex items-center justify-center bg-slate-200/50 overflow-hidden relative p-4 md:p-8"
        style={{
            backgroundImage: 'radial-gradient(#cbd5e1 1px, transparent 1px)',
            backgroundSize: '20px 20px'
        }}
    >
      <canvas
        ref={canvasRef}
        className="max-w-full max-h-full shadow-2xl bg-white object-contain"
        style={{ imageRendering: 'auto' }}
      />
      <div className="absolute bottom-4 left-4 bg-black/50 text-white px-2 py-1 rounded text-xs backdrop-blur-sm pointer-events-none">
          {naturalSize.width} x {naturalSize.height} px
      </div>
    </div>
  );
};

export default WatermarkCanvas;