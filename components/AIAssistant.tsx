import React, { useState } from 'react';
import { generateWatermarkSuggestions } from '../services/geminiService';
import { useLocale } from '../i18n/LocaleContext';

interface AIAssistantProps {
  onSelectSuggestion: (text: string) => void;
}

const AIAssistant: React.FC<AIAssistantProps> = ({ onSelectSuggestion }) => {
  const [purpose, setPurpose] = useState('');
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const { t } = useLocale();

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!purpose.trim()) return;

    setLoading(true);
    setSuggestions([]);
    try {
      const results = await generateWatermarkSuggestions(purpose);
      setSuggestions(results);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (!isOpen) {
    return (
        <button
            onClick={() => setIsOpen(true)}
            className="fixed bottom-6 right-6 z-50 bg-gradient-to-r from-purple-600 to-indigo-600 text-white p-4 rounded-full shadow-xl hover:shadow-2xl hover:scale-105 transition-all flex items-center gap-2"
        >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <span className="font-semibold">{t('ai.button')}</span>
        </button>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 w-80 md:w-96 bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden animate-fade-in-up max-h-[80vh]">
      <div className="p-4 bg-gradient-to-r from-purple-600 to-indigo-600 flex justify-between items-center text-white">
        <div className="flex items-center gap-2">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span className="font-bold">{t('ai.title')}</span>
        </div>
        <button onClick={() => setIsOpen(false)} className="hover:bg-white/20 p-1 rounded-full transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
            </svg>
        </button>
      </div>

      <div className="p-4 bg-slate-50 border-b border-slate-100">
        <p className="text-xs text-slate-500 mb-3">
            {t('ai.instruction')}
        </p>
        <form onSubmit={handleGenerate} className="flex gap-2">
            <input
                type="text"
                value={purpose}
                onChange={(e) => setPurpose(e.target.value)}
                placeholder={t('ai.placeholder')}
                className="flex-1 px-3 py-2 text-sm border border-slate-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:outline-none"
            />
            <button
                type="submit"
                disabled={loading || !purpose.trim()}
                className="bg-purple-600 text-white px-3 py-2 rounded-lg text-sm font-semibold hover:bg-purple-700 disabled:opacity-50 transition-colors"
            >
                {loading ? t('ai.loading') : t('ai.ask')}
            </button>
        </form>
      </div>

      <div className="p-4 flex-1 overflow-y-auto bg-white max-h-60">
        {loading && (
            <div className="flex flex-col items-center justify-center py-8 space-y-3">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
                <p className="text-xs text-slate-400">{t('ai.thinking')}</p>
            </div>
        )}

        {!loading && suggestions.length > 0 && (
             <div className="space-y-2">
                 <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">{t('ai.suggestions')}</p>
                 {suggestions.map((text, idx) => (
                     <button
                        key={idx}
                        onClick={() => onSelectSuggestion(text)}
                        className="w-full text-left p-3 rounded-lg border border-slate-100 hover:border-purple-200 hover:bg-purple-50 transition-all group"
                     >
                        <p className="text-sm font-medium text-slate-700 group-hover:text-purple-700">{text}</p>
                     </button>
                 ))}
             </div>
        )}

        {!loading && suggestions.length === 0 && (
            <div className="text-center py-8 text-slate-400 text-sm">
                {t('ai.empty')}
            </div>
        )}
      </div>
    </div>
  );
};

export default AIAssistant;