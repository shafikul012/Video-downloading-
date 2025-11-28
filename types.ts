export interface Source {
  uri: string;
  title: string;
}

export interface VideoMetadata {
  title: string;
  author: string;
  platform: 'YouTube' | 'Facebook' | 'Instagram' | 'Unknown';
  descriptionSummary: string;
  hashtags: string[];
  estimatedViews?: string;
  uploadDate?: string;
  riskScore: number; // 0-100 (Clickbait/Spam score)
  thumbnailUrl?: string; // We might use a placeholder if not found
  originalUrl?: string;
  sources?: Source[];
}

export interface HistoryItem extends VideoMetadata {
  id: string;
  timestamp: number;
}

export interface AnalysisState {
  status: 'idle' | 'loading' | 'success' | 'error';
  data: VideoMetadata | null;
  error: string | null;
}

export enum DownloadFormat {
  MP4_1080P = 'MP4 1080p',
  MP4_720P = 'MP4 720p',
  MP3_320 = 'MP3 320kbps',
  METADATA_JSON = 'Metadata (JSON)',
}