import { QrCode, Heart, Github, Twitter } from 'lucide-react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer
      style={{
        background: 'linear-gradient(135deg, #1e293b 0%, #334155 100%)',
        color: '#e2e8f0',
        padding: '4rem 0 2rem',
        marginTop: '4rem',
      }}
    >
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: '3rem',
          }}
        >
          {/* Logo */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              fontSize: '2.5rem',
              fontWeight: '900',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.3)',
              }}
            >
              <QrCode size={32} color="white" />
            </div>
            <span
              style={{
                background: 'linear-gradient(135deg, #ffffff, #e2e8f0)',
                WebkitBackgroundClip: 'text',
                backgroundClip: 'text',
                color: 'transparent',
              }}
            >
              QuickQR
            </span>
          </div>

          {/* Made with love */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.75rem',
              color: '#cbd5e1',
              fontSize: '1.2rem',
              fontWeight: '600',
              fontFamily: 'Poppins, sans-serif',
            }}
          >
            <span>Made with</span>
            <Heart
              size={24}
              color="#ef4444"
              style={{ animation: 'pulse 2s infinite' }}
            />
            <span>© {currentYear} QuickQR. All rights reserved.</span>
          </div>

          {/* Social links */}
          <div
            style={{
              display: 'flex',
              gap: '2.5rem',
            }}
          >
            <a
              href="#"
              style={{
                color: '#cbd5e1',
                transition: 'all 0.4s ease',
                padding: '1rem',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#3b82f6';
                e.currentTarget.style.background = 'rgba(59, 130, 246, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(59, 130, 246, 0.4)';
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)';
                e.currentTarget.style.boxShadow =
                  '0 15px 40px rgba(59, 130, 246, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#cbd5e1';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Github size={28} />
            </a>
            <a
              href="#"
              style={{
                color: '#cbd5e1',
                transition: 'all 0.4s ease',
                padding: '1rem',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                background: 'rgba(255, 255, 255, 0.1)',
                border: '2px solid rgba(255, 255, 255, 0.2)',
                backdropFilter: 'blur(10px)',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.color = '#06b6d4';
                e.currentTarget.style.background = 'rgba(6, 182, 212, 0.15)';
                e.currentTarget.style.borderColor = 'rgba(6, 182, 212, 0.4)';
                e.currentTarget.style.transform = 'translateY(-4px) scale(1.1)';
                e.currentTarget.style.boxShadow =
                  '0 15px 40px rgba(6, 182, 212, 0.2)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.color = '#cbd5e1';
                e.currentTarget.style.background = 'rgba(255, 255, 255, 0.1)';
                e.currentTarget.style.borderColor = 'rgba(255, 255, 255, 0.2)';
                e.currentTarget.style.transform = 'translateY(0) scale(1)';
                e.currentTarget.style.boxShadow = 'none';
              }}
            >
              <Twitter size={28} />
            </a>
          </div>

          {/* Description */}
          <div
            style={{
              textAlign: 'center',
              color: '#94a3b8',
              fontSize: '1rem',
              maxWidth: '700px',
              lineHeight: '1.6',
              margin: '0 auto',
            }}
          >
            <p>
              The most powerful, privacy-first QR code tool. Generate beautiful
              QR codes, scan with precision, and manage everything seamlessly -
              all in your browser.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
