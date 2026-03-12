import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import "../../styles/ScriptGenerator.css";
import {
  Clapperboard,
  Zap,
  WandSparkles,
  RotateCcw,
  AlertTriangle,
  Copy,
  Check,
  Download,
  Sparkles,
  Target,
  FileText,
  Youtube,
  Instagram,
  Music,
  Video
} from "lucide-react";

const ScriptGenerator = () => {
  const { user, updateCredits } = useAuth();
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    topic: '',
    platform: '',
    style: '',
    duration: '',
    niche: ''
  });
  const [generatedScript, setGeneratedScript] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

const platformIcons = {
  youtube: <Youtube size={22} />,
  instagram: <Instagram size={22} />,
  tiktok: <Music size={22} />,
  shorts: <Video size={22} />
};

  const styleColors = {
    informative: '#4f46e5',
    storytelling: '#8b5cf6',
    entertaining: '#f59e0b',
    motivational: '#10b981'
  };

  const handleGenerate = async () => {
    if (user && user.credits < 2) {
      return;
    }

    setIsGenerating(true);

    try {
      const response = await axios.post('/api/tools/generate-script', formData);
      setGeneratedScript(response.data.script);
      if (user) {
        updateCredits(user.credits - 2);
      }
    } catch (error) {
      // Fallback to mock data for demo
      const mockScript = `🎬 VIRAL SCRIPT FOR: ${formData.topic.toUpperCase()}
Platform: ${formData.platform.toUpperCase()} | Duration: ${formData.duration}s | Style: ${formData.style}

📝 HOOK (0-5 seconds):
"Did you know that 90% of ${formData.topic} creators are doing this ONE thing wrong?"

🎯 INTRODUCTION (5-15 seconds):
Hi creators! Today we're diving deep into ${formData.topic}, and I'm going to share the exact strategies that helped me [relevant achievement]. Stick around because at the end, I'll reveal the #1 mistake that's keeping you from success.

📖 MAIN CONTENT (15-45 seconds):
Let me break this down into 3 simple steps:

Step 1: [First key point about ${formData.topic}]
Most people think [common misconception], but the truth is [actual insight]. This is why [explanation].

Step 2: [Second key point]
Here's what changed everything for me: [specific strategy or tip]. You can implement this today by [actionable advice].

Step 3: [Third key point]
The secret sauce is [final insight]. This works because [brief explanation].

 CALL TO ACTION (45-60 seconds):
If this helped you, smash that like button and follow for more ${formData.niche} tips! Drop a comment below with your biggest takeaway - I read every single one.

What's your experience with ${formData.topic}? Let me know in the comments!

#${formData.topic.replace(/\s+/g, '')} #ContentCreator #${formData.niche}

✨ Pro Tips:
• Use dynamic gestures during key points
• Maintain eye contact with camera
• Add text overlays for main points
• Include trending audio for ${formData.platform}`;

      setGeneratedScript(mockScript);
      if (user) {
        updateCredits(user.credits - 2);
      }
    }

    setIsGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedScript);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([generatedScript], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `script-${formData.topic.replace(/\s+/g, '-').toLowerCase()}.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const handleReset = () => {
    setFormData({
      topic: '',
      platform: 'youtube',
      style: 'informative',
      duration: '60',
      niche: 'general'
    });
    setGeneratedScript('');
  };

  const handleToggle = (field, value) => {
    setFormData(prev => ({
      ...prev,
      [field]: prev[field] === value ? '' : value
    }));
  };


  const canGenerate = formData.topic && !isGenerating && (!user || user.credits >= 2);

  return (
    <DashboardLayout>
      <div className="script-generator">
        {/* Header Section */}
        <div className="tool-header">
          <div className="tool-header-content">
            <div className="tool-icon-wrapper">
              <span className="tool-icon">
  <Clapperboard size={28}/>
</span>
            </div>
            <div className="tool-info">
              <h1 className="tool-title">Script Generator</h1>
              <p className="tool-description">
                Generate viral scripts with AI-powered hooks, outlines, and CTAs tailored to your content style.
              </p>
            </div>
          </div>

          {/* Credits Info */}
          <div className="credits-info">
            <div className="credits-badge">
              <span className="credits-icon">
  <Zap size={18}/>
</span>
              <span className="credits-text">{user?.credits || 0} Credits</span>
            </div>
            <div className="cost-info">
              <span className="cost-text">2 credits per script</span>
            </div>
          </div>
        </div>

        {/* Main Content Grid */}
        <div className="generator-grid">
          {/* Input Form */}
          <div className="form-panel">
            <div className="panel-header">
              <h2 className="panel-title">Script Configuration</h2>
              <p className="panel-subtitle">Customize your script parameters</p>
            </div>

            <div className="form-content">
              {/* Topic Input */}
              <div className="form-group">
                <label className="form-label">
                  <span className="label-text">Video Topic</span>
                  <span className="label-required">*</span>
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="form-input"
                    placeholder="e.g., How to grow Instagram followers fast"
                    
                  />

                </div>
              </div>

              {/* Platform Selection */}
              <div className="form-group">
                <label className="form-label">
                  <span className="label-text">Platform</span>
                </label>

                <div className="platform-grid">
                  {Object.entries(platformIcons).map(([platform, icon]) => (
                    <div
                      key={platform}
                      className={`platform-option ${formData.platform === platform ? 'active' : ''}`}
                      onClick={() => handleToggle("platform", platform)}
                    >
                      <span className="platform-icon">{icon}</span>
                      <span className="platform-name">
                        {platform === 'youtube' ? 'YouTube' :
                          platform === 'instagram' ? 'Instagram' :
                            platform === 'tiktok' ? 'TikTok' : 'YouTube Shorts'}
                      </span>
                    </div>
                  ))}
                </div>
              </div>


              {/* Style Selection */}
              <div className="form-group">
                <label className="form-label">
                  <span className="label-text">Content Style</span>
                </label>
                <div className="style-grid">
                  {['informative', 'storytelling', 'entertaining', 'motivational'].map((style) => (
                    <div
                      key={style}
                      className={`style-option ${formData.style === style ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, style })}
                      style={{ '--style-color': styleColors[style] }}
                    >
                      <div className="style-indicator"></div>
                      <span className="style-name">{style.charAt(0).toUpperCase() + style.slice(1)}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Duration and Niche */}
              <div className="form-row">
                <div className="form-group half-width">
                  <label className="form-label">
                    <span className="label-text">Duration</span>
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="form-select"
                  >
                    <option value="30">30 seconds</option>
                    <option value="60">60 seconds</option>
                    <option value="90">90 seconds</option>
                    <option value="120">2 minutes</option>
                  </select>
                </div>

                <div className="form-group half-width">
                  <label className="form-label">
                    <span className="label-text">Niche</span>
                  </label>
                  <select
                    value={formData.niche}
                    onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                    className="form-select"
                  >
                    <option value="general">General</option>
                    <option value="tech">Technology</option>
                    <option value="fitness">Fitness</option>
                    <option value="business">Business</option>
                    <option value="lifestyle">Lifestyle</option>
                    <option value="education">Education</option>
                    <option value="entertainment">Entertainment</option>
                  </select>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="form-actions">
                <button
                  onClick={handleGenerate}
                  disabled={!canGenerate}
                  className={`btn-generate ${!canGenerate ? 'disabled' : ''}`}
                >
                  {isGenerating ? (
                    <div className="loading-content">
                      <div className="spinner"></div>
                      <span>Generating...</span>
                    </div>
                  ) : (
                    <div className="button-content">
                      <span className="button-icon">
  <WandSparkles size={18}/>
</span>
                      <span>Generate Script</span>
                      <span className="button-cost">(2 credits)</span>
                    </div>
                  )}
                </button>

                {formData.topic && (
                  <button onClick={handleReset} className="btn-reset">
                    <RotateCcw size={16}/>
                    Reset Form
                  </button>
                )}
              </div>

              {/* Insufficient Credits Warning */}
              {user && user.credits < 2 && (
                <div className="warning-message">
                  <div className="warning-icon">
  <AlertTriangle size={20}/>
</div>
                  <div className="warning-content">
                    <p className="warning-title">Insufficient Credits</p>
                    <p className="warning-text">
                      You need at least 2 credits to generate a script.
                      <a href="/pricing" className="warning-link">Upgrade your plan</a> to get more credits.
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Output Panel */}
          <div className="output-panel">
            <div className="panel-header">
              <h2 className="panel-title">Generated Script</h2>
              {generatedScript && (
                <div className="output-actions">
                  <button
                    onClick={handleCopy}
                    className={`btn-action ${copySuccess ? 'success' : ''}`}
                  >
                    <span>
  {copySuccess ? <Check size={16}/> : <Copy size={16}/>}
</span>
                    {copySuccess ? 'Copied!' : 'Copy'}
                  </button>
                  <button onClick={handleDownload} className="btn-action">
                    <Download size={16}/>
                    Download
                  </button>
                </div>
              )}
            </div>

            <div className="output-content">
              {generatedScript ? (
                <div className="script-output">
                  <div className="script-content">
                    <pre className="script-text">{generatedScript}</pre>
                  </div>
                </div>
              ) : (
                <div className="output-placeholder">
                  <div className="placeholder-icon">
  <Sparkles size={32}/>
</div>
                  <h3 className="placeholder-title">Ready to Create Magic?</h3>
                  <p className="placeholder-text">
                    Your AI-generated script will appear here once you fill in the details and hit generate.
                  </p>
                  <div className="placeholder-features">
                    <div className="feature-item">
                      <span className="feature-icon"><Target size={18}/></span>
                      <span>Viral hooks & CTAs</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon"><FileText size={18}/></span>
                      <span>Platform-optimized</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon"><Zap size={18}/></span>
                      <span>Instant generation</span>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default ScriptGenerator;