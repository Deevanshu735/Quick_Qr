import { useState, useRef, useCallback } from 'react';
import Webcam from 'react-webcam';
import jsQR from 'jsqr';
import { Camera, Upload, ExternalLink, CameraOff, RotateCcw, Check, Copy, Scan } from 'lucide-react';

interface ScanResult {
  text: string;
  timestamp: number;
  type: 'scanned';
}

interface ScannerProps {
  onScan?: (result: ScanResult) => void;
}

export default function Scanner({ onScan }: ScannerProps) {
  const [scanning, setScanning] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [facingMode, setFacingMode] = useState<'user' | 'environment'>('environment');
  const [copied, setCopied] = useState(false);
  const webcamRef = useRef<Webcam>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const scanIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const videoConstraints = {
    width: 1280,
    height: 720,
    facingMode: facingMode
  };

  const startScanning = useCallback(() => {
    setScanning(true);
    setError(null);
    setResult(null);

    scanIntervalRef.current = setInterval(() => {
      if (webcamRef.current) {
        const imageSrc = webcamRef.current.getScreenshot();
        if (imageSrc) {
          const image = new Image();
          image.onload = () => {
            const canvas = document.createElement('canvas');
            const context = canvas.getContext('2d');
            if (context) {
              canvas.width = image.width;
              canvas.height = image.height;
              context.drawImage(image, 0, 0, canvas.width, canvas.height);
              const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
              const code = jsQR(imageData.data, imageData.width, imageData.height);
              
              if (code) {
                const scanResult = {
                  text: code.data,
                  timestamp: Date.now(),
                  type: 'scanned' as const
                };
                
                setResult(code.data);
                setScanning(false);
                if (scanIntervalRef.current) {
                  clearInterval(scanIntervalRef.current);
                }
                
                if (onScan) {
                  onScan(scanResult);
                }
              }
            }
          };
          image.src = imageSrc;
        }
      }
    }, 300);
  }, [onScan]);

  const stopScanning = () => {
    setScanning(false);
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
      scanIntervalRef.current = null;
    }
  };

  const handleFileUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      setError(null);
      const reader = new FileReader();
      reader.onload = (e) => {
        const image = new Image();
        image.onload = () => {
          const canvas = document.createElement('canvas');
          const context = canvas.getContext('2d');
          if (context) {
            canvas.width = image.width;
            canvas.height = image.height;
            context.drawImage(image, 0, 0, canvas.width, canvas.height);
            const imageData = context.getImageData(0, 0, canvas.width, canvas.height);
            const code = jsQR(imageData.data, imageData.width, imageData.height);
            
            if (code) {
              const scanResult = {
                text: code.data,
                timestamp: Date.now(),
                type: 'scanned' as const
              };
              
              setResult(code.data);
              
              if (onScan) {
                onScan(scanResult);
              }
            } else {
              setError('No QR code found in the uploaded image. Please try a clearer image.');
            }
          }
        };
        image.src = e.target?.result as string;
      };
      reader.readAsDataURL(file);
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

  const copyToClipboard = async (text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const resetScanner = () => {
    setResult(null);
    setError(null);
    stopScanning();
  };

  return (
    <div style={{ display: 'grid', gap: '3rem' }}>
      {/* Camera Scanner */}
      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #3b82f6, #06b6d4)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Camera size={28} color="white" />
          </div>
          <h3 style={{ 
            fontSize: '1.8rem', 
            fontWeight: '800', 
            color: '#1e293b',
            margin: 0
          }}>
            Camera Scanner
          </h3>
        </div>
        
        <div style={{ marginBottom: '2rem' }}>
          <div className="camera-container">
            {scanning ? (
              <>
                <Webcam
                  ref={webcamRef}
                  audio={false}
                  videoConstraints={videoConstraints}
                  className="camera-feed"
                  onUserMediaError={() => setError('Unable to access camera. Please check permissions.')}
                />
                <div className="scanner-overlay">
                  <div className="qr-scanning-line"></div>
                </div>
                <div className="camera-controls">
                  <button
                    onClick={() => setFacingMode(facingMode === 'user' ? 'environment' : 'user')}
                    className="camera-button"
                    title="Switch Camera"
                  >
                    <RotateCcw size={20} />
                  </button>
                </div>
              </>
            ) : (
              <div className="camera-placeholder">
                <div className="camera-icon">
                  <CameraOff size={48} color="#9ca3af" />
                </div>
                <p className="camera-text">Camera Scanner Ready</p>
                <p style={{ 
                  color: '#6b7280', 
                  fontSize: '1rem',
                  marginTop: '0.5rem'
                }}>
                  Click "Start Scanning" to begin
                </p>
              </div>
            )}
          </div>
          
          <div className="button-group" style={{ marginTop: '2rem' }}>
            {!scanning ? (
              <button 
                onClick={startScanning} 
                className="btn-primary" 
                style={{ flex: 1, fontSize: '1.2rem', padding: '1.25rem' }}
              >
                <Camera size={22} />
                Start Camera Scanning
              </button>
            ) : (
              <button 
                onClick={stopScanning} 
                className="btn-secondary" 
                style={{ flex: 1, fontSize: '1.2rem', padding: '1.25rem' }}
              >
                <CameraOff size={22} />
                Stop Scanning
              </button>
            )}
            
            <button 
              onClick={resetScanner} 
              className="btn-secondary" 
              disabled={!result && !error}
              style={{
                opacity: (!result && !error) ? 0.5 : 1,
                cursor: (!result && !error) ? 'not-allowed' : 'pointer'
              }}
            >
              <RotateCcw size={20} />
              Reset
            </button>
          </div>
          
          {scanning && (
            <div className="scanning-status" style={{ marginTop: '2rem' }}>
              <div className="scanning-indicator">
                <div className="scanning-dot"></div>
                Scanning for QR codes... Point your camera at a QR code
              </div>
            </div>
          )}
        </div>
      </div>

      {/* File Upload Scanner */}
      <div className="card" style={{ padding: '2.5rem' }}>
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: '1rem',
          marginBottom: '2rem'
        }}>
          <div style={{
            width: '60px',
            height: '60px',
            background: 'linear-gradient(135deg, #10b981, #059669)',
            borderRadius: '16px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Upload size={28} color="white" />
          </div>
          <h3 style={{ 
            fontSize: '1.8rem', 
            fontWeight: '800', 
            color: '#1e293b',
            margin: 0
          }}>
            Upload Image
          </h3>
        </div>
        
        <div>
          <div className="upload-area" onClick={() => fileInputRef.current?.click()}>
            <div className="upload-icon">
              <Upload size={48} color="#6b7280" />
            </div>
            <p className="upload-text">
              Click to upload an image containing a QR code
            </p>
            <p className="upload-subtext">
              Supports JPG, PNG, GIF, WebP, and other image formats
            </p>
          </div>
          
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileUpload}
            style={{ display: 'none' }}
          />
        </div>
      </div>

      {/* Error Results */}
      {error && (
        <div className="result-card error">
          <div className="result-content">
            <div className="result-header">
              <div className="result-icon error">
                <CameraOff size={28} />
              </div>
              <h4 className="result-title">Scanning Error</h4>
            </div>
            <p style={{ 
              fontSize: '1.1rem', 
              lineHeight: '1.6',
              color: '#7f1d1d'
            }}>
              {error}
            </p>
          </div>
        </div>
      )}

      {/* Success Results */}
      {result && (
        <div className="result-card success">
          <div className="result-content">
            <div className="result-header">
              <div className="result-icon success">
                <Check size={28} />
              </div>
              <h4 className="result-title">QR Code Successfully Scanned!</h4>
            </div>
            
            <div className="result-data">
              <p className="result-text">{result}</p>
            </div>
            
            <div className="button-group" style={{ marginTop: '2rem' }}>
              <button 
                onClick={() => copyToClipboard(result)} 
                className="btn-secondary"
                style={{ flex: 1, fontSize: '1.1rem', padding: '1rem' }}
              >
                {copied ? <Check size={20} /> : <Copy size={20} />}
                {copied ? 'Copied!' : 'Copy Text'}
              </button>
              
              {isURL(result) && (
                <a
                  href={result}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary"
                  style={{ flex: 1, fontSize: '1.1rem', padding: '1rem', textDecoration: 'none' }}
                >
                  <ExternalLink size={20} />
                  Open URL
                </a>
              )}
            </div>
            
            <div style={{
              textAlign: 'center',
              marginTop: '1rem',
              color: '#047857',
              fontSize: '0.95rem',
              fontWeight: '600'
            }}>
              {isURL(result) ? 'URL detected - click to visit' : 'Text content detected'}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}