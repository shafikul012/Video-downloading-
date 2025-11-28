import React from 'react';
import { Download, Share2, Clock } from 'lucide-react';

interface HeaderProps {
  onHistoryClick?: () => void;
}

const Header: React.FC<HeaderProps> = ({ onHistoryClick }) => {
  return (
    <header className="w-full py-6 px-4 sm:px-8 flex items-center justify-between border-b border-slate-800 bg-slate-900/50 backdrop-blur-md sticky top-0 z-30">
      <div className="flex items-center gap-2">
        <div className="bg-gradient-to-tr from-blue-500 to-purple-600 p-2 rounded-lg">
          <Download className="w-6 h-6 text-white" />
        </div>
        <div>
          <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-white to-slate-400">
            StreamSaver
          </h1>
          <p className="text-xs text-slate-500">Universal Media Analyzer</p>
        </div>
      </div>
      <div className="flex items-center gap-3">
        <button 
          onClick={onHistoryClick}
          className="flex items-center gap-2 px-3 py-2 rounded-full hover:bg-slate-800 text-slate-400 hover:text-blue-400 transition-all text-sm font-medium"
        >
          <Clock className="w-4 h-4" />
          <span className="hidden sm:inline">History</span>
        </button>
        <div className="h-6 w-px bg-slate-800 mx-1 hidden sm:block"></div>
        <button className="p-2 rounded-full hover:bg-slate-800 text-slate-400 transition-colors" aria-label="Share">
          <Share2 className="w-5 h-5" />
        </button>
      </div>
    </header>
  );
};

export default Header;
