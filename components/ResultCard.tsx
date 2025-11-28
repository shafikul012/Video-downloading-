import React, { useState } from 'react';
import { VideoMetadata, DownloadFormat } from '../types';
import { Play, Download, AlertTriangle, CheckCircle, Tag, Eye, Calendar, ExternalLink, Globe } from 'lucide-react';
import Button from './Button';

interface ResultCardProps {
  data: VideoMetadata;
}

const ResultCard: React.FC<ResultCardProps> = ({ data }) => {
  const [downloading, setDownloading] = useState<DownloadFormat | null>(null);

  const handleDownload = (format: DownloadFormat) => {
    setDownloading(format);
    // Simulate processing
    setTimeout(() => {
      setDownloading(null);
      
      if (format === DownloadFormat.METADATA_JSON) {
        // Real download for metadata
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `${data.title.substring(0, 20)}_metadata.json`;
        a.click();
        URL.revokeObjectURL(url);
      } else {
        // Simulation for media files
        alert(`Request to download ${format} for "${data.title}" initiated. \n\nNote: This is a demo. In a production app, this would trigger a server-side FFmpeg job.`);
      }
    }, 2000);
  };

  const getPlatformColor = (p: string) => {
    switch (p) {
      case 'YouTube': return 'text-red-500';
      case 'Facebook': return 'text-blue-500';
      case 'Instagram': return 'text-pink-500';
      default: return 'text-slate-400';
    }
  };

  return (
    <div className="w-full max-w-4xl mx-auto mt-8 bg-slate-800/50 border border-slate-700 rounded-2xl overflow-hidden shadow-2xl backdrop-blur-sm animate-fade-in">
      {/* Top Section: Preview & Info */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
        
        {/* Thumbnail Area */}
        <div className="relative group aspect-video md:aspect-auto bg-black">
          <img 
            src={data.thumbnailUrl} 
            alt={data.title} 
            className="w-full h-full object-cover opacity-80 group-hover:opacity-60 transition-opacity"
          />
          <div className="absolute inset-0 flex items-center justify-center">
             <div className="w-16 h-16 bg-white/20 backdrop-blur-md rounded-full flex items-center justify-center group-hover:scale-110 transition-transform cursor-pointer">
                <Play className="w-8 h-8 text-white fill-current ml-1" />
             </div>
          </div>
          <div className="absolute bottom-2 right-2 bg-black/70 px-2 py-1 rounded text-xs text-white">
            {data.platform}
          </div>
        </div>

        {/* Details Area */}
        <div className="p-6 flex flex-col justify-between">
          <div>
            <div className="flex items-start justify-between mb-2">
              <span className={`text-xs font-bold uppercase tracking-wider ${getPlatformColor(data.platform)}`}>
                {data.platform}
              </span>
              <div className="flex items-center space-x-2">
                 {data.riskScore > 50 ? (
                    <span className="flex items-center text-amber-400 text-xs px-2 py-1 bg-amber-900/30 rounded border border-amber-500/30">
                        <AlertTriangle className="w-3 h-3 mr-1" /> Clickbait Risk
                    </span>
                 ) : (
                    <span className="flex items-center text-green-400 text-xs px-2 py-1 bg-green-900/30 rounded border border-green-500/30">
                        <CheckCircle className="w-3 h-3 mr-1" /> Safe Content
                    </span>
                 )}
              </div>
            </div>
            
            <h2 className="text-xl font-bold text-white mb-1 line-clamp-2 leading-tight">
              {data.title}
            </h2>
            <p className="text-slate-400 text-sm mb-4">by <span className="text-blue-400">{data.author}</span></p>

            <div className="flex items-center space-x-4 text-xs text-slate-500 mb-6">
               <span className="flex items-center"><Eye className="w-3 h-3 mr-1" /> {data.estimatedViews || 'N/A'}</span>
               <span className="flex items-center"><Calendar className="w-3 h-3 mr-1" /> {data.uploadDate || 'Recent'}</span>
            </div>

            <p className="text-slate-300 text-sm leading-relaxed mb-4">
               {data.descriptionSummary}
            </p>
            
            {/* Sources Section */}
            {data.sources && data.sources.length > 0 && (
              <div className="mb-4">
                <h4 className="flex items-center text-[10px] uppercase tracking-wider text-slate-500 mb-2">
                  <Globe className="w-3 h-3 mr-1" /> Sources
                </h4>
                <div className="flex flex-wrap gap-2">
                  {data.sources.slice(0, 5).map((source, idx) => (
                    <a 
                      key={idx} 
                      href={source.uri} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-xs text-blue-400 hover:text-blue-300 hover:underline flex items-center bg-blue-900/10 px-2 py-1 rounded border border-blue-800/30 hover:bg-blue-900/30 transition-colors"
                      title={source.title}
                    >
                      <ExternalLink className="w-3 h-3 mr-1 flex-shrink-0" />
                      <span className="truncate max-w-[120px]">{source.title || new URL(source.uri).hostname}</span>
                    </a>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mt-2">
            {data.hashtags.slice(0, 3).map((tag, i) => (
                <span key={i} className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded-full flex items-center">
                    <Tag className="w-3 h-3 mr-1 opacity-50" /> {tag}
                </span>
            ))}
            {data.hashtags.length > 3 && (
                <span className="text-xs bg-slate-700/50 text-slate-400 px-2 py-1 rounded-full">
                    +{data.hashtags.length - 3} more
                </span>
            )}
          </div>
        </div>
      </div>

      {/* Download Actions */}
      <div className="bg-slate-900/80 p-6 border-t border-slate-700">
        <h3 className="text-sm font-semibold text-slate-400 mb-4 uppercase tracking-wider">Download Options</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {[DownloadFormat.MP4_1080P, DownloadFormat.MP4_720P, DownloadFormat.MP3_320, DownloadFormat.METADATA_JSON].map((format) => (
                <Button 
                    key={format} 
                    variant={format === DownloadFormat.METADATA_JSON ? "secondary" : "primary"}
                    onClick={() => handleDownload(format)}
                    isLoading={downloading === format}
                    className="w-full text-sm py-3"
                >
                    {!downloading && <Download className="w-4 h-4 mr-2" />}
                    {format}
                </Button>
            ))}
        </div>
      </div>
    </div>
  );
};

export default ResultCard;