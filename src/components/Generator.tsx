import { useState, useRef } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import {
  Download,
  Palette,
  Maximize2,
  Copy,
  Check,
  Settings,
  FileText,
  User,
  Video,
  Link,
  Building2,
  Images,
  Facebook,
  Instagram,
  MessageCircle,
  Music,
  Smartphone,
  Menu,
  Gift,
  Wifi,
  Globe,
  Share2,
} from 'lucide-react';

interface GeneratorProps {
  onGenerate?: (data: {
    text: string;
    timestamp: number;
    type: 'generated';
  }) => void;
}

type QRCodeType =
  | 'text'
  | 'url'
  | 'vcard'
  | 'wifi'
  | 'email'
  | 'phone'
  | 'sms'
  | 'facebook'
  | 'instagram'
  | 'whatsapp'
  | 'youtube';

interface QRType {
  id: QRCodeType;
  name: string;
  icon: React.ComponentType<any>;
  description: string;
  color: string;
}

const qrTypes: QRType[] = [
  {
    id: 'text',
    name: 'Text',
    icon: FileText,
    description: 'Share plain text or any content',
    color: '#3b82f6',
  },
  {
    id: 'url',
    name: 'Website',
    icon: Globe,
    description: 'Link to any website URL',
    color: '#10b981',
  },
  {
    id: 'image',
    name: 'Image',
    icon: Images,
    description: 'Share an image or photo',
    color: '#8b5cf6',
  },
  {
    id: 'vcard',
    name: 'vCard',
    icon: User,
    description: 'Share digital business card',
    color: '#8b5cf6',
  },
  {
    id: 'wifi',
    name: 'WiFi',
    icon: Wifi,
    description: 'Connect to Wi-Fi network',
    color: '#06b6d4',
  },
  {
    id: 'email',
    name: 'Email',
    icon: MessageCircle,
    description: 'Send an email message',
    color: '#f59e0b',
  },
  {
    id: 'phone',
    name: 'Phone',
    icon: Smartphone,
    description: 'Make a phone call',
    color: '#ef4444',
  },
  {
    id: 'sms',
    name: 'SMS',
    icon: MessageCircle,
    description: 'Send a text message',
    color: '#84cc16',
  },
  {
    id: 'facebook',
    name: 'Facebook',
    icon: Facebook,
    description: 'Share your Facebook page',
    color: '#1877f2',
  },
  {
    id: 'instagram',
    name: 'Instagram',
    icon: Instagram,
    description: 'Share your Instagram profile',
    color: '#e4405f',
  },
  {
    id: 'whatsapp',
    name: 'WhatsApp',
    icon: MessageCircle,
    description: 'Start WhatsApp conversation',
    color: '#25d366',
  },
  {
    id: 'youtube',
    name: 'YouTube',
    icon: Video,
    description: 'Share a YouTube video',
    color: '#ff0000',
  },
];

