
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/
import React, { useState, useEffect, useRef } from 'react';
import { INTRO_STYLES, CUSTOM_STYLE } from './constants';
import { IntroStyle } from './types';
import { ALL_VOICES } from './voices';
import { StyleSelector } from './components/StyleSelector';
import { BauhausButton, getColorClass, DownloadIcon } from './components/BauhausComponents';
import { ConfigurationModal } from './components/ConfigurationModal';
import { SystemPromptModal } from './components/SystemPromptModal';
import { LandingView } from './components/LandingView';
import { generateSpeech, createWavBlob, dramatizeText } from './services/geminiService';

const Footer: React.FC<{ className?: string }> = ({ className }) => (
  <div className={`p-4 border-t-4 border-bauhaus-red bg-bauhaus-black text-[8px] text-gray-400 font-bold uppercase tracking-wider ${className}`}>
    Консоль управляется <span className="text-bauhaus-red font-black">Патриархом Каном</span> | Планета Этерна
  </div>
);

const App: React.FC = () => {
  const [view, setView] = useState<'landing' | 'console'>('landing');
  const [currentStyle, setCurrentStyle] = useState<IntroStyle>(INTRO_STYLES[0]);
  const [text, setText] = useState<string>(INTRO_STYLES[0].templateText);
  const [isConfigOpen, setIsConfigOpen] = useState(false);
  const [isPromptOpen, setIsPromptOpen] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState<string>(INTRO_STYLES[0].defaultVoice);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isDramatizing, setIsDramatizing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [downloadData, setDownloadData] = useState<{ url: string, filename: string } | null>(null);
  const [customStylePrompt, setCustomStylePrompt] = useState<string>(CUSTOM_STYLE.description);
  const [progress, setProgress] = useState(0);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceRef = useRef<AudioBufferSourceNode | null>(null);
  const audioElemRef = useRef<HTMLAudioElement | null>(null);
  const generationIdRef = useRef(0);
  const animationRef = useRef<number | null>(null);
  const startTimeRef = useRef<number>(0);
  const durationRef = useRef<number>(0);

  useEffect(() => { setDownloadData(null); }, [selectedVoice]);

  const handleStyleChange = (style: IntroStyle) => {
    setCurrentStyle(style);
    setText(style.templateText);
    setSelectedVoice(style.defaultVoice);
    setError(null);
    setDownloadData(null);
  };

  const handleCustomize = () => {
    setCurrentStyle(CUSTOM_STYLE);
    setText(CUSTOM_STYLE.templateText);
    setError(null);
    setDownloadData(null);
    if (!customStylePrompt) setCustomStylePrompt(CUSTOM_STYLE.description);
  };

  const handleStop = () => {
    if (sourceRef.current) { sourceRef.current.stop(); sourceRef.current = null; }
    if (audioElemRef.current) { audioElemRef.current.pause(); audioElemRef.current.currentTime = 0; audioElemRef.current = null; }
    if (animationRef.current) { cancelAnimationFrame(animationRef.current); animationRef.current = null; }
    setIsPlaying(false);
    setProgress(0);
  };

  const getStylePrompt = () => currentStyle.id === 'custom' ? customStylePrompt : currentStyle.description;

  const handleDramatize = async () => {
    if (!text.trim()) return;
    setIsDramatizing(true);
    setError(null);
    try {
      const stylePrompt = getStylePrompt();
      const dramaticText = await dramatizeText(text, stylePrompt);
      setText(dramaticText);
      setDownloadData(null);
    } catch (err) {
      setError("Ошибка аугментации сигнала.");
    } finally {
      setIsDramatizing(false);
    }
  };

  const handlePlay = async () => {
    if (isPlaying) { handleStop(); return; }
    if (isGenerating) { setIsGenerating(false); generationIdRef.current += 1; return; }
    if (downloadData && text.trim()) {
      try {
        const audio = new Audio(downloadData.url);
        audioElemRef.current = audio;
        setIsPlaying(true);
        audio.ontimeupdate = () => {
          if (audio.duration) {
            setProgress((audio.currentTime / audio.duration) * 100);
          }
        };
        audio.onended = () => { setIsPlaying(false); audioElemRef.current = null; setProgress(0); };
        await audio.play();
        return;
      } catch (e) { setDownloadData(null); }
    }
    if (!text.trim()) return;
    setIsGenerating(true);
    setError(null);
    const currentGenId = ++generationIdRef.current;
    if (!audioContextRef.current) { audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)(); }
    const ctx = audioContextRef.current;

    try {
      const result = await generateSpeech(text, selectedVoice, getStylePrompt());
      if (currentGenId !== generationIdRef.current) return;
      const blob = createWavBlob(result.rawData);
      const url = URL.createObjectURL(blob);
      setDownloadData({ url, filename: `infinity-dispatch-${currentStyle.id}.wav` });
      setIsGenerating(false);
      setIsPlaying(true);
      const source = ctx.createBufferSource();
      source.buffer = result.buffer;
      source.connect(ctx.destination);
      sourceRef.current = source;
      
      durationRef.current = result.buffer.duration;
      startTimeRef.current = ctx.currentTime;
      
      const updateProgress = () => {
        if (!sourceRef.current) return;
        const elapsed = ctx.currentTime - startTimeRef.current;
        const percent = Math.min(100, (elapsed / durationRef.current) * 100);
        setProgress(percent);
        if (percent < 100) {
          animationRef.current = requestAnimationFrame(updateProgress);
        }
      };
      
      source.onended = () => { 
        setIsPlaying(false); 
        sourceRef.current = null; 
        setProgress(0);
        if (animationRef.current) cancelAnimationFrame(animationRef.current);
      };
      source.start();
      animationRef.current = requestAnimationFrame(updateProgress);
    } catch (err) {
      if (currentGenId === generationIdRef.current) {
        setError("Ошибка сети: Ядро ИИ недоступно.");
        setIsGenerating(false);
      }
    }
  };

  const handleDownload = async () => {
    if (!downloadData) return;
    const a = document.createElement('a');
    a.href = downloadData.url;
    a.download = downloadData.filename;
    a.click();
  };

  if (view === 'landing') {
    return <LandingView onStart={() => setView('console')} />;
  }

  const activeVoiceLabel = ALL_VOICES.find(v => v.name === selectedVoice)?.name || selectedVoice;
  const promptPreview = getStylePrompt().replace(/\n/g, ' ').slice(0, 50);

  return (
    <div className="flex flex-col md:flex-row bg-bauhaus-black font-sans text-bauhaus-white h-screen w-full overflow-hidden animate-in fade-in duration-700">
      <div className="w-full md:w-1/4 md:min-w-[300px] h-[180px] md:h-full flex-shrink-0 border-b-4 md:border-b-0 md:border-r-4 border-bauhaus-red z-10 flex flex-col bg-bauhaus-gray">
        <div className="p-4 border-b-2 border-bauhaus-red bg-bauhaus-black flex justify-between items-center">
            <div className="text-[10px] font-black text-bauhaus-red uppercase tracking-widest">Статус системы: Оптимально</div>
            <button onClick={() => setView('landing')} className="text-[8px] border border-gray-600 px-1 hover:bg-gray-800">Выход</button>
        </div>
        <StyleSelector selectedStyle={currentStyle} onSelect={handleStyleChange} onCustomize={handleCustomize} />
        <Footer className="hidden md:block" />
      </div>
      <div className="flex-1 flex flex-col h-full relative min-w-0 overflow-hidden">
        <div className="flex-shrink-0 border-b-4 border-bauhaus-red p-3 md:p-8 bg-bauhaus-black flex justify-between items-start z-10">
          <div>
            <h1 className="text-2xl md:text-4xl lg:text-5xl font-black uppercase tracking-tighter mb-1 md:mb-2 text-bauhaus-white">
                Infinity <span className="text-bauhaus-red">Dispatch</span>
            </h1>
            <div className="flex items-center gap-3">
              <span className={`px-2 py-0.5 md:px-3 md:py-1 text-[10px] md:text-sm font-bold uppercase text-black bg-bauhaus-red`}>
                Режим консоли: Активен
              </span>
              <span className="font-bold uppercase tracking-widest text-xs md:text-base text-bauhaus-blue">{currentStyle.name}</span>
            </div>
          </div>
        </div>
        <div className="flex-1 p-3 md:p-8 bg-bauhaus-black relative flex flex-col min-h-0">
          <div className="flex flex-col md:flex-row justify-between md:items-center gap-x-4 gap-y-2 mb-2 md:mb-4 z-30 relative">
            <button onClick={() => setIsPromptOpen(true)} className="flex-1 text-left px-3 py-2 border-2 border-dashed border-bauhaus-red bg-bauhaus-gray hover:bg-bauhaus-black flex items-center gap-2">
              <span className="text-[10px] font-bold uppercase text-white px-1.5 py-0.5 rounded-sm bg-bauhaus-red">Сигнал</span>
              <span className="font-mono text-xs text-bauhaus-blue truncate">{promptPreview}...</span>
            </button>
            <div className="flex items-center gap-3">
                <button onClick={handleDramatize} disabled={isDramatizing} className="text-[10px] md:text-sm font-bold uppercase border-2 border-bauhaus-blue px-2 py-1 bg-bauhaus-gray text-bauhaus-blue shadow-hard-blue hover:-translate-y-0.5">
                  {isDramatizing ? 'Шифрование...' : '⚡ Аугментация'}
                </button>
            </div>
          </div>
          <div className="relative flex-1 shadow-hard bg-bauhaus-gray border-4 border-bauhaus-red mb-2">
            <textarea 
              className="w-full h-full resize-none p-4 md:p-6 text-lg md:text-3xl font-bold bg-transparent outline-none text-bauhaus-white placeholder-gray-700" 
              placeholder="Введите сообщение диспетчера..."
              value={text} 
              onChange={(e) => { setText(e.target.value); setDownloadData(null); }} 
            />
          </div>
          {error && <div className="p-4 bg-bauhaus-red text-white font-bold border-4 border-black">ОШИБКА СИГНАЛА: {error}</div>}
        </div>
        <div className="flex-shrink-0 border-t-4 border-bauhaus-red bg-bauhaus-black p-3 md:p-8 z-20 relative">
          {/* Progress Bar */}
          <div className="absolute top-0 left-0 w-full h-1 md:h-2 bg-gray-900 overflow-hidden">
            {isGenerating ? (
              <div className="h-full bg-bauhaus-yellow w-full animate-pulse" />
            ) : (
              <div 
                className="h-full bg-bauhaus-blue transition-all duration-75 ease-linear"
                style={{ width: `${progress}%` }}
              />
            )}
          </div>
          <div className="flex items-center justify-between mt-2 md:mt-0">
            <BauhausButton onClick={handleDownload} disabled={!downloadData} variant="primary" icon={<DownloadIcon className="w-5 h-5" />}>ИЗВЛЕЧЬ</BauhausButton>
            <button 
              onClick={handlePlay} 
              className={`w-14 h-14 md:w-24 md:h-24 rounded-full border-4 border-white flex items-center justify-center transition-all shadow-hard ${(isPlaying || isGenerating) ? 'bg-bauhaus-blue' : 'bg-bauhaus-red'}`}
            >
              {isGenerating ? <div className="flex gap-1"><div className="w-2 h-2 bg-white animate-pulse" /><div className="w-2 h-2 bg-white animate-pulse delay-75" /></div> : isPlaying ? <div className="w-8 h-8 bg-white" /> : <div className="w-0 h-0 border-t-[15px] border-t-transparent border-l-[25px] border-l-white border-b-[15px] border-b-transparent ml-2" />}
            </button>
            <div className="text-right">
              <div className="text-[10px] font-bold uppercase text-gray-500">Аудио Ядро</div>
              <button onClick={() => setIsConfigOpen(true)} className="text-xs md:text-lg font-bold border-2 border-bauhaus-blue px-2 py-1 bg-bauhaus-black text-bauhaus-blue">{activeVoiceLabel}</button>
            </div>
          </div>
        </div>
      </div>
      <ConfigurationModal isOpen={isConfigOpen} onClose={() => setIsConfigOpen(false)} selectedVoice={selectedVoice} onVoiceChange={setSelectedVoice} />
      <SystemPromptModal isOpen={isPromptOpen} onClose={() => setIsPromptOpen(false)} prompt={getStylePrompt()} isEditable={currentStyle.id === 'custom'} onSave={(p, v) => { setCustomStylePrompt(p); if (v) setSelectedVoice(v); }} currentVoice={selectedVoice} />
    </div>
  );
};

export default App;
