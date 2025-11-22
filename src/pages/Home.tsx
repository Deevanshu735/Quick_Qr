import { Link } from 'react-router-dom';
import { QrCode, Scan, History, Zap, Shield, Smartphone, Calendar, Camera, Palette } from 'lucide-react';

export default function Home() {
  const features = [
    {
      icon: Zap,
      title: 'Instant Generation',
      description: 'Generate QR codes instantly with custom colors, sizes, and professional styling for any device'
    },
    {
      icon: Camera,
      title: 'Smart Scanner',
      description: 'Scan QR codes using your camera or upload images with AI-powered detection on any device'
    },
    {
      icon: History,
      title: 'Local History',
      description: 'Keep track of all your generated and scanned QR codes with timestamps across all devices'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Everything works offline in your browser, no data sent to servers. Complete privacy protection'
    },
    {
      icon: Smartphone,
      title: 'Mobile Friendly',
      description: 'Perfect responsive design optimized for mobile, tablet, and desktop with touch-friendly controls'
    },
    {
      icon: Palette,
      title: 'Customizable',
      description: 'Choose colors, sizes, and download formats to match your brand with real-time preview'
    }
  ];

  const steps = [
    {
      icon: QrCode,
      title: 'Enter Your Data',
      description: 'Type any text, URL, or information you want to encode into a QR code'
    },
    {
      icon: Palette,
      title: 'Customize Style',
      description: 'Choose colors, size, and styling options to match your preferences'
    },
    {
      icon: Calendar,
      title: 'Download & Use',
      description: 'Download as PNG format and use anywhere you need'
    }
  ];

  return (
    <div style={{ width: '100%', overflow: 'hidden' }}>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">
            Generate & Scan QR Codes Instantly
          </h1>
          
          <p className="hero-subtitle">
            The most powerful, privacy-first QR code tool. Create beautiful QR codes, scan with AI-powered 
            technology, and manage everything seamlessly - all in your browser.
          </p>
          
          <div className="hero-buttons">
            <Link to="/generate" className="btn-primary">
              <QrCode size={20} />
              Generate QR Code
            </Link>
            <Link to="/scan" className="btn-secondary">
              <Scan size={20} />
              Scan QR Code
            </Link>
          </div>
          
          {/* Trust Indicators */}
          <div className="trust-indicators">
            <div className="trust-item">
              <div className="trust-icon trust-green">
                <Shield size={16} color="white" />
              </div>
              <span>100% Private</span>
            </div>
            <div className="trust-item">
              <div className="trust-icon trust-orange">
                <Zap size={16} color="white" />
              </div>
              <span>Lightning Fast</span>
            </div>
            <div className="trust-item">
              <div className="trust-icon trust-cyan">
                <Smartphone size={16} color="white" />
              </div>
              <span>Works Offline</span>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">
            Powerful Features
          </h2>
          <p className="section-subtitle">
            Everything you need to create, scan, and manage QR codes like a professional
          </p>
          
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">
                    {feature.title}
                  </h3>
                  <p className="feature-description">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section style={{ 
        padding: 'clamp(3rem, 8vw, 6rem) clamp(1rem, 4vw, 2rem)', 
        background: 'linear-gradient(135deg, #f8fafc 0%, #e0f2fe 100%)' 
      }}>
        <div className="container">
          <h2 style={{
            fontSize: 'clamp(2rem, 6vw, 2.8rem)',
            fontWeight: '800',
            textAlign: 'center',
            marginBottom: '1rem',
            color: '#1e293b',
            fontFamily: "'Poppins', sans-serif"
          }}>
            How It Works
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: '#64748b',
            textAlign: 'center',
            marginBottom: 'clamp(2rem, 4vw, 4rem)',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            padding: '0 clamp(1rem, 2vw, 0)'
          }}>
            Three simple steps to create professional QR codes
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(280px, 40vw, 320px), 1fr))',
            gap: 'clamp(2rem, 5vw, 3rem)'
          }}>
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="feature-card" style={{
                  padding: 'clamp(2rem, 5vw, 3rem)',
                  textAlign: 'center'
                }}>
                  <div style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: 'clamp(0.75rem, 2vw, 1rem)',
                    marginBottom: 'clamp(1rem, 3vw, 1.5rem)'
                  }}>
                    <div style={{
                      width: 'clamp(40px, 8vw, 50px)',
                      height: 'clamp(40px, 8vw, 50px)',
                      background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      fontSize: 'clamp(1rem, 2.5vw, 1.5rem)',
                      fontWeight: '800',
                      boxShadow: '0 8px 25px rgba(59, 130, 246, 0.3)',
                      flexShrink: 0
                    }}>
                      {index + 1}
                    </div>
                    <div style={{
                      width: 'clamp(50px, 10vw, 60px)',
                      height: 'clamp(50px, 10vw, 60px)',
                      background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                      borderRadius: 'clamp(14px, 3vw, 16px)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'white',
                      boxShadow: '0 10px 30px rgba(59, 130, 246, 0.4)',
                      transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                      position: 'relative',
                      zIndex: 10,
                      flexShrink: 0
                    }}>
                      <Icon size={clamp(20, 5, 28)} />
                    </div>
                  </div>
                  <h3 style={{
                    fontSize: 'clamp(1.2rem, 3vw, 1.8rem)',
                    fontWeight: '800',
                    marginBottom: '1rem',
                    color: '#1e293b',
                    fontFamily: "'Poppins', sans-serif",
                    position: 'relative',
                    zIndex: 10
                  }}>
                    {step.title}
                  </h3>
                  <p style={{
                    color: '#64748b',
                    lineHeight: '1.7',
                    fontSize: 'clamp(0.95rem, 2vw, 1.1rem)',
                    position: 'relative',
                    zIndex: 10
                  }}>
                    {step.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions Section */}
      <section style={{ 
        padding: 'clamp(3rem, 8vw, 6rem) clamp(1rem, 4vw, 2rem)', 
        background: 'white' 
      }}>
        <div className="container">
          <h2 style={{
            fontSize: 'clamp(2rem, 6vw, 2.8rem)',
            fontWeight: '800',
            textAlign: 'center',
            marginBottom: '1rem',
            color: '#1e293b',
            fontFamily: "'Poppins', sans-serif"
          }}>
            Get Started Now
          </h2>
          <p style={{
            fontSize: 'clamp(1rem, 2.5vw, 1.3rem)',
            color: '#64748b',
            textAlign: 'center',
            marginBottom: 'clamp(2rem, 4vw, 4rem)',
            maxWidth: '600px',
            marginLeft: 'auto',
            marginRight: 'auto',
            padding: '0 clamp(1rem, 2vw, 0)'
          }}>
            Choose your path to QR code mastery
          </p>
          
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(clamp(260px, 35vw, 300px), 1fr))',
            gap: 'clamp(1.5rem, 4vw, 2rem)'
          }}>
            <Link
              to="/generate"
              className="feature-card"
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
                padding: 'clamp(2rem, 5vw, 2.5rem)',
                textAlign: 'center'
              }}
            >
              <div style={{
                width: 'clamp(60px, 12vw, 70px)',
                height: 'clamp(60px, 12vw, 70px)',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                borderRadius: 'clamp(16px, 3vw, 18px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto clamp(1.5rem, 3vw, 2rem)',
                color: 'white',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.4)',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                zIndex: 10
              }}>
                <QrCode size={clamp(24, 8, 36)} />
              </div>
              <h3 style={{
                fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                fontWeight: '800',
                marginBottom: '1rem',
                color: '#1e293b',
                fontFamily: "'Poppins', sans-serif",
                position: 'relative',
                zIndex: 10
              }}>
                Generate QR Code
              </h3>
              <p style={{
                color: '#64748b',
                lineHeight: '1.7',
                fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
                position: 'relative',
                zIndex: 10
              }}>
                Create beautiful, customizable QR codes from any text, URL, or data
              </p>
            </Link>
            
            <Link
              to="/scan"
              className="feature-card"
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
                padding: 'clamp(2rem, 5vw, 2.5rem)',
                textAlign: 'center'
              }}
            >
              <div style={{
                width: 'clamp(60px, 12vw, 70px)',
                height: 'clamp(60px, 12vw, 70px)',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                borderRadius: 'clamp(16px, 3vw, 18px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto clamp(1.5rem, 3vw, 2rem)',
                color: 'white',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.4)',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                zIndex: 10
              }}>
                <Scan size={clamp(24, 8, 36)} />
              </div>
              <h3 style={{
                fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                fontWeight: '800',
                marginBottom: '1rem',
                color: '#1e293b',
                fontFamily: "'Poppins', sans-serif",
                position: 'relative',
                zIndex: 10
              }}>
                Scan QR Code
              </h3>
              <p style={{
                color: '#64748b',
                lineHeight: '1.7',
                fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
                position: 'relative',
                zIndex: 10
              }}>
                Use your camera or upload an image to scan QR codes instantly
              </p>
            </Link>
            
            <Link
              to="/history"
              className="feature-card"
              style={{
                textDecoration: 'none',
                color: 'inherit',
                display: 'block',
                padding: 'clamp(2rem, 5vw, 2.5rem)',
                textAlign: 'center'
              }}
            >
              <div style={{
                width: 'clamp(60px, 12vw, 70px)',
                height: 'clamp(60px, 12vw, 70px)',
                background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                borderRadius: 'clamp(16px, 3vw, 18px)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                margin: '0 auto clamp(1.5rem, 3vw, 2rem)',
                color: 'white',
                boxShadow: '0 10px 30px rgba(59, 130, 246, 0.4)',
                transition: 'all 0.5s cubic-bezier(0.4, 0, 0.2, 1)',
                position: 'relative',
                zIndex: 10
              }}>
                <History size={clamp(24, 8, 36)} />
              </div>
              <h3 style={{
                fontSize: 'clamp(1.2rem, 3vw, 1.6rem)',
                fontWeight: '800',
                marginBottom: '1rem',
                color: '#1e293b',
                fontFamily: "'Poppins', sans-serif",
                position: 'relative',
                zIndex: 10
              }}>
                View History
              </h3>
              <p style={{
                color: '#64748b',
                lineHeight: '1.7',
                fontSize: 'clamp(0.9rem, 2vw, 1.05rem)',
                position: 'relative',
                zIndex: 10
              }}>
                Access and manage all your saved QR codes and scan results
              </p>
            </Link>
          </div>
          
          {/* Final CTA */}
          <div style={{ 
            textAlign: 'center', 
            marginTop: 'clamp(2rem, 6vw, 4rem)' 
          }}>
            <Link to="/generate" className="btn-primary" style={{ 
              fontSize: 'clamp(1.1rem, 2.5vw, 1.3rem)', 
              padding: 'clamp(1.25rem, 3vw, 1.5rem) clamp(2.5rem, 5vw, 3rem)',
              borderRadius: 'clamp(16px, 3vw, 20px)'
            }}>
              Start Creating QR Codes
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

// Helper function for clamp values
function clamp(min: number, preferred: number, max: number): number {
  return Math.min(Math.max(min, preferred), max);
}