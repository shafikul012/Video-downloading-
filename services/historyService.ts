import { VideoMetadata, HistoryItem } from '../types';

const STORAGE_KEY = 'streamsaver_history_v1';

export const getHistory = (): HistoryItem[] => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (e) {
    console.warn("Failed to parse history", e);
    return [];
  }
};

export const addToHistory = (metadata: VideoMetadata): HistoryItem[] => {
  try {
    const history = getHistory();
    
    // Create new item
    const newItem: HistoryItem = {
      ...metadata,
      id: Date.now().toString(36) + Math.random().toString(36).substr(2),
      timestamp: Date.now(),
    };

    // Remove duplicates based on title and platform to keep list clean
    const filteredHistory = history.filter(item => 
      !(item.title === newItem.title && item.platform === newItem.platform)
    );

    // Add to top, limit to 20 items
    const newHistory = [newItem, ...filteredHistory].slice(0, 20);
    
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newHistory));
    return newHistory;
  } catch (e) {
    console.error("Failed to save history", e);
    return [];
  }
};

export const clearHistory = (): HistoryItem[] => {
  localStorage.removeItem(STORAGE_KEY);
  return [];
};
