import { useState, useEffect } from 'react';
import { History, Trash2, ExternalLink, Copy, Check, Calendar, QrCode } from 'lucide-react';

interface HistoryItem {
  id: string;
  text: string;
  timestamp: number;
  type: 'generated' | 'scanned';
}

export default function HistoryComponent() {
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    loadHistory();
  }, []);

  const loadHistory = () => {
    try {
      const savedHistory = localStorage.getItem('qr-history');
      if (savedHistory) {
        const parsed = JSON.parse(savedHistory);
        setHistory(parsed.sort((a: HistoryItem, b: HistoryItem) => b.timestamp - a.timestamp));
      }
    } catch (error) {
      console.error('Failed to load history:', error);
    }
  };

  const saveHistory = (newHistory: HistoryItem[]) => {
    try {
      localStorage.setItem('qr-history', JSON.stringify(newHistory));
      setHistory(newHistory.sort((a, b) => b.timestamp - a.timestamp));
    } catch (error) {
      console.error('Failed to save history:', error);
    }
  };

  const clearAllHistory = () => {
    localStorage.removeItem('qr-history');
    setHistory([]);
  };

  const deleteItem = (id: string) => {
    const newHistory = history.filter(item => item.id !== id);
    saveHistory(newHistory);
  };

  const copyToClipboard = async (text: string, id: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const isURL = (text: string) => {
    try {
      new URL(text);
      return true;
    } catch {
      return text.startsWith('http://') || text.startsWith('https://');
    }
  };

  const formatDate = (timestamp: number) => {
    const date = new Date(timestamp);
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return 'Just now';
    if (diffInMinutes < 60) return `${diffInMinutes} minutes ago`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)} hours ago`;
    if (diffInMinutes < 10080) return `${Math.floor(diffInMinutes / 1440)} days ago`;
    
    return date.toLocaleDateString();
  };

  const truncateText = (text: string, maxLength: number = 100) => {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
  };

  if (history.length === 0) {
    return (
      <div className="feature-card text-center">
        <History size={48} style={{ color: '#9ca3af', margin: '0 auto 1rem' }} />
        <h3 className="feature-title">No History Yet</h3>
        <p className="feature-description">
          Generate or scan QR codes to see them appear here
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="feature-card">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <History size={24} style={{ color: '#3b82f6' }} />
              <h3 className="feature-title">QR History</h3>
            </div>
            <p className="feature-description">
              {history.length} items saved locally
            </p>
          </div>
          
          {history.length > 0 && (
            <button onClick={clearAllHistory} className="btn-danger">
              <Trash2 size={16} />
              Clear All
            </button>
          )}
        </div>
      </div>

      {/* History Items */}
      <div className="space-y-4">
        {history.map((item) => (
          <div key={item.id} className="history-item">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-3">
                  <QrCode 
                    size={16} 
                    style={{ 
                      color: item.type === 'generated' ? '#3b82f6' : '#10b981' 
                    }} 
                  />
                  <span className={`history-badge ${item.type}`}>
                    {item.type === 'generated' ? 'Generated' : 'Scanned'}
                  </span>
                  
                  <div className="flex items-center gap-1 text-xs text-gray-500">
                    <Calendar size={12} />
                    {formatDate(item.timestamp)}
                  </div>
                </div>
                
                <div className="history-content">
                  {truncateText(item.text)}
                </div>
              </div>
              
              <div className="flex gap-2">
                <button
                  onClick={() => copyToClipboard(item.text, item.id)}
                  className="history-button"
                  title="Copy text"
                >
                  {copiedId === item.id ? (
                    <Check size={16} style={{ color: '#10b981' }} />
                  ) : (
                    <Copy size={16} />
                  )}
                </button>
                
                {isURL(item.text) && (
                  <a
                    href={item.text}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="history-button"
                    title="Open URL"
                  >
                    <ExternalLink size={16} />
                  </a>
                )}
                
                <button
                  onClick={() => deleteItem(item.id)}
                  className="history-button danger"
                  title="Delete item"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}