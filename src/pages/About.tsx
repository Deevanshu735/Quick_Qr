import { QrCode, Shield, Zap, Heart, Github, Download, Camera, Palette, Smartphone, Clock } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: QrCode,
      title: 'QR Code Generation',
      description: 'Generate professional QR codes from any text, URL, or data with customizable styling options.'
    },
    {
      icon: Camera,
      title: 'Smart Scanner',
      description: 'Scan QR codes using your device camera with real-time detection or upload image files.'
    },
    {
      icon: Palette,
      title: 'Full Customization',
      description: 'Choose custom colors, sizes, and styling options to match your brand perfectly.'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'Everything works offline in your browser. No data is ever sent to external servers.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Generate and scan QR codes instantly with real-time preview and feedback.'
    },
    {
      icon: Download,
      title: 'Multiple Formats',
      description: 'Download your QR codes as high-quality PNG files for any use case.'
    }
  ];

  const steps = [
    {
      number: 1,
      title: 'Enter Your Content',
      description: 'Type any text, URL, or data you want to encode into a QR code'
    },
    {
      number: 2,
      title: 'Customize Appearance',
      description: 'Choose colors, size, and styling options to match your preferences'
    },
    {
      number: 3,
      title: 'Download & Share',
      description: 'Download as PNG format and use anywhere you need'
    }
  ];

  const scanSteps = [
    {
      number: 1,
      title: 'Choose Scan Method',
      description: 'Use your device camera for live scanning or upload an image file'
    },
    {
      number: 2,
      title: 'Automatic Detection',
      description: 'Our scanner automatically detects and decodes QR codes in real-time'
    },
    {
      number: 3,
      title: 'Access Results',
      description: 'Copy the text content or open URLs directly from the scan results'
    }
  ];

  return (
    <div className="page-container">
      <div className="container">
        {/* Header */}
        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <div className="page-icon">
            <QrCode size={48} />
          </div>
          <h1 className="page-title">About QuickQR</h1>
          <p className="page-subtitle">
            A modern, privacy-focused QR code generator and scanner built with cutting-edge web technologies. 
            Everything works offline in your browser, keeping your data secure and private.
          </p>
        </div>

        {/* Features Grid */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">Key Features</h2>
          <div className="features-grid">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="feature-card">
                  <div className="feature-icon">
                    <Icon size={32} />
                  </div>
                  <h3 className="feature-title">{feature.title}</h3>
                  <p className="feature-description">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        {/* How It Works */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">How It Works</h2>
          <div style={{ 
            display: 'grid', 
            gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', 
            gap: '3rem',
            marginTop: '3rem'
          }}>
            {/* Generation Process */}
            <div className="card" style={{ padding: '2.5rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                marginBottom: '2rem' 
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <QrCode size={28} color="white" />
                </div>
                <h3 className="feature-title">QR Code Generation</h3>
              </div>
              <div style={{ space: '1.5rem 0' }}>
                {steps.map((step, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start',
                    gap: '1rem',
                    marginBottom: index < steps.length - 1 ? '1.5rem' : '0'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
                      color: 'white',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem',
                      fontWeight: '700',
                      flexShrink: 0,
                      marginTop: '0.25rem'
                    }}>
                      {step.number}
                    </div>
                    <div>
                      <h4 style={{ 
                        fontWeight: '600', 
                        color: '#1e293b',
                        marginBottom: '0.5rem',
                        fontSize: '1.1rem'
                      }}>
                        {step.title}
                      </h4>
                      <p style={{ 
                        color: '#64748b',
                        lineHeight: '1.6',
                        fontSize: '0.95rem'
                      }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Scanning Process */}
            <div className="card" style={{ padding: '2.5rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                gap: '1rem', 
                marginBottom: '2rem' 
              }}>
                <div style={{
                  width: '50px',
                  height: '50px',
                  background: 'linear-gradient(135deg, #10b981, #059669)',
                  borderRadius: '16px',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  <Camera size={28} color="white" />
                </div>
                <h3 className="feature-title">QR Code Scanning</h3>
              </div>
              <div style={{ space: '1.5rem 0' }}>
                {scanSteps.map((step, index) => (
                  <div key={index} style={{ 
                    display: 'flex', 
                    alignItems: 'flex-start',
                    gap: '1rem',
                    marginBottom: index < scanSteps.length - 1 ? '1.5rem' : '0'
                  }}>
                    <div style={{
                      width: '32px',
                      height: '32px',
                      background: 'linear-gradient(135deg, #10b981, #059669)',
                      color: 'white',
                      borderRadius: '50%',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.9rem',
                      fontWeight: '700',
                      flexShrink: 0,
                      marginTop: '0.25rem'
                    }}>
                      {step.number}
                    </div>
                    <div>
                      <h4 style={{ 
                        fontWeight: '600', 
                        color: '#1e293b',
                        marginBottom: '0.5rem',
                        fontSize: '1.1rem'
                      }}>
                        {step.title}
                      </h4>
                      <p style={{ 
                        color: '#64748b',
                        lineHeight: '1.6',
                        fontSize: '0.95rem'
                      }}>
                        {step.description}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Privacy Section */}
        <div style={{ marginBottom: '4rem' }}>
          <div className="card" style={{ 
            padding: '3rem', 
            background: 'linear-gradient(135deg, #f0f9ff 0%, #e0f2fe 100%)', 
            border: '2px solid #0284c7' 
          }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '2rem' }}>
              <div style={{
                width: '80px',
                height: '80px',
                background: 'linear-gradient(135deg, #0284c7, #0369a1)',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                flexShrink: 0
              }}>
                <Shield size={40} color="white" />
              </div>
              <div>
                <h3 style={{ 
                  color: '#0284c7', 
                  marginBottom: '1rem',
                  fontSize: '2rem',
                  fontWeight: '800'
                }}>
                  100% Client-Side Processing
                </h3>
                <div style={{ color: '#0369a1', lineHeight: '1.6' }}>
                  <p style={{ fontSize: '1.2rem', marginBottom: '1.5rem', fontWeight: '600' }}>
                    Your privacy is our highest priority. All QR code generation and scanning 
                    happens entirely in your browser. No data is ever sent to our servers or any third-party services.
                  </p>
                  <div style={{ 
                    display: 'grid', 
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
                    gap: '1rem',
                    fontSize: '1rem'
                  }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#10b981',
                        borderRadius: '50%'
                      }}></div>
                      <span>No account registration required</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#10b981',
                        borderRadius: '50%'
                      }}></div>
                      <span>No tracking or analytics cookies</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#10b981',
                        borderRadius: '50%'
                      }}></div>
                      <span>Data saved only in your browser</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#10b981',
                        borderRadius: '50%'
                      }}></div>
                      <span>Works completely offline</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#10b981',
                        borderRadius: '50%'
                      }}></div>
                      <span>Open source libraries</span>
                    </div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <div style={{
                        width: '8px',
                        height: '8px',
                        background: '#10b981',
                        borderRadius: '50%'
                      }}></div>
                      <span>Secure by design</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Technology Stack */}
        <div style={{ marginBottom: '4rem' }}>
          <h2 className="section-title">Built with Modern Technology</h2>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: '1.5rem',
            marginTop: '2rem'
          }}>
            {[
              { name: 'React 19', desc: 'Modern UI framework' },
              { name: 'TypeScript', desc: 'Type-safe development' },
              { name: 'Vite', desc: 'Fast build tool' },
              { name: 'Web APIs', desc: 'Camera & file access' }
            ].map((tech, index) => (
              <div key={index} className="card" style={{ 
                padding: '1.5rem', 
                textAlign: 'center',
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)'
              }}>
                <h4 style={{ 
                  fontWeight: '700', 
                  color: '#1e293b',
                  marginBottom: '0.5rem'
                }}>
                  {tech.name}
                </h4>
                <p style={{ color: '#64748b', fontSize: '0.9rem' }}>
                  {tech.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action */}
        <div style={{ textAlign: 'center' }}>
          <div className="card" style={{ padding: '3rem' }}>
            <div style={{ marginBottom: '2rem' }}>
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '1rem',
                fontSize: '1.5rem',
                fontWeight: '600',
                marginBottom: '1rem'
              }}>
                <span>Made with</span>
                <Heart size={28} color="#ef4444" style={{ animation: 'pulse 2s infinite' }} />
                <span>for the community</span>
              </div>
              
              <div style={{ 
                display: 'flex', 
                alignItems: 'center', 
                justifyContent: 'center',
                gap: '3rem',
                marginBottom: '2rem'
              }}>
                <a href="#" style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.75rem',
                  color: '#64748b',
                  textDecoration: 'none',
                  padding: '1rem 1.5rem',
                  borderRadius: '12px',
                  border: '2px solid #e5e7eb',
                  transition: 'all 0.3s ease',
                  fontSize: '1.1rem',
                  fontWeight: '600'
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.color = '#3b82f6';
                  e.currentTarget.style.borderColor = '#3b82f6';
                  e.currentTarget.style.background = '#f8fafc';
                  e.currentTarget.style.transform = 'translateY(-2px)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.color = '#64748b';
                  e.currentTarget.style.borderColor = '#e5e7eb';
                  e.currentTarget.style.background = 'transparent';
                  e.currentTarget.style.transform = 'translateY(0)';
                }}>
                  <Github size={24} />
                  <span>View Source Code</span>
                </a>
              </div>
              
              <p style={{ 
                fontSize: '1.1rem', 
                color: '#64748b',
                maxWidth: '500px',
                margin: '0 auto'
              }}>
                Built with modern web technologies for the best user experience. 
                Fast, secure, and privacy-focused QR code management.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}