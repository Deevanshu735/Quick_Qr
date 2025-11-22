import Generator from '../components/Generator';
import { QrCode, Palette, Download } from 'lucide-react';

interface HistoryItem {
  text: string;
  timestamp: number;
  type: 'generated' | 'scanned';
}

export default function GeneratePage() {
  const addToHistory = (item: HistoryItem) => {
    try {
      const existingHistory = localStorage.getItem('qr-history');
      const history = existingHistory ? JSON.parse(existingHistory) : [];

      const newItem = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        ...item,
      };

      const updatedHistory = [newItem, ...history];
      localStorage.setItem('qr-history', JSON.stringify(updatedHistory));
    } catch (error) {
      console.error('Failed to save to history:', error);
    }
  };

  return (
    <div className="page-container">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="page-icon">
            <QrCode size={48} />
          </div>
          <h1 className="page-title">QR Code Generator</h1>
          <p className="page-subtitle">
            Create beautiful, customizable QR codes with various styling options
            and download them instantly
          </p>

          {/* Feature highlights */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
              gap: '2rem',
              marginTop: '2rem',
              maxWidth: '600px',
              margin: '2rem auto 0',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                color: '#64748b',
                fontSize: '1rem',
                fontWeight: '600',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Palette size={16} color="white" />
              </div>
              <span>Custom Colors</span>
            </div>
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: '0.75rem',
                color: '#64748b',
                fontSize: '1rem',
                fontWeight: '600',
              }}
            >
              <div
                style={{
                  width: '32px',
                  height: '32px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  borderRadius: '8px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <Download size={16} color="white" />
              </div>
              <span>PNG Download</span>
            </div>
          </div>
        </div>

        {/* Generator Component */}
        <Generator onGenerate={addToHistory} />
      </div>
    </div>
  );
}
