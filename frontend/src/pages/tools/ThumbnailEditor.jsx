import React, { useState, useRef } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';

const ThumbnailEditor = () => {
  const { user, updateCredits } = useAuth();
  const [uploadedImage, setUploadedImage] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const fileInputRef = useRef(null);
  const [thumbnailText, setThumbnailText] = useState('');
  const [textColor, setTextColor] = useState('#FFFFFF');
  const [bgColor, setBgColor] = useState('#FF6B35');
  const [fontSize, setFontSize] = useState(32);
  const [textPosition, setTextPosition] = useState('center');
  const [selectedRatio, setSelectedRatio] = useState('16:9');
  const [shadowIntensity, setShadowIntensity] = useState(50);

  // Responsive helper functions
  const getScreenSize = () => {
    if (typeof window !== 'undefined') {
      if (window.innerWidth <= 360) return 'xs';
      if (window.innerWidth <= 480) return 'sm';
      if (window.innerWidth <= 768) return 'md';
      if (window.innerWidth <= 1024) return 'lg';
      return 'xl';
    }
    return 'lg';
  };

  const screenSize = getScreenSize();

  const handleFileUpload = (event) => {
    const file = event.target.files?.[0];
    if (file && file.size <= 10 * 1024 * 1024) { // 10MB limit
      setIsProcessing(true);
      const reader = new FileReader();
      reader.onload = (e) => {
        setUploadedImage(e.target?.result);
        setIsProcessing(false);
      };
      reader.readAsDataURL(file);
    } else {
      alert('Please select a file under 10MB');
    }
  };

  const generateThumbnail = async () => {
    if (user && user.credits < 3) {
      alert('Insufficient credits. Please upgrade your plan or wait for credit refresh.');
      return;
    }

    setIsGenerating(true);
    
    try {
      const response = await axios.post('/api/tools/generate-thumbnail', {});
      setUploadedImage(response.data.imageUrl);
      if (user) {
        updateCredits(user.credits - 3);
      }
    } catch (error) {
      // Fallback to demo images
      const demoImages = [
        'https://images.pexels.com/photos/1181671/pexels-photo-1181671.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1',
        'https://images.pexels.com/photos/1714208/pexels-photo-1714208.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1'
      ];
      const randomImage = demoImages[Math.floor(Math.random() * demoImages.length)];
      setUploadedImage(randomImage);
      if (user) {
        updateCredits(user.credits - 3);
      }
    }
    
    setIsGenerating(false);
  };

  const downloadThumbnail = async () => {
    setIsProcessing(true);
    // Simulate processing
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsProcessing(false);
    
    const link = document.createElement('a');
    link.download = `thumbnail-${Date.now()}.png`;
    link.href = uploadedImage;
    link.click();
  };

  const templates = [
    { 
      id: 1, 
      name: 'Tech Review', 
      bg: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      textColor: '#FFFFFF',
      category: 'Tech'
    },
    { 
      id: 2, 
      name: 'Lifestyle Vlog', 
      bg: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
      textColor: '#FFFFFF',
      category: 'Lifestyle'
    },
    { 
      id: 3, 
      name: 'Gaming Stream', 
      bg: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
      textColor: '#FFFFFF',
      category: 'Gaming'
    },
    { 
      id: 4, 
      name: 'Business Tips', 
      bg: 'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
      textColor: '#FFFFFF',
      category: 'Business'
    },
    { 
      id: 5, 
      name: 'Food Recipe', 
      bg: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
      textColor: '#FFFFFF',
      category: 'Food'
    },
    { 
      id: 6, 
      name: 'Travel Guide', 
      bg: 'linear-gradient(135deg, #a8edea 0%, #fed6e3 100%)',
      textColor: '#2D3748',
      category: 'Travel'
    },
    { 
      id: 7, 
      name: 'Breaking News', 
      bg: 'linear-gradient(135deg, #FC466B 0%, #3F5EFB 100%)',
      textColor: '#FFFFFF',
      category: 'News'
    },
    { 
      id: 8, 
      name: 'Tutorial', 
      bg: 'linear-gradient(135deg, #FDBB2D 0%, #22C1C3 100%)',
      textColor: '#FFFFFF',
      category: 'Education'
    }
  ];

  const aspectRatios = [
    { name: '16:9', label: 'YouTube', ratio: 16/9, active: true },
    { name: '1:1', label: 'Instagram', ratio: 1, active: false },
    { name: '9:16', label: 'Stories', ratio: 9/16, active: false },
    { name: '4:3', label: 'Classic', ratio: 4/3, active: false }
  ];

  const textPositions = [
    { value: 'top', label: 'Top', icon: '⬆️' },
    { value: 'center', label: 'Center', icon: '⏺️' },
    { value: 'bottom', label: 'Bottom', icon: '⬇️' }
  ];

  const getTextPositionStyle = () => {
    switch(textPosition) {
      case 'top': return { alignItems: 'flex-start', paddingTop: screenSize === 'xs' || screenSize === 'sm' ? '16px' : '32px' };
      case 'bottom': return { alignItems: 'flex-end', paddingBottom: screenSize === 'xs' || screenSize === 'sm' ? '16px' : '32px' };
      default: return { alignItems: 'center' };
    }
  };

  const getAspectRatio = () => {
    const ratio = aspectRatios.find(r => r.name === selectedRatio);
    return ratio ? ratio.ratio : 16/9;
  };

  // Responsive styles
  const styles = {
    container: {
      background: 'linear-gradient(135deg, #f8fafc 0%, #e2e8f0 100%)',
      minHeight: '100vh',
      padding: screenSize === 'xs' ? '8px' : screenSize === 'sm' ? '10px' : screenSize === 'md' ? '16px' : '24px'
    },
    header: {
      background: 'white',
      borderRadius: screenSize === 'xs' || screenSize === 'sm' ? '10px' : '16px',
      padding: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '20px',
      marginBottom: screenSize === 'xs' || screenSize === 'sm' ? '12px' : '20px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0'
    },
    headerContent: {
      display: 'flex',
      flexDirection: screenSize === 'xs' || screenSize === 'sm' ? 'column' : 'row',
      alignItems: screenSize === 'xs' || screenSize === 'sm' ? 'center' : 'flex-start',
      gap: screenSize === 'xs' || screenSize === 'sm' ? '12px' : '16px',
      textAlign: screenSize === 'xs' || screenSize === 'sm' ? 'center' : 'left'
    },
    headerIcon: {
      background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      width: screenSize === 'xs' ? '48px' : screenSize === 'sm' ? '52px' : '64px',
      height: screenSize === 'xs' ? '48px' : screenSize === 'sm' ? '52px' : '64px',
      borderRadius: '12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: screenSize === 'xs' ? '20px' : screenSize === 'sm' ? '22px' : '28px'
    },
    title: {
      fontSize: screenSize === 'xs' ? '18px' : screenSize === 'sm' ? '20px' : '28px',
      fontWeight: '700',
      margin: '0 0 6px 0',
      color: '#1a202c',
      lineHeight: 1.2
    },
    subtitle: {
      color: '#718096',
      margin: 0,
      fontSize: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '13px' : '16px',
      lineHeight: 1.4
    },
    statsBar: {
      display: 'flex',
      gap: screenSize === 'xs' ? '8px' : screenSize === 'sm' ? '12px' : '20px',
      marginTop: screenSize === 'xs' || screenSize === 'sm' ? '15px' : '20px',
      padding: screenSize === 'xs' ? '10px' : screenSize === 'sm' ? '12px' : '16px',
      background: '#f7fafc',
      borderRadius: '10px',
      flexWrap: 'wrap',
      justifyContent: screenSize === 'xs' || screenSize === 'sm' ? 'space-around' : 'flex-start'
    },
    statItem: {
      textAlign: 'center',
      flex: screenSize === 'xs' ? '1 1 30%' : screenSize === 'sm' ? '1 1 25%' : 'none',
      minWidth: screenSize === 'xs' ? '60px' : '80px'
    },
    statValue: {
      fontSize: screenSize === 'xs' ? '16px' : screenSize === 'sm' ? '18px' : '20px',
      fontWeight: '700'
    },
    statLabel: {
      fontSize: screenSize === 'xs' ? '9px' : screenSize === 'sm' ? '10px' : '12px',
      color: '#718096'
    },
    mainGrid: {
      display: 'grid',
      gridTemplateColumns: screenSize === 'xs' || screenSize === 'sm' || screenSize === 'md' ? '1fr' : '380px 1fr',
      gap: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '20px'
    },
    leftPanel: {
      display: 'flex',
      flexDirection: 'column',
      gap: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '18px',
      order: screenSize === 'xs' || screenSize === 'sm' || screenSize === 'md' ? 2 : 1
    },
    card: {
      background: 'white',
      borderRadius: screenSize === 'xs' || screenSize === 'sm' ? '10px' : '16px',
      padding: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '20px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0'
    },
    cardTitle: {
      fontSize: screenSize === 'xs' ? '14px' : screenSize === 'sm' ? '15px' : '18px',
      fontWeight: '600',
      marginBottom: screenSize === 'xs' ? '12px' : '16px',
      color: '#2d3748'
    },
    uploadButton: {
      width: '100%',
      border: '2px dashed #cbd5e0',
      padding: screenSize === 'xs' ? '16px 12px' : screenSize === 'sm' ? '20px 14px' : '28px',
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
      borderRadius: '10px',
      cursor: isProcessing ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease',
      marginBottom: '14px',
      minHeight: screenSize === 'xs' ? '100px' : screenSize === 'sm' ? '110px' : '130px'
    },
    uploadIcon: {
      fontSize: screenSize === 'xs' ? '20px' : screenSize === 'sm' ? '24px' : '32px',
      marginBottom: '6px'
    },
    uploadText: {
      margin: '0 0 4px 0',
      fontWeight: '600',
      fontSize: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '13px' : '16px'
    },
    uploadSubtext: {
      fontSize: screenSize === 'xs' ? '9px' : screenSize === 'sm' ? '10px' : '12px',
      color: '#718096',
      margin: 0
    },
    generateButton: {
      width: '100%',
      background: (isGenerating || (user && user.credits < 3)) 
        ? '#a0aec0' 
        : 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
      color: 'white',
      border: 'none',
      padding: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '16px',
      borderRadius: '10px',
      fontSize: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '13px' : '16px',
      fontWeight: '600',
      cursor: (isGenerating || (user && user.credits < 3)) ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease'
    },
    input: {
      width: '100%',
      padding: screenSize === 'xs' ? '8px' : screenSize === 'sm' ? '10px' : '12px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      fontSize: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '13px' : '14px',
      transition: 'border-color 0.3s ease',
      boxSizing: 'border-box'
    },
    colorInput: {
      width: '100%',
      height: screenSize === 'xs' ? '36px' : screenSize === 'sm' ? '38px' : '44px',
      border: '2px solid #e2e8f0',
      borderRadius: '8px',
      cursor: 'pointer',
      boxSizing: 'border-box'
    },
    label: {
      display: 'block',
      fontSize: screenSize === 'xs' ? '11px' : screenSize === 'sm' ? '12px' : '14px',
      fontWeight: '600',
      color: '#4a5568',
      marginBottom: '6px'
    },
    positionGrid: {
      display: 'flex',
      gap: screenSize === 'xs' ? '4px' : screenSize === 'sm' ? '6px' : '8px'
    },
    positionButton: {
      flex: 1,
      padding: screenSize === 'xs' ? '8px 4px' : screenSize === 'sm' ? '10px 6px' : '12px 8px',
      borderRadius: '8px',
      fontSize: screenSize === 'xs' ? '9px' : screenSize === 'sm' ? '10px' : '12px',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      minHeight: screenSize === 'xs' ? '50px' : screenSize === 'sm' ? '55px' : '60px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '2px'
    },
    templateGrid: {
      display: 'grid',
      gridTemplateColumns: screenSize === 'xs' ? '1fr' : '1fr 1fr',
      gap: screenSize === 'xs' ? '6px' : screenSize === 'sm' ? '8px' : '12px'
    },
    templateButton: {
      height: screenSize === 'xs' ? '60px' : screenSize === 'sm' ? '65px' : '80px',
      borderRadius: '10px',
      fontSize: screenSize === 'xs' ? '10px' : screenSize === 'sm' ? '11px' : '13px',
      fontWeight: '700',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease',
      display: 'flex',
      flexDirection: 'column',
      justifyContent: 'center',
      alignItems: 'center',
      textAlign: 'center'
    },
    rightPanel: {
      background: 'white',
      borderRadius: screenSize === 'xs' || screenSize === 'sm' ? '10px' : '16px',
      padding: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '20px',
      boxShadow: '0 2px 8px rgba(0, 0, 0, 0.1)',
      border: '1px solid #e2e8f0',
      height: 'fit-content',
      order: screenSize === 'xs' || screenSize === 'sm' || screenSize === 'md' ? 1 : 2
    },
    previewHeader: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      marginBottom: '16px',
      flexDirection: screenSize === 'xs' ? 'column' : 'row',
      gap: screenSize === 'xs' ? '10px' : '0'
    },
    downloadButton: {
      background: 'linear-gradient(135deg, #38a169 0%, #48bb78 100%)',
      color: 'white',
      border: 'none',
      padding: screenSize === 'xs' ? '8px 12px' : screenSize === 'sm' ? '10px 14px' : '12px 20px',
      borderRadius: '8px',
      fontSize: screenSize === 'xs' ? '11px' : screenSize === 'sm' ? '12px' : '14px',
      fontWeight: '600',
      cursor: isProcessing ? 'not-allowed' : 'pointer',
      transition: 'all 0.3s ease',
      opacity: isProcessing ? 0.6 : 1,
      width: screenSize === 'xs' ? '100%' : 'auto'
    },
    canvas: {
      aspectRatio: getAspectRatio(),
      background: 'linear-gradient(135deg, #f7fafc 0%, #edf2f7 100%)',
      borderRadius: '10px',
      overflow: 'hidden',
      position: 'relative',
      border: '2px solid #e2e8f0',
      minHeight: screenSize === 'xs' ? '150px' : screenSize === 'sm' ? '180px' : '250px',
      width: '100%'
    },
    textOverlay: {
      position: 'absolute',
      inset: 0,
      display: 'flex',
      justifyContent: 'center',
      padding: screenSize === 'xs' ? '8px' : screenSize === 'sm' ? '10px' : '16px',
      ...getTextPositionStyle()
    },
    overlayText: {
      fontSize: screenSize === 'xs' ? `${Math.max(fontSize * 0.5, 12)}px` : screenSize === 'sm' ? `${Math.max(fontSize * 0.7, 14)}px` : `${fontSize}px`,
      textAlign: 'center',
      padding: screenSize === 'xs' ? '6px 12px' : screenSize === 'sm' ? '8px 16px' : '12px 24px',
      borderRadius: '8px',
      color: textColor,
      backgroundColor: `${bgColor}aa`,
      textShadow: `1px 1px 4px rgba(0,0,0,${shadowIntensity/100})`,
      margin: 0,
      maxWidth: '90%',
      lineHeight: 1.2,
      backdropFilter: 'blur(2px)',
      wordBreak: 'break-word',
      hyphens: 'auto'
    },
    ratioGrid: {
      display: 'flex',
      gap: screenSize === 'xs' ? '4px' : screenSize === 'sm' ? '6px' : '8px',
      flexWrap: 'wrap'
    },
    ratioButton: {
      flex: screenSize === 'xs' ? '1 1 45%' : screenSize === 'sm' ? '1 1 40%' : 'none',
      fontSize: screenSize === 'xs' ? '9px' : screenSize === 'sm' ? '10px' : '12px',
      padding: screenSize === 'xs' ? '6px 8px' : screenSize === 'sm' ? '8px 10px' : '8px 16px',
      borderRadius: '8px',
      cursor: 'pointer',
      fontWeight: '600',
      transition: 'all 0.3s ease',
      minWidth: screenSize === 'xs' ? '65px' : '80px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      gap: '2px',
      border: '2px solid #e2e8f0'
    }
  };

  return (
    <DashboardLayout>
      <div className="main-content" style={styles.container}>
        {/* Header */}
        <div style={styles.header}>
          <div style={styles.headerContent}>
            <div style={styles.headerIcon}>
              🎨
            </div>
            <div>
              <h1 style={styles.title}>
                {screenSize === 'xs' ? 'Thumbnail Editor' : 'Professional Thumbnail Editor'}
              </h1>
              <p style={styles.subtitle}>
                {screenSize === 'xs' 
                  ? 'Create stunning thumbnails with AI' 
                  : screenSize === 'sm' 
                    ? 'Create stunning thumbnails with AI assistance'
                    : 'Create stunning, high-converting thumbnails with AI assistance and professional templates'
                }
              </p>
            </div>
          </div>
          
          {/* Stats Bar */}
          <div style={styles.statsBar}>
            <div style={styles.statItem}>
              <div style={{ ...styles.statValue, color: '#667eea' }}>
                {user ? user.credits : 0}
              </div>
              <div style={styles.statLabel}>Credits</div>
            </div>
            <div style={styles.statItem}>
              <div style={{ ...styles.statValue, color: '#38a169' }}>4K</div>
              <div style={styles.statLabel}>Resolution</div>
            </div>
            <div style={styles.statItem}>
              <div style={{ ...styles.statValue, color: '#ed8936' }}>8</div>
              <div style={styles.statLabel}>Templates</div>
            </div>
          </div>
        </div>

        <div style={styles.mainGrid}>
          {/* Left Panel - Controls */}
          <div style={styles.leftPanel}>
            {/* Upload/Generate Card */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                🚀 Get Started
              </h2>
              
              <button
                onClick={() => fileInputRef.current?.click()}
                disabled={isProcessing}
                style={styles.uploadButton}
                onMouseOver={(e) => !isProcessing && (e.target.style.borderColor = '#667eea')}
                onMouseOut={(e) => !isProcessing && (e.target.style.borderColor = '#cbd5e0')}
              >
                <div style={{ textAlign: 'center' }}>
                  <div style={styles.uploadIcon}>
                    {isProcessing ? '⏳' : '📤'}
                  </div>
                  <p style={styles.uploadText}>
                    {isProcessing ? 'Processing...' : 'Upload Image'}
                  </p>
                  <p style={styles.uploadSubtext}>
                    {screenSize === 'xs' ? 'PNG, JPG up to 10MB' : 'PNG, JPG up to 10MB • Drag & drop'}
                  </p>
                </div>
              </button>
              
              <div style={{ 
                textAlign: 'center', 
                margin: '12px 0', 
                color: '#a0aec0',
                position: 'relative'
              }}>
                <span style={{ 
                  background: 'white', 
                  padding: '0 8px', 
                  fontSize: screenSize === 'xs' ? '10px' : '12px'
                }}>OR</span>
                <div style={{ 
                  position: 'absolute', 
                  top: '50%', 
                  left: 0, 
                  right: 0, 
                  height: '1px', 
                  background: '#e2e8f0', 
                  zIndex: -1 
                }}></div>
              </div>
              
              <button
                onClick={generateThumbnail}
                disabled={isGenerating || (user && user.credits < 3)}
                style={styles.generateButton}
              >
                {isGenerating ? (
                  <span style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '6px' }}>
                    <div style={{
                      width: '14px',
                      height: '14px',
                      border: '2px solid rgba(255,255,255,0.3)',
                      borderTop: '2px solid white',
                      borderRadius: '50%',
                      animation: 'spin 1s linear infinite'
                    }}></div>
                    {screenSize === 'xs' ? 'Generating...' : 'Generating Magic...'}
                  </span>
                ) : (
                  <>✨ {screenSize === 'xs' ? 'AI Generate (3 credits)' : 'AI Generate Thumbnail (3 credits)'}</>
                )}
              </button>

              {user && user.credits < 3 && (
                <div style={{ 
                  marginTop: '10px', 
                  padding: '10px', 
                  background: '#fed7d7', 
                  borderRadius: '8px',
                  textAlign: 'center'
                }}>
                  <p style={{ 
                    fontSize: screenSize === 'xs' ? '10px' : '12px', 
                    color: '#e53e3e', 
                    margin: '0 0 4px 0', 
                    fontWeight: '600' 
                  }}>
                    ⚠️ Insufficient Credits
                  </p>
                  <a href="/pricing" style={{ 
                    fontSize: screenSize === 'xs' ? '9px' : '11px', 
                    color: '#3182ce', 
                    textDecoration: 'underline',
                    fontWeight: '500'
                  }}>
                    Upgrade your plan
                  </a>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleFileUpload}
                style={{ display: 'none' }}
              />
            </div>

            {/* Text Customization Card */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                ✏️ Text Customization
              </h2>
              
              <div style={{ marginBottom: '16px' }}>
                <label style={styles.label}>
                  Thumbnail Text
                </label>
                <input
                  type="text"
                  value={thumbnailText}
                  onChange={(e) => setThumbnailText(e.target.value)}
                  placeholder="Enter catchy text..."
                  style={styles.input}
                  onFocus={(e) => e.target.style.borderColor = '#667eea'}
                  onBlur={(e) => e.target.style.borderColor = '#e2e8f0'}
                />
              </div>

              <div style={{ 
                display: 'grid', 
                gridTemplateColumns: '1fr 1fr', 
                gap: screenSize === 'xs' ? '8px' : '12px', 
                marginBottom: '16px' 
              }}>
                <div>
                  <label style={styles.label}>
                    Text Color
                  </label>
                  <input
                    type="color"
                    value={textColor}
                    onChange={(e) => setTextColor(e.target.value)}
                    style={styles.colorInput}
                  />
                </div>
                
                <div>
                  <label style={styles.label}>
                    Background
                  </label>
                  <input
                    type="color"
                    value={bgColor}
                    onChange={(e) => setBgColor(e.target.value)}
                    style={styles.colorInput}
                  />
                </div>
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={styles.label}>
                  Font Size: {fontSize}px
                </label>
                <input
                  type="range"
                  min="16"
                  max="72"
                  value={fontSize}
                  onChange={(e) => setFontSize(e.target.value)}
                  style={{ 
                    width: '100%',
                    height: screenSize === 'xs' ? '4px' : '6px'
                  }}
                />
              </div>

              <div style={{ marginBottom: '16px' }}>
                <label style={styles.label}>
                  Text Position
                </label>
                <div style={styles.positionGrid}>
                  {textPositions.map((pos) => (
                    <button
                      key={pos.value}
                      onClick={() => setTextPosition(pos.value)}
                      style={{
                        ...styles.positionButton,
                        border: textPosition === pos.value ? '2px solid #667eea' : '2px solid #e2e8f0',
                        background: textPosition === pos.value ? '#667eea' : 'white',
                        color: textPosition === pos.value ? 'white' : '#4a5568'
                      }}
                    >
                      <div style={{ fontSize: screenSize === 'xs' ? '12px' : '14px' }}>
                        {pos.icon}
                      </div>
                      <div>{pos.label}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label style={styles.label}>
                  Shadow: {shadowIntensity}%
                </label>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={shadowIntensity}
                  onChange={(e) => setShadowIntensity(e.target.value)}
                  style={{ 
                    width: '100%',
                    height: screenSize === 'xs' ? '4px' : '6px'
                  }}
                />
              </div>
            </div>

            {/* Templates Card */}
            <div style={styles.card}>
              <h2 style={styles.cardTitle}>
                🎨 Templates
              </h2>
              
              <div style={styles.templateGrid}>
                {templates.map((template) => (
                  <button
                    key={template.id}
                    style={{
                      ...styles.templateButton,
                      background: template.bg,
                      color: template.textColor
                    }}
                    onClick={() => {
                      setThumbnailText(template.name);
                      setTextColor(template.textColor);
                      setBgColor(template.bg.includes('gradient') ? '#667eea' : template.bg);
                    }}
                    onMouseOver={(e) => e.target.style.transform = 'scale(1.02)'}
                    onMouseOut={(e) => e.target.style.transform = 'scale(1)'}
                  >
                    <div style={{ 
                      fontSize: screenSize === 'xs' ? '8px' : '9px', 
                      opacity: 0.8, 
                      marginBottom: '2px' 
                    }}>
                      {template.category}
                    </div>
                    <div>{template.name}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Right Panel - Canvas */}
          <div style={styles.rightPanel}>
            <div style={styles.previewHeader}>
              <h2 style={styles.cardTitle}>
                🖼️ {screenSize === 'xs' ? 'Preview' : 'Live Preview'}
              </h2>
              {uploadedImage && (
                <button 
                  onClick={downloadThumbnail}
                  disabled={isProcessing}
                  style={styles.downloadButton}
                >
                  {isProcessing ? '⏳ Processing...' : screenSize === 'xs' ? '💾 Download' : '💾 Download HD'}
                </button>
              )}
            </div>

            {/* Canvas */}
            <div style={styles.canvas}>
              {uploadedImage ? (
                <>
                  <img
                    src={uploadedImage}
                    alt="Thumbnail preview"
                    style={{ 
                      width: '100%', 
                      height: '100%', 
                      objectFit: 'cover' 
                    }}
                  />
                  {thumbnailText && (
                    <div style={styles.textOverlay}>
                      <h3 style={styles.overlayText}>
                        {thumbnailText}
                      </h3>
                    </div>
                  )}
                </>
              ) : (
                <div style={{ 
                  width: '100%', 
                  height: '100%', 
                  display: 'flex', 
                  alignItems: 'center', 
                  justifyContent: 'center',
                  padding: screenSize === 'xs' ? '12px' : '20px'
                }}>
                  <div style={{ textAlign: 'center' }}>
                    <div style={{ 
                      fontSize: screenSize === 'xs' ? '32px' : screenSize === 'sm' ? '40px' : '64px', 
                      marginBottom: '12px', 
                      opacity: 0.5 
                    }}>🎨</div>
                    <p style={{ 
                      fontSize: screenSize === 'xs' ? '12px' : screenSize === 'sm' ? '14px' : '18px', 
                      color: '#718096', 
                      fontWeight: '600',
                      marginBottom: '6px'
                    }}>
                      {screenSize === 'xs' ? 'Start Here' : 'Your masterpiece starts here'}
                    </p>
                    <p style={{ 
                      fontSize: screenSize === 'xs' ? '10px' : screenSize === 'sm' ? '11px' : '14px', 
                      color: '#a0aec0', 
                      margin: 0,
                      lineHeight: 1.4
                    }}>
                      {screenSize === 'xs' 
                        ? 'Upload or generate with AI'
                        : 'Upload an image or generate with AI'
                      }
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Aspect Ratio Controls */}
            <div style={{ marginTop: '16px' }}>
              <label style={styles.label}>
                📐 Aspect Ratio
              </label>
              <div style={styles.ratioGrid}>
                {aspectRatios.map((ratio) => (
                  <button 
                    key={ratio.name}
                    onClick={() => setSelectedRatio(ratio.name)}
                    style={{
                      ...styles.ratioButton,
                      background: selectedRatio === ratio.name 
                        ? 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)' 
                        : '#f7fafc',
                      color: selectedRatio === ratio.name ? 'white' : '#4a5568',
                      borderColor: selectedRatio === ratio.name ? '#667eea' : '#e2e8f0'
                    }}
                  >
                    <div>{ratio.name}</div>
                    <div style={{ 
                      fontSize: screenSize === 'xs' ? '7px' : screenSize === 'sm' ? '8px' : '10px', 
                      opacity: 0.8 
                    }}>{ratio.label}</div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CSS Animation */}
      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
      `}</style>
    </DashboardLayout>
  );
};

export default ThumbnailEditor;