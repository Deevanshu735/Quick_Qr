import Scanner from '../components/Scanner';
import { Scan, Camera, Upload, Zap } from 'lucide-react';

interface HistoryItem {
  text: string;
  timestamp: number;
  type: 'generated' | 'scanned';
}

export default function ScanPage() {
  const addToHistory = (item: HistoryItem) => {
    try {
      const existingHistory = localStorage.getItem('qr-history');
      const history = existingHistory ? JSON.parse(existingHistory) : [];
      
      const newItem = {
        id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
        ...item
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
            <Scan size={48} />
          </div>
          <h1 className="page-title">QR Code Scanner</h1>
          <p className="page-subtitle">
            Scan QR codes using your camera or upload an image file with AI-powered detection
          </p>
          
          {/* Feature highlights */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '2rem',
            marginTop: '2rem',
            maxWidth: '600px',
            margin: '2rem auto 0'
          }}>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              color: '#64748b',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Camera size={16} color="white" />
              </div>
              <span>Camera Scanning</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              color: '#64748b',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Upload size={16} color="white" />
              </div>
              <span>Image Upload</span>
            </div>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '0.75rem',
              color: '#64748b',
              fontSize: '1rem',
              fontWeight: '600'
            }}>
              <div style={{
                width: '32px',
                height: '32px',
                background: 'linear-gradient(135deg, #f59e0b, #d97706)',
                borderRadius: '8px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
              }}>
                <Zap size={16} color="white" />
              </div>
              <span>Instant Results</span>
            </div>
          </div>
        </div>

        {/* Scanner Component */}
        <Scanner onScan={addToHistory} />
      </div>
    </div>
  );
}