export default function Generator({ onGenerate }: GeneratorProps) {
  const [selectedType, setSelectedType] = useState<QRCodeType>('text');
  const [formData, setFormData] = useState<Record<string, string>>({
    text: '',
    url: '',
    firstName: '',
    lastName: '',
    organization: '',
    phone: '',
    email: '',
    website: '',
    ssid: '',
    password: '',
    security: 'WPA',
    subject: '',
    body: '',
    message: '',
    facebook: '',
    instagram: '',
    whatsapp: '',
    youtube: '',
    menuTitle: '',
    menuItems: '',
    couponTitle: '',
    couponCode: '',
    businessName: '',
    businessPhone: '',
    businessEmail: '',
    businessAddress: '',
    imageFile: '',
    imageUrl: '',
  });
  const [size, setSize] = useState(256);
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [copied, setCopied] = useState(false);
  const qrRef = useRef<HTMLDivElement>(null);

  const generateQRContent = (): string => {
    switch (selectedType) {
      case 'text':
        return formData.text || '';
      case 'url':
        return formData.url || '';
      case 'image':
        return formData.imageUrl || formData.imageFile || '';
      case 'vcard':
        return `BEGIN:VCARD
VERSION:3.0
FN:${formData.firstName} ${formData.lastName}
ORG:${formData.organization}
TEL:${formData.phone}
EMAIL:${formData.email}
URL:${formData.website}
END:VCARD`;
      case 'wifi':
        return `WIFI:T:${formData.security};S:${formData.ssid};P:${formData.password};;`;
      case 'email':
        return `mailto:${formData.email}?subject=${encodeURIComponent(
          formData.subject
        )}&body=${encodeURIComponent(formData.body)}`;
      case 'phone':
        return `tel:${formData.phone}`;
      case 'sms':
        return `sms:${formData.phone}?body=${encodeURIComponent(
          formData.message
        )}`;
      case 'facebook':
        return `https://facebook.com/${formData.facebook}`;
      case 'instagram':
        return `https://instagram.com/${formData.instagram}`;
      case 'whatsapp':
        return `https://wa.me/${formData.whatsapp}`;
      case 'youtube':
        return formData.youtube || '';
      default:
        return '';
    }
  };

  const currentType = qrTypes.find((type) => type.id === selectedType);
  const qrContent = generateQRContent();

  const downloadQR = (format: 'png' | 'svg') => {
    if (!qrContent.trim()) return;

    const canvas = qrRef.current?.querySelector('canvas');

    if (format === 'png' && canvas) {
      const url = canvas.toDataURL('image/*');
      const a = document.createElement('a');
      a.href = url;
      a.download = `quickqr-${selectedType}-${Date.now()}.png`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    }

    if (onGenerate && qrContent.trim()) {
      onGenerate({
        text: qrContent.trim(),
        timestamp: Date.now(),
        type: 'generated',
      });
    }
  };

  const copyToClipboard = async () => {
    try {
      await navigator.clipboard.writeText(qrContent);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy text: ', err);
    }
  };

  const renderFormFields = () => {
    switch (selectedType) {
      case 'text':
        return (
          <div className="input-group">
            <label className="input-label">Text Content</label>
            <textarea
              value={formData.text}
              onChange={(e) =>
                setFormData({ ...formData, text: e.target.value })
              }
              placeholder="Enter any text, message, or content..."
              className="input-field"
              rows={4}
            />
          </div>
        );

      case 'url':
        return (
          <div className="input-group">
            <label className="input-label">Website URL</label>
            <input
              type="url"
              value={formData.url}
              onChange={(e) =>
                setFormData({ ...formData, url: e.target.value })
              }
              placeholder="https://example.com"
              className="input-field"
            />
          </div>
        );

      case 'image':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Image URL</label>
              <input
                type="url"
                value={formData.imageUrl}
                onChange={(e) =>
                  setFormData({ ...formData, imageUrl: e.target.value })
                }
                placeholder="https://example.com/image.jpg"
                className="input-field"
              />
              <p
                style={{
                  fontSize: '0.9rem',
                  color: '#64748b',
                  marginTop: '0.5rem',
                }}
              >
                Enter a direct link to an image file (JPG, PNG, GIF, etc.)
              </p>
            </div>

            <div
              style={{
                textAlign: 'center',
                margin: '2rem 0',
                color: '#64748b',
                fontWeight: '600',
              }}
            >
              OR
            </div>

            <div className="input-group">
              <label className="input-label">Upload Image File</label>
              <div
                className="upload-area"
                onClick={() => document.getElementById('imageUpload')?.click()}
              >
                <div className="upload-icon">
                  <Images size={48} color="#6b7280" />
                </div>
                <p className="upload-text">Click to upload an image file</p>
                <p className="upload-subtext">
                  JPG, PNG, GIF, WebP files supported
                </p>
              </div>
              <input
                id="imageUpload"
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = (event) => {
                      const base64 = event.target?.result as string;
                      setFormData({ ...formData, imageFile: base64 });
                    };
                    reader.readAsDataURL(file);
                  }
                }}
                style={{ display: 'none' }}
              />
              {formData.imageFile && (
                <div
                  style={{
                    marginTop: '1rem',
                    padding: '1rem',
                    background: '#f0f9ff',
                    borderRadius: '8px',
                    border: '1px solid #0284c7',
                  }}
                >
                  <p
                    style={{
                      color: '#0284c7',
                      fontWeight: '600',
                      fontSize: '0.9rem',
                    }}
                  >
                    ✅ Image uploaded successfully!
                  </p>
                </div>
              )}
            </div>
          </>
        );

      case 'vcard':
        return (
          <>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <div className="input-group">
                <label className="input-label">First Name</label>
                <input
                  type="text"
                  value={formData.firstName}
                  onChange={(e) =>
                    setFormData({ ...formData, firstName: e.target.value })
                  }
                  placeholder="John"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Last Name</label>
                <input
                  type="text"
                  value={formData.lastName}
                  onChange={(e) =>
                    setFormData({ ...formData, lastName: e.target.value })
                  }
                  placeholder="Doe"
                  className="input-field"
                />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Organization</label>
              <input
                type="text"
                value={formData.organization}
                onChange={(e) =>
                  setFormData({ ...formData, organization: e.target.value })
                }
                placeholder="Company Name"
                className="input-field"
              />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <div className="input-group">
                <label className="input-label">Phone</label>
                <input
                  type="tel"
                  value={formData.phone}
                  onChange={(e) =>
                    setFormData({ ...formData, phone: e.target.value })
                  }
                  placeholder="+1234567890"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input
                  type="email"
                  value={formData.email}
                  onChange={(e) =>
                    setFormData({ ...formData, email: e.target.value })
                  }
                  placeholder="john@example.com"
                  className="input-field"
                />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Website</label>
              <input
                type="url"
                value={formData.website}
                onChange={(e) =>
                  setFormData({ ...formData, website: e.target.value })
                }
                placeholder="https://example.com"
                className="input-field"
              />
            </div>
          </>
        );

      case 'wifi':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Network Name (SSID)</label>
              <input
                type="text"
                value={formData.ssid}
                onChange={(e) =>
                  setFormData({ ...formData, ssid: e.target.value })
                }
                placeholder="My WiFi Network"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Password</label>
              <input
                type="password"
                value={formData.password}
                onChange={(e) =>
                  setFormData({ ...formData, password: e.target.value })
                }
                placeholder="wifi password"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Security Type</label>
              <select
                value={formData.security}
                onChange={(e) =>
                  setFormData({ ...formData, security: e.target.value })
                }
                className="input-field"
              >
                <option value="WPA">WPA/WPA2</option>
                <option value="WEP">WEP</option>
                <option value="">Open Network</option>
              </select>
            </div>
          </>
        );

      case 'email':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Email Address</label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) =>
                  setFormData({ ...formData, email: e.target.value })
                }
                placeholder="recipient@example.com"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Subject</label>
              <input
                type="text"
                value={formData.subject}
                onChange={(e) =>
                  setFormData({ ...formData, subject: e.target.value })
                }
                placeholder="Email subject"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Message</label>
              <textarea
                value={formData.body}
                onChange={(e) =>
                  setFormData({ ...formData, body: e.target.value })
                }
                placeholder="Email message..."
                className="input-field"
                rows={3}
              />
            </div>
          </>
        );

      case 'phone':
        return (
          <div className="input-group">
            <label className="input-label">Phone Number</label>
            <input
              type="tel"
              value={formData.phone}
              onChange={(e) =>
                setFormData({ ...formData, phone: e.target.value })
              }
              placeholder="+1234567890"
              className="input-field"
            />
          </div>
        );

      case 'sms':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Phone Number</label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) =>
                  setFormData({ ...formData, phone: e.target.value })
                }
                placeholder="+1234567890"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Message</label>
              <textarea
                value={formData.message}
                onChange={(e) =>
                  setFormData({ ...formData, message: e.target.value })
                }
                placeholder="SMS message..."
                className="input-field"
                rows={3}
              />
            </div>
          </>
        );

      case 'facebook':
        return (
          <div className="input-group">
            <label className="input-label">Facebook Username/Page</label>
            <input
              type="text"
              value={formData.facebook}
              onChange={(e) =>
                setFormData({ ...formData, facebook: e.target.value })
              }
              placeholder="your-facebook-page"
              className="input-field"
            />
            <p
              style={{
                fontSize: '0.9rem',
                color: '#64748b',
                marginTop: '0.5rem',
              }}
            >
              Enter just the username, e.g., "johndoe" or "mybusiness"
            </p>
          </div>
        );

      case 'instagram':
        return (
          <div className="input-group">
            <label className="input-label">Instagram Username</label>
            <input
              type="text"
              value={formData.instagram}
              onChange={(e) =>
                setFormData({ ...formData, instagram: e.target.value })
              }
              placeholder="your-instagram-username"
              className="input-field"
            />
            <p
              style={{
                fontSize: '0.9rem',
                color: '#64748b',
                marginTop: '0.5rem',
              }}
            >
              Enter just the username without @, e.g., "johndoe"
            </p>
          </div>
        );

      case 'whatsapp':
        return (
          <div className="input-group">
            <label className="input-label">WhatsApp Number</label>
            <input
              type="tel"
              value={formData.whatsapp}
              onChange={(e) =>
                setFormData({ ...formData, whatsapp: e.target.value })
              }
              placeholder="1234567890"
              className="input-field"
            />
            <p
              style={{
                fontSize: '0.9rem',
                color: '#64748b',
                marginTop: '0.5rem',
              }}
            >
              Enter phone number with country code, no + sign
            </p>
          </div>
        );

      case 'youtube':
        return (
          <div className="input-group">
            <label className="input-label">YouTube URL</label>
            <input
              type="url"
              value={formData.youtube}
              onChange={(e) =>
                setFormData({ ...formData, youtube: e.target.value })
              }
              placeholder="https://youtube.com/watch?v=..."
              className="input-field"
            />
          </div>
        );

      case 'menu':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Menu Title</label>
              <input
                type="text"
                value={formData.menuTitle}
                onChange={(e) =>
                  setFormData({ ...formData, menuTitle: e.target.value })
                }
                placeholder="Restaurant Name Menu"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Menu Items</label>
              <textarea
                value={formData.menuItems}
                onChange={(e) =>
                  setFormData({ ...formData, menuItems: e.target.value })
                }
                placeholder="Pizza Margherita - $12&#10;Pasta Carbonara - $14&#10;Caesar Salad - $8"
                className="input-field"
                rows={5}
              />
            </div>
          </>
        );

      case 'coupon':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Coupon Title</label>
              <input
                type="text"
                value={formData.couponTitle}
                onChange={(e) =>
                  setFormData({ ...formData, couponTitle: e.target.value })
                }
                placeholder="20% Off Your Next Purchase"
                className="input-field"
              />
            </div>
            <div className="input-group">
              <label className="input-label">Coupon Code</label>
              <input
                type="text"
                value={formData.couponCode}
                onChange={(e) =>
                  setFormData({ ...formData, couponCode: e.target.value })
                }
                placeholder="SAVE20"
                className="input-field"
              />
            </div>
          </>
        );

      case 'business':
        return (
          <>
            <div className="input-group">
              <label className="input-label">Business Name</label>
              <input
                type="text"
                value={formData.businessName}
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
                placeholder="My Business"
                className="input-field"
              />
            </div>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: '1fr 1fr',
                gap: '1rem',
              }}
            >
              <div className="input-group">
                <label className="input-label">Phone</label>
                <input
                  type="tel"
                  value={formData.businessPhone}
                  onChange={(e) =>
                    setFormData({ ...formData, businessPhone: e.target.value })
                  }
                  placeholder="+1234567890"
                  className="input-field"
                />
              </div>
              <div className="input-group">
                <label className="input-label">Email</label>
                <input
                  type="email"
                  value={formData.businessEmail}
                  onChange={(e) =>
                    setFormData({ ...formData, businessEmail: e.target.value })
                  }
                  placeholder="info@business.com"
                  className="input-field"
                />
              </div>
            </div>
            <div className="input-group">
              <label className="input-label">Address</label>
              <textarea
                value={formData.businessAddress}
                onChange={(e) =>
                  setFormData({ ...formData, businessAddress: e.target.value })
                }
                placeholder="123 Business St, City, State 12345"
                className="input-field"
                rows={2}
              />
            </div>
          </>
        );

      default:
        return null;
    }
  };

  return (
    <div className="generator-container">
      {/* QR Type Selection */}
      <div
        className="card"
        style={{ gridColumn: '1 / -1', marginBottom: '2rem' }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div
            style={{
              width: '60px',
              height: '60px',
              background: 'linear-gradient(135deg, #f59e0b, #d97706)',
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Share2 size={28} color="white" />
          </div>
          <h3
            style={{
              fontSize: '1.8rem',
              fontWeight: '800',
              color: '#1e293b',
              margin: 0,
            }}
          >
            Select QR Code Type
          </h3>
        </div>

        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
            gap: '1rem',
          }}
        >
          {qrTypes.map((type) => {
            const Icon = type.icon;
            const isSelected = selectedType === type.id;
            return (
              <div
                key={type.id}
                onClick={() => setSelectedType(type.id)}
                style={{
                  padding: '1rem',
                  borderRadius: '12px',
                  border: `2px solid ${isSelected ? type.color : '#e5e7eb'}`,
                  background: isSelected ? `${type.color}08` : 'white',
                  cursor: 'pointer',
                  transition: 'all 0.3s ease',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                }}
                onMouseEnter={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = type.color;
                    e.currentTarget.style.background = `${type.color}05`;
                  }
                }}
                onMouseLeave={(e) => {
                  if (!isSelected) {
                    e.currentTarget.style.borderColor = '#e5e7eb';
                    e.currentTarget.style.background = 'white';
                  }
                }}
              >
                <div
                  style={{
                    width: '45px',
                    height: '45px',
                    borderRadius: '10px',
                    background: type.color,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <Icon size={22} color="white" />
                </div>
                <div>
                  <h4
                    style={{
                      fontWeight: '700',
                      color: '#1e293b',
                      marginBottom: '0.25rem',
                      fontSize: '1rem',
                    }}
                  >
                    {type.name}
                  </h4>
                  <p
                    style={{
                      color: '#64748b',
                      fontSize: '0.85rem',
                      margin: 0,
                    }}
                  >
                    {type.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Input Section */}
      <div className="card" style={{ padding: '2.5rem' }}>
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '1rem',
            marginBottom: '2rem',
          }}
        >
          <div
            style={{
              width: '60px',
              height: '60px',
              background: `linear-gradient(135deg, ${
                currentType?.color || '#3b82f6'
              }, ${currentType?.color || '#06b6d4'})`,
              borderRadius: '16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            {currentType && <currentType.icon size={28} color="white" />}
          </div>
          <h3
            style={{
              fontSize: '1.8rem',
              fontWeight: '800',
              color: '#1e293b',
              margin: 0,
            }}
          >
            {currentType?.name} QR Code
          </h3>
        </div>

        {renderFormFields()}

        {/* Size Control */}
        <div className="input-group">
          <label className="input-label">Size: {size}px</label>
          <div
            style={{
              background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
              padding: '1.5rem',
              borderRadius: '12px',
              border: '2px solid #e5e7eb',
            }}
          >
            <input
              type="range"
              min="128"
              max="512"
              step="32"
              value={size}
              onChange={(e) => setSize(Number(e.target.value))}
              style={{
                width: '100%',
                height: '8px',
                background: `linear-gradient(135deg, ${
                  currentType?.color || '#3b82f6'
                }, ${currentType?.color || '#06b6d4'})`,
                borderRadius: '10px',
                outline: 'none',
                cursor: 'pointer',
              }}
            />
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                fontSize: '0.9rem',
                color: '#64748b',
                marginTop: '0.75rem',
                fontWeight: '600',
              }}
            >
              <span>Small (128px)</span>
              <span>Medium (320px)</span>
              <span>Large (512px)</span>
            </div>
          </div>
        </div>

        {/* Color Controls */}
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 1fr',
            gap: '1.5rem',
          }}
        >
          <div className="input-group">
            <label className="input-label">Foreground Color</label>
            <div
              style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                padding: '1rem',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '0.75rem',
                }}
              >
                <input
                  type="color"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    border: '3px solid #e5e7eb',
                    cursor: 'pointer',
                    background: 'none',
                  }}
                />
                <input
                  type="text"
                  value={fgColor}
                  onChange={(e) => setFgColor(e.target.value)}
                  className="input-field"
                  placeholder="#000000"
                  style={{ flex: 1, margin: 0 }}
                />
              </div>
            </div>
          </div>

          <div className="input-group">
            <label className="input-label">Background Color</label>
            <div
              style={{
                background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
                padding: '1rem',
                borderRadius: '12px',
                border: '2px solid #e5e7eb',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '1rem',
                  marginBottom: '0.75rem',
                }}
              >
                <input
                  type="color"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="input-field"
                  style={{
                    width: '60px',
                    height: '60px',
                    borderRadius: '16px',
                    border: '3px solid #e5e7eb',
                    cursor: 'pointer',
                    background: 'none',
                  }}
                />
                <input
                  type="text"
                  value={bgColor}
                  onChange={(e) => setBgColor(e.target.value)}
                  className="input-field"
                  placeholder="#ffffff"
                  style={{ flex: 1, margin: 0 }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* QR Preview */}
      {qrContent.trim() && (
        <div className="card" style={{ padding: '2.5rem' }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '1rem',
              marginBottom: '2rem',
            }}
          >
            <div
              style={{
                width: '60px',
                height: '60px',
                background: 'linear-gradient(135deg, #10b981, #059669)',
                borderRadius: '16px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
              }}
            >
              <Maximize2 size={28} color="white" />
            </div>
            <h3
              style={{
                fontSize: '1.8rem',
                fontWeight: '800',
                color: '#1e293b',
                margin: 0,
              }}
            >
              QR Code Preview
            </h3>
          </div>

          <div
            className="qr-preview"
            style={{
              background: `linear-gradient(45deg, ${bgColor}, ${bgColor})`,
              padding: '3rem',
              borderRadius: '20px',
              marginBottom: '2rem',
              display: 'flex',
              justifyContent: 'center',
              alignItems: 'center',
              minHeight: '320px',
              border: '3px solid #e5e7eb',
              position: 'relative',
            }}
          >
            <div
              ref={qrRef}
              style={{
                display: 'inline-block',
                padding: '1rem',
                background: bgColor,
                borderRadius: '16px',
                boxShadow: '0 8px 25px rgba(0, 0, 0, 0.15)',
              }}
            >
              <QRCodeCanvas
                value={qrContent}
                size={size}
                fgColor={fgColor}
                bgColor={bgColor}
                level="M"
                includeMargin
              />
            </div>

            {/* Preview overlay */}
            <div
              style={{
                position: 'absolute',
                top: '1rem',
                right: '1rem',
                background: 'rgba(0, 0, 0, 0.7)',
                color: 'white',
                padding: '0.5rem 1rem',
                borderRadius: '20px',
                fontSize: '0.9rem',
                fontWeight: '600',
              }}
            >
              {size}×{size}px
            </div>
          </div>

          <div className="button-group" style={{ justifyContent: 'center' }}>
            <button
              onClick={copyToClipboard}
              className="btn-secondary"
              style={{
                fontSize: '1.1rem',
                padding: '1rem 2rem',
              }}
            >
              {copied ? <Check size={20} /> : <Copy size={20} />}
              {copied ? 'Copied!' : 'Copy Content'}
            </button>

            <button
              onClick={() => downloadQR('png')}
              className="btn-primary"
              style={{
                fontSize: '1.2rem',
                padding: '1.25rem 2.5rem',
                borderRadius: '16px',
              }}
            >
              <Download size={24} />
              Download PNG
            </button>
          </div>

          {/* Download info */}
          <div
            style={{
              textAlign: 'center',
              marginTop: '1rem',
              color: '#64748b',
              fontSize: '0.95rem',
            }}
          >
            High-quality PNG format • Perfect for print and digital use
          </div>
        </div>
      )}

      {/* No content placeholder */}
      {!qrContent.trim() && (
        <div
          className="card"
          style={{
            padding: '2.5rem',
            textAlign: 'center',
            background: 'linear-gradient(135deg, #f8fafc, #f1f5f9)',
          }}
        >
          <div
            style={{
              width: '80px',
              height: '80px',
              background: 'linear-gradient(135deg, #e5e7eb, #d1d5db)',
              borderRadius: '20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 2rem',
              color: '#9ca3af',
            }}
          >
            <QRCodeCanvas size={40} />
          </div>
          <h3
            style={{
              fontSize: '1.5rem',
              fontWeight: '700',
              color: '#374151',
              marginBottom: '1rem',
            }}
          >
            QR Code Preview
          </h3>
          <p style={{ color: '#6b7280', fontSize: '1.1rem' }}>
            Fill in the {currentType?.name.toLowerCase()} information to see
            your QR code
          </p>
        </div>
      )}
    </div>
  );
}
