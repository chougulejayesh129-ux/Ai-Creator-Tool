import React, { useState, useEffect } from 'react';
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
  const { user, updateUser } = useAuth();
  const [pageData, setPageData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [formData, setFormData] = useState({
    topic: '',
    platform: 'youtube',
    style: 'informative',
    duration: '60',
    niche: 'general'
  });

  const [generatedScript, setGeneratedScript] = useState('');
  const [copySuccess, setCopySuccess] = useState(false);

  useEffect(() => {
    fetch("http://localhost:5000/api/script-generator-page")
      .then((res) => res.json())
      .then((data) => setPageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);

  const platformIcons = {
    youtube: <Youtube size={22} />,
    instagram: <Instagram size={22} />,
    tiktok: <Music size={22} />,
    shorts: <Video size={22} />,
    Youtube: <Youtube size={22} />,
    Instagram: <Instagram size={22} />,
    Music: <Music size={22} />,
    Video: <Video size={22} />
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
      const token = localStorage.getItem("token");

      const response = await axios.post(
        "http://localhost:5000/api/tools/generate-script",
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json"
          }
        }
      );

      setGeneratedScript(response.data.script);

      if (response.data.user && typeof updateUser === "function") {
        updateUser(response.data.user);
      }
    } catch (error) {
      console.log("Script generation error:", error);
      console.log("Error status:", error.response?.status);
      console.log("Error data:", error.response?.data);
      alert(error.response?.data?.message || "Failed to generate script");
    } finally {
      setIsGenerating(false);
    }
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

  if (!pageData) {
    return <div>Loading...</div>;
  }

  return (
    <DashboardLayout>
      <div className="script-generator">
        <div className="tool-header">
          <div className="tool-header-content">
            <div className="tool-icon-wrapper">
              <span className="tool-icon">
                <Clapperboard size={28} />
              </span>
            </div>
            <div className="tool-info">
              <h1 className="tool-title">{pageData.pageTitle}</h1>
              <p className="tool-description">
                {pageData.pageDescription}
              </p>
            </div>
          </div>

          <div className="credits-info">
            <div className="credits-badge">
              <span className="credits-icon">
                <Zap size={18} />
              </span>
              <span className="credits-text">{user?.credits || 0} {pageData.creditsText}</span>
            </div>
            <div className="cost-info">
              <span className="cost-text">{pageData.costText}</span>
            </div>
          </div>
        </div>

        <div className="generator-grid">
          <div className="form-panel">
            <div className="panel-header">
              <h2 className="panel-title">{pageData.configTitle}</h2>
              <p className="panel-subtitle">{pageData.configSubtitle}</p>
            </div>

            <div className="form-content">
              <div className="form-group">
                <label className="form-label">
                  <span className="label-text">{pageData.topicLabel}</span>
                  <span className="label-required">*</span>
                </label>
                <div className="input-wrapper">
                  <input
                    type="text"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="form-input"
                    placeholder={pageData.topicPlaceholder}
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-text">{pageData.platformLabel}</span>
                </label>

                <div className="platform-grid">
                  {(pageData.platforms || []).map((platform) => (
                    <div
                      key={platform.value}
                      className={`platform-option ${formData.platform === platform.value ? 'active' : ''}`}
                      onClick={() => handleToggle("platform", platform.value)}
                    >
                      <span className="platform-icon">
                        {platformIcons[platform.icon] || platformIcons[platform.value]}
                      </span>
                      <span className="platform-name">{platform.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  <span className="label-text">{pageData.styleLabel}</span>
                </label>
                <div className="style-grid">
                  {(pageData.styles || []).map((style) => (
                    <div
                      key={style.value}
                      className={`style-option ${formData.style === style.value ? 'active' : ''}`}
                      onClick={() => setFormData({ ...formData, style: style.value })}
                      style={{ '--style-color': styleColors[style.value] }}
                    >
                      <div className="style-indicator"></div>
                      <span className="style-name">{style.label}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="form-row">
                <div className="form-group half-width">
                  <label className="form-label">
                    <span className="label-text">{pageData.durationLabel}</span>
                  </label>
                  <select
                    value={formData.duration}
                    onChange={(e) => setFormData({ ...formData, duration: e.target.value })}
                    className="form-select"
                  >
                    {(pageData.durations || []).map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="form-group half-width">
                  <label className="form-label">
                    <span className="label-text">{pageData.nicheLabel}</span>
                  </label>
                  <select
                    value={formData.niche}
                    onChange={(e) => setFormData({ ...formData, niche: e.target.value })}
                    className="form-select"
                  >
                    {(pageData.niches || []).map((item) => (
                      <option key={item.value} value={item.value}>
                        {item.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="form-actions">
                <button
                  onClick={handleGenerate}
                  disabled={!canGenerate}
                  className={`btn-generate ${!canGenerate ? 'disabled' : ''}`}
                >
                  {isGenerating ? (
                    <div className="loading-content">
                      <div className="spinner"></div>
                      <span>{pageData.generatingButtonText}</span>
                    </div>
                  ) : (
                    <div className="button-content">
                      <span className="button-icon">
                        <WandSparkles size={18} />
                      </span>
                      <span>{pageData.generateButtonText}</span>
                      <span className="button-cost">{pageData.generateButtonCostText}</span>
                    </div>
                  )}
                </button>

                {formData.topic && (
                  <button onClick={handleReset} className="btn-reset">
                    <RotateCcw size={16} />
                    {pageData.resetButtonText}
                  </button>
                )}
              </div>

              {user && user.credits < 2 && (
                <div className="warning-message">
                  <div className="warning-icon">
                    <AlertTriangle size={20} />
                  </div>
                  <div className="warning-content">
                    <p className="warning-title">{pageData.warningTitle}</p>
                    <p className="warning-text">
                      {pageData.warningText}
                      <a href={pageData.warningLinkHref} className="warning-link">
                        {pageData.warningLinkText}
                      </a>
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="output-panel">
            <div className="panel-header">
              <h2 className="panel-title">{pageData.outputTitle}</h2>
              {generatedScript && (
                <div className="output-actions">
                  <button
                    onClick={handleCopy}
                    className={`btn-action ${copySuccess ? 'success' : ''}`}
                  >
                    <span>
                      {copySuccess ? <Check size={16} /> : <Copy size={16} />}
                    </span>
                    {copySuccess ? pageData.copiedButtonText : pageData.copyButtonText}
                  </button>
                  <button onClick={handleDownload} className="btn-action">
                    <Download size={16} />
                    {pageData.downloadButtonText}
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
                    <Sparkles size={32} />
                  </div>
                  <h3 className="placeholder-title">{pageData.placeholderTitle}</h3>
                  <p className="placeholder-text">
                    {pageData.placeholderText}
                  </p>
                  <div className="placeholder-features">
                    <div className="feature-item">
                      <span className="feature-icon"><Target size={18} /></span>
                      <span>{pageData.placeholderFeatures?.[0]}</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon"><FileText size={18} /></span>
                      <span>{pageData.placeholderFeatures?.[1]}</span>
                    </div>
                    <div className="feature-item">
                      <span className="feature-icon"><Zap size={18} /></span>
                      <span>{pageData.placeholderFeatures?.[2]}</span>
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