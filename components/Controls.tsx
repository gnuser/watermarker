import React from 'react';
import { WatermarkSettings } from '../types';
import { useLocale } from '../i18n/LocaleContext';

interface ControlsProps {
  settings: WatermarkSettings;
  onChange: (newSettings: WatermarkSettings) => void;
  onDownload: () => void;
  hasImage: boolean;
}

const Controls: React.FC<ControlsProps> = ({ settings, onChange, onDownload, hasImage }) => {
  const { t } = useLocale();

  const handleChange = (key: keyof WatermarkSettings, value: string | number) => {
    onChange({ ...settings, [key]: value });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      {/* Scrollable Settings Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-8">

        {/* Header */}
        <div>
          <h2 className="text-lg font-semibold text-slate-800">{t('controls.title')}</h2>
          <p className="text-sm text-slate-500">{t('controls.subtitle')}</p>
        </div>

        {/* Text Input */}
        <div className="space-y-3">
          <label className="block text-sm font-medium text-slate-700">{t('controls.text')}</label>
          <textarea
            value={settings.text}
            onChange={(e) => handleChange('text', e.target.value)}
            className="w-full px-3 py-2 border border-slate-300 rounded-lg shadow-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 text-sm"
            rows={2}
          />
        </div>

        {/* Sliders Group */}
        <div className="space-y-6">

          {/* Font Size */}
          <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-xs font-medium text-slate-600">{t('controls.fontSize')}</label>
              <span className="text-xs text-slate-400">{settings.fontSize}px</span>
            </div>
            <input
              type="range"
              min="10"
              max="200"
              value={settings.fontSize}
              onChange={(e) => handleChange('fontSize', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          {/* Opacity */}
          <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-xs font-medium text-slate-600">{t('controls.opacity')}</label>
              <span className="text-xs text-slate-400">{Math.round(settings.opacity * 100)}%</span>
            </div>
            <input
              type="range"
              min="0.05"
              max="1"
              step="0.05"
              value={settings.opacity}
              onChange={(e) => handleChange('opacity', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

          {/* Rotation */}
          <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-xs font-medium text-slate-600">{t('controls.rotation')}</label>
              <span className="text-xs text-slate-400">{settings.rotation}°</span>
            </div>
            <input
              type="range"
              min="-90"
              max="90"
              value={settings.rotation}
              onChange={(e) => handleChange('rotation', Number(e.target.value))}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>

           {/* Density (Gap) */}
           <div className="space-y-1">
            <div className="flex justify-between">
              <label className="text-xs font-medium text-slate-600">{t('controls.spacing')}</label>
              <span className="text-xs text-slate-400">{settings.gapX}px</span>
            </div>
            <input
              type="range"
              min="50"
              max="500"
              value={settings.gapX}
              onChange={(e) => {
                 const val = Number(e.target.value);
                 onChange({ ...settings, gapX: val, gapY: val });
              }}
              className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
            />
          </div>
        </div>

        {/* Color */}
        <div className="space-y-3">
            <label className="block text-sm font-medium text-slate-700">{t('controls.color')}</label>
            <div className="flex items-center gap-3">
                <input
                    type="color"
                    value={settings.color}
                    onChange={(e) => handleChange('color', e.target.value)}
                    className="h-10 w-10 rounded border border-slate-300 cursor-pointer p-1 bg-white"
                />
                <span className="text-sm text-slate-500 font-mono uppercase">{settings.color}</span>
            </div>
        </div>
      </div>

      {/* Footer Action (Sticky) */}
      <div className="flex-none p-4 md:p-6 border-t border-slate-200 bg-slate-50 z-10">
        <button
          onClick={onDownload}
          disabled={!hasImage}
          className={`w-full py-3 px-4 rounded-xl shadow-md font-semibold text-white transition-all
            ${hasImage
                ? 'bg-indigo-600 hover:bg-indigo-700 hover:shadow-lg focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2'
                : 'bg-slate-300 cursor-not-allowed'}`}
        >
          {hasImage ? t('controls.download') : t('controls.uploadFirst')}
        </button>
      </div>
    </div>
  );
};

export default Controls;