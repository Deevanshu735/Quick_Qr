import History from '../components/History';
import { History as HistoryIcon, Clock, Archive, TrendingUp } from 'lucide-react';

export default function HistoryPage() {
  return (
    <div className="page-container">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '3rem' }}>
          <div className="page-icon">
            <HistoryIcon size={48} />
          </div>
          <h1 className="page-title">QR Code History</h1>
          <p className="page-subtitle">
            View and manage all your generated and scanned QR codes with timestamps and details
          </p>
          
          {/* Feature highlights */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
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
                <Clock size={16} color="white" />
              </div>
              <span>Timestamps</span>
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
                <Archive size={16} color="white" />
              </div>
              <span>Local Storage</span>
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
                <TrendingUp size={16} color="white" />
              </div>
              <span>Easy Export</span>
            </div>
          </div>
        </div>

        {/* History Component */}
        <History />
      </div>
    </div>
  );
}