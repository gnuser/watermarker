import React, { useState, useRef, useEffect } from 'react';
import WatermarkCanvas from './components/WatermarkCanvas';
import Controls from './components/Controls';
import AIAssistant from './components/AIAssistant';
import { WatermarkSettings, DEFAULT_SETTINGS } from './types';
import { useLocale } from './i18n/LocaleContext';

const App: React.FC = () => {
  const [imageSrc, setImageSrc] = useState<string | null>(null);
  const [settings, setSettings] = useState<WatermarkSettings>(DEFAULT_SETTINGS);
  const { t, locale, setLocale } = useLocale();

  useEffect(() => {
    document.title = locale === 'zh' ? 'SecureMark - ID 水印工具' : 'SecureMark - ID Watermarker';
  }, [locale]);

  // Ref to trigger download from the canvas component
  const downloadRef = useRef<(() => void) | null>(null);

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (typeof event.target?.result === 'string') {
          setImageSrc(event.target.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDownload = () => {
    if (downloadRef.current) {
      downloadRef.current();
    }
  };

  return (
    <div className="flex flex-col h-screen overflow-hidden">
      {/* Navbar */}
      <header className="flex-none h-16 bg-white border-b border-slate-200 flex items-center justify-between px-4 md:px-6 z-10 shadow-sm">
        <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-indigo-600 rounded-lg flex items-center justify-center text-white font-bold text-lg shrink-0">
                S
            </div>
            <h1 className="text-xl font-bold text-slate-800 tracking-tight truncate">{t('app.title')}</h1>
        </div>

        <div className="flex items-center gap-4">
            <label className="cursor-pointer bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-3 md:px-4 rounded-lg transition-colors flex items-center gap-2 text-sm whitespace-nowrap">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                </svg>
                <span className="hidden sm:inline">{t('app.uploadImage')}</span>
                <span className="inline sm:hidden">{t('app.uploadImageShort')}</span>
                <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="hidden"
                />
            </label>

            <button
              onClick={() => setLocale(locale === 'en' ? 'zh' : 'en')}
              className="bg-slate-100 hover:bg-slate-200 text-slate-700 font-medium py-2 px-3 rounded-lg transition-colors text-sm whitespace-nowrap"
            >
              {t('lang.switch')}
            </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 flex flex-col md:flex-row overflow-hidden relative">

        {/* Canvas Area */}
        <div className="flex-1 relative z-0 bg-slate-200/50 overflow-hidden h-full">
          <WatermarkCanvas
            imageSrc={imageSrc}
            settings={settings}
            onDownloadRef={downloadRef}
          />
        </div>

        {/* Controls Sidebar */}
        <div className="w-full md:w-80 lg:w-96 flex-none bg-white z-10 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.1)] md:shadow-none border-t border-slate-200 md:border-t-0 md:border-l h-[45vh] md:h-auto">
          <Controls
            settings={settings}
            onChange={setSettings}
            onDownload={handleDownload}
            hasImage={!!imageSrc}
          />
        </div>

      </main>

      <AIAssistant onSelectSuggestion={(text) => setSettings(prev => ({ ...prev, text }))} />
    </div>
  );
};

export default App;