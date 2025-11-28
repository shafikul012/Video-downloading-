import React from 'react';
import { HistoryItem } from '../types';
import { X, Clock, Trash2, ExternalLink, Play } from 'lucide-react';
import Button from './Button';

interface HistorySidebarProps {
  isOpen: boolean;
  onClose: () => void;
  history: HistoryItem[];
  onSelect: (item: HistoryItem) => void;
  onClear: () => void;
}

const HistorySidebar: React.FC<HistorySidebarProps> = ({ 
  isOpen, 
  onClose, 
  history, 
  onSelect,
  onClear
}) => {
  // Format timestamp to relative time (e.g. "2 hours ago")
  const timeAgo = (timestamp: number) => {
    const seconds = Math.floor((Date.now() - timestamp) / 1000);
    if (seconds < 60) return 'Just now';
    const minutes = Math.floor(seconds / 60);
    if (minutes < 60) return `${minutes}m ago`;
    const hours = Math.floor(minutes / 60);
    if (hours < 24) return `${hours}h ago`;
    return new Date(timestamp).toLocaleDateString();
  };

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Sidebar */}
      <div className={`fixed top-0 right-0 h-full w-full sm:w-96 bg-slate-900 border-l border-slate-700 shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'}`}>
        <div className="flex flex-col h-full">
          
          {/* Header */}
          <div className="p-4 border-b border-slate-700 flex items-center justify-between bg-slate-800/50">
            <div className="flex items-center gap-2">
              <Clock className="w-5 h-5 text-blue-400" />
              <h2 className="text-lg font-bold text-white">History</h2>
              <span className="bg-slate-700 text-xs px-2 py-0.5 rounded-full text-slate-300">
                {history.length}
              </span>
            </div>
            <button 
              onClick={onClose}
              className="p-2 hover:bg-slate-700 rounded-full transition-colors text-slate-400 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4">
            {history.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-slate-500 space-y-4">
                <Clock className="w-12 h-12 opacity-20" />
                <p>No history yet</p>
              </div>
            ) : (
              history.map((item) => (
                <div 
                  key={item.id}
                  className="group bg-slate-800 border border-slate-700 rounded-xl p-3 hover:border-blue-500/50 hover:shadow-lg hover:shadow-blue-500/10 transition-all cursor-pointer relative overflow-hidden"
                  onClick={() => {
                    onSelect(item);
                    onClose();
                  }}
                >
                  <div className="flex gap-3">
                    <div className="relative w-20 h-20 flex-shrink-0 bg-black rounded-lg overflow-hidden">
                       <img src={item.thumbnailUrl} alt={item.title} className="w-full h-full object-cover opacity-80" />
                       <div className="absolute inset-0 flex items-center justify-center bg-black/20 group-hover:bg-transparent transition-colors">
                          <Play className="w-6 h-6 text-white opacity-80 group-hover:opacity-100 group-hover:scale-110 transition-all" />
                       </div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded bg-slate-900 ${
                            item.platform === 'YouTube' ? 'text-red-400' :
                            item.platform === 'Facebook' ? 'text-blue-400' :
                            'text-pink-400'
                        }`}>
                          {item.platform}
                        </span>
                        <span className="text-[10px] text-slate-500">{timeAgo(item.timestamp)}</span>
                      </div>
                      <h3 className="text-sm font-semibold text-white line-clamp-2 leading-tight mb-1 group-hover:text-blue-400 transition-colors">
                        {item.title}
                      </h3>
                      <p className="text-xs text-slate-400 truncate">by {item.author}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer */}
          {history.length > 0 && (
            <div className="p-4 border-t border-slate-700 bg-slate-800/50">
              <Button 
                variant="outline" 
                className="w-full text-red-400 hover:text-red-300 hover:bg-red-900/20 border-red-900/30"
                onClick={onClear}
              >
                <Trash2 className="w-4 h-4 mr-2" />
                Clear All History
              </Button>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default HistorySidebar;
