import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import ResultCard from './components/ResultCard';
import Footer from './components/Footer';
import Button from './components/Button';
import HistorySidebar from './components/HistorySidebar';
import { analyzeUrl } from './services/geminiService';
import { getHistory, addToHistory, clearHistory } from './services/historyService';
import { AnalysisState, HistoryItem } from './types';
import { Search, Link as LinkIcon, AlertCircle } from 'lucide-react';

const App: React.FC = () => {
  const [url, setUrl] = useState('');
  const [analysis, setAnalysis] = useState<AnalysisState>({
    status: 'idle',
    data: null,
    error: null,
  });

  // History State
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [isHistoryOpen, setIsHistoryOpen] = useState(false);

  // Load history on mount
  useEffect(() => {
    setHistory(getHistory());
  }, []);

  const handleAnalyze = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!url.trim()) return;

    setAnalysis({ status: 'loading', data: null, error: null });

    try {
      const data = await analyzeUrl(url);
      setAnalysis({ status: 'success', data, error: null });
      
      // Save to history
      const updatedHistory = addToHistory(data);
      setHistory(updatedHistory);
    } catch (err: any) {
      setAnalysis({ 
        status: 'error', 
        data: null, 
        error: err.message || "Failed to analyze the URL. Please check if the link is valid and public." 
      });
    }
  };

  const handleHistorySelect = (item: HistoryItem) => {
    setUrl(item.originalUrl || '');
    setAnalysis({
      status: 'success',
      data: item,
      error: null
    });
    // Scroll to top to see result
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleClearHistory = () => {
    if (confirm("Are you sure you want to clear your download history?")) {
      clearHistory();
      setHistory([]);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0f172a] text-slate-50 selection:bg-blue-500/30">
      <Header onHistoryClick={() => setIsHistoryOpen(true)} />

      <HistorySidebar 
        isOpen={isHistoryOpen}
        onClose={() => setIsHistoryOpen(false)}
        history={history}
        onSelect={handleHistorySelect}
        onClear={handleClearHistory}
      />

      <main className="flex-grow flex flex-col items-center justify-start px-4 pt-12 pb-20">
        
        {/* Hero Section */}
        <div className="text-center max-w-2xl mb-10 space-y-4">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 animate-gradient-x">
             Social Media Downloader & Analyst
          </h1>
          <p className="text-slate-400 text-lg">
            Paste a link from YouTube, Facebook, or Instagram to extract metadata, generate summaries, and prepare downloads.
          </p>
        </div>

        {/* Input Section */}
        <div className="w-full max-w-2xl relative z-10">
            <form onSubmit={handleAnalyze} className="relative group">
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                <div className="relative flex items-center bg-slate-800 rounded-xl p-2 shadow-2xl border border-slate-700">
                    <div className="pl-3 pr-2 text-slate-500">
                        <LinkIcon className="w-5 h-5" />
                    </div>
                    <input
                        type="url"
                        placeholder="Paste URL here (e.g., https://youtube.com/watch?v=...)"
                        className="flex-grow bg-transparent border-none text-white placeholder-slate-500 focus:outline-none focus:ring-0 px-2 py-3"
                        value={url}
                        onChange={(e) => setUrl(e.target.value)}
                        required
                    />
                    <Button 
                        type="submit" 
                        isLoading={analysis.status === 'loading'}
                        className="rounded-lg ml-2"
                    >
                        {!analysis.status && <Search className="w-4 h-4 mr-2" />}
                        Analyze
                    </Button>
                </div>
            </form>

            {/* Platform Icons */}
            <div className="flex justify-center gap-6 mt-6 text-slate-500 grayscale opacity-50 hover:grayscale-0 hover:opacity-100 transition-all duration-500">
                <span className="flex items-center gap-2 text-xs font-semibold tracking-wider"><span className="w-2 h-2 rounded-full bg-red-500"></span> YouTube</span>
                <span className="flex items-center gap-2 text-xs font-semibold tracking-wider"><span className="w-2 h-2 rounded-full bg-blue-600"></span> Facebook</span>
                <span className="flex items-center gap-2 text-xs font-semibold tracking-wider"><span className="w-2 h-2 rounded-full bg-pink-500"></span> Instagram</span>
            </div>
        </div>

        {/* Content Section */}
        <div className="w-full flex justify-center mt-4">
             {analysis.status === 'error' && (
                 <div className="max-w-xl w-full bg-red-500/10 border border-red-500/20 text-red-200 p-4 rounded-lg flex items-center gap-3 animate-pulse">
                    <AlertCircle className="w-5 h-5 flex-shrink-0" />
                    <p>{analysis.error}</p>
                 </div>
             )}

             {analysis.status === 'success' && analysis.data && (
                 <ResultCard data={analysis.data} />
             )}
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default App;
