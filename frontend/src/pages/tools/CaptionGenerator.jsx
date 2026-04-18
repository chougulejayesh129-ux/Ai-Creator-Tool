import React, { useState, useEffect } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import '../../styles/CaptionGenerator.css';

import {
  Instagram,
  Facebook,
  Linkedin,
  Twitter,
  Music,
  Target,
  Briefcase,
  Smile,
  Sparkles,
  Laugh,
  GraduationCap,
  MessageCircle,
  Hash,
  Save,
  Copy,
  Bookmark,
  BookmarkCheck,
  NotebookPen,
  FileText,
  Rocket,
  Clapperboard,
  Star,
  Lightbulb,
  Megaphone,
  Youtube,
  Video
} from "lucide-react";

const CaptionGenerator = () => {
  const { user, updateUser } = useAuth();
  const [pageData, setPageData] = useState(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeTab, setActiveTab] = useState('captions');

  const [formData, setFormData] = useState({
    content: '',
    platform: 'instagram',
    tone: 'engaging',
    hashtags: 'auto',
    cta: 'true',
    contentType: 'general',
    captionLength: 'medium'
  });

  const [generatedCaptions, setGeneratedCaptions] = useState([]);
  const [generatedHashtags, setGeneratedHashtags] = useState([]);
  const [savedCaptions, setSavedCaptions] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/caption-generator-page")
      .then((res) => res.json())
      .then((data) => setPageData(data))
      .catch((err) => console.log("Fetch error:", err));
  }, []);
  

  const platformIcons = {
    instagram: <Instagram size={20} color="#E4405F" />,
    facebook: <Facebook size={20} color="#1877F2" />,
    linkedin: <Linkedin size={20} color="#0A66C2" />,
    twitter: <Twitter size={20} color="#1DA1F2" />,
    tiktok: <Music size={20} color="#FF0050" />,
    youtube: <Youtube size={20} color="#FF0000" />,
    shorts: <Video size={20} color="#FF0000" />,

    Instagram: <Instagram size={20} color="#E4405F" />,
    Facebook: <Facebook size={20} color="#1877F2" />,
    Linkedin: <Linkedin size={20} color="#0A66C2" />,
    Twitter: <Twitter size={20} color="#1DA1F2" />,
    Music: <Music size={20} color="#FF0050" />,
    Youtube: <Youtube size={20} color="#FF0000" />,
    Video: <Video size={20} color="#FF0000" />
  };

  const toneIcons = {
    engaging: <Target size={18} />,
    professional: <Briefcase size={18} />,
    casual: <Smile size={18} />,
    inspirational: <Sparkles size={18} />,
    funny: <Laugh size={18} />,
    educational: <GraduationCap size={18} />,
    Target: <Target size={18} />,
    Briefcase: <Briefcase size={18} />,
    Smile: <Smile size={18} />,
    Sparkles: <Sparkles size={18} />,
    Laugh: <Laugh size={18} />,
    GraduationCap: <GraduationCap size={18} />
  };

  const contentTypeIcons = {
    general: <FileText size={18} />,
    product: <Rocket size={18} />,
    "behind-scenes": <Clapperboard size={18} />,
    testimonial: <Star size={18} />,
    tips: <Lightbulb size={18} />,
    announcement: <Megaphone size={18} />,
    FileText: <FileText size={18} />,
    Rocket: <Rocket size={18} />,
    Clapperboard: <Clapperboard size={18} />,
    Star: <Star size={18} />,
    Lightbulb: <Lightbulb size={18} />,
    Megaphone: <Megaphone size={18} />
  };

  const tabIcons = {
    captions: <MessageCircle size={20} />,
    hashtags: <Hash size={20} />,
    saved: <Save size={20} />,
    MessageCircle: <MessageCircle size={20} />,
    Hash: <Hash size={20} />,
    Save: <Save size={20} />
  };

  const pickTags = (idx) => {
    const choices = [
      ['trending', 'high-engagement'],
      ['creative', 'viral-potential'],
      ['authentic', 'relatable']
    ];
    return choices[idx % choices.length];
  };

  const handleGenerate = async () => {
  if (user && user.credits < 1) return;

  if (!formData.content.trim()) {
    alert("Please enter content first");
    return;
  }

  setIsGenerating(true);

  try {
    const token = localStorage.getItem("token");

    const response = await axios.post(
      "http://localhost:5000/api/tools/generate-caption",
      formData,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json"
        }
      }
    );

    const apiCaptions = Array.isArray(response.data.captions)
      ? response.data.captions
      : [];

    const normalizedCaptions = apiCaptions.map((c, index) => {
      const text = typeof c === "string" ? c : c.text || "";
      return {
        text,
        engagement: Math.floor(Math.random() * 20) + 80,
        length: text.length,
        tags: pickTags(index)
      };
    });

    setGeneratedCaptions(normalizedCaptions);
    setGeneratedHashtags(Array.isArray(response.data.hashtags) ? response.data.hashtags : []);
    setActiveTab("captions");

    if (response.data.user && typeof updateUser === "function") {
      updateUser(response.data.user);
    }

  } catch (error) {
    console.log("Caption generation error:", error);
    alert(error.response?.data?.message || "Failed to generate captions");
  } finally {
    setIsGenerating(false);
  }
};
  const handleCopy = (text) => {
    navigator.clipboard.writeText(text);
    alert("Copied!");
  };

  const copyHashtags = () => {
    navigator.clipboard.writeText(generatedHashtags.join(' '));
    alert("Hashtags copied!");
  };

  const toggleSaveCaption = (caption) => {
    const exists = savedCaptions.find((c) => c.text === caption.text);

    if (exists) {
      setSavedCaptions((prev) => prev.filter((c) => c.text !== caption.text));
    } else {
      const saved = {
        id: Date.now(),
        text: caption.text,
        platform: formData.platform,
        tone: formData.tone,
        savedAt: new Date().toLocaleDateString()
      };
      setSavedCaptions((prev) => [saved, ...prev]);
    }
  };

  const isSaved = (caption) => {
    return savedCaptions.some((c) => c.text === caption.text);
  };

  const selectedPlatform = pageData?.platforms?.find(
    (p) => p.id === formData.platform
  );

  const canGenerate =
    formData.content &&
    !isGenerating &&
    (!user || user.credits >= 1);

  if (!pageData) {
    return <div>Loading...</div>;
  }

  return (
    <DashboardLayout>
      <div className="caption-generator">
        <div className="cg-header">
          <div className="cg-header-content">
            <div className="cg-icon-container">
              <div className="cg-icon">
                <MessageCircle size={40} />
              </div>
            </div>
            <div className="cg-header-text">
              <h1 className="cg-title">{pageData.pageTitle}</h1>
              <p className="cg-subtitle">{pageData.pageSubtitle}</p>
            </div>
          </div>

          <div className="cg-analytics">
            <div className="cg-stat-card">
              <div className="cg-stat-number">{user ? user.credits : 0}</div>
              <div className="cg-stat-label">{pageData.creditsLabel}</div>
            </div>
            <div className="cg-stat-card">
              <div className="cg-stat-number">{generatedCaptions.length}</div>
              <div className="cg-stat-label">{pageData.generatedLabel}</div>
            </div>
            <div className="cg-stat-card">
              <div className="cg-stat-number">{savedCaptions.length}</div>
              <div className="cg-stat-label">{pageData.savedLabel}</div>
            </div>
            <div className="cg-stat-card">
              <div className="cg-stat-number">{pageData.successRateValue}</div>
              <div className="cg-stat-label">{pageData.successRateLabel}</div>
            </div>
          </div>
        </div>

        <div className="cg-main-grid">
          <div className="cg-controls">
            <div className="cg-card">
              <h3 className="cg-card-title">
                <Rocket size={20} /> {pageData.platformSectionTitle}
              </h3>

              <div className="cg-platform-grid">
                {(pageData.platforms || []).map((platform) => (
                  <button
                    key={platform.id}
                    onClick={() => setFormData({ ...formData, platform: platform.id })}
                    className={`cg-platform-btn ${formData.platform === platform.id ? 'active' : ''}`}
                    style={{
                      '--platform-color': platform.color,
                      '--platform-color-light': platform.color + '20'
                    }}
                  >
                    <div className="cg-platform-icon">
                      {platformIcons[platform.icon] || platformIcons[platform.id]}
                    </div>
                    <div className="cg-platform-name">{platform.name}</div>
                    <div className="cg-platform-limit">
                      {platform.maxLength > 1000
                        ? `${Math.floor(platform.maxLength / 1000)}k`
                        : platform.maxLength} chars
                    </div>
                  </button>
                ))}
              </div>

              {selectedPlatform && (
                <div
                  className="cg-platform-info"
                  style={{ borderColor: selectedPlatform.color + '40' }}
                >
                  <div className="cg-platform-info-text">
                    {pageData.selectedPlatformText}{' '}
                    <span style={{ color: selectedPlatform.color }}>
                      {selectedPlatform.name}
                    </span>
                  </div>
                </div>
              )}
            </div>

            <div className="cg-card">
              <h3 className="cg-card-title">
                <NotebookPen size={20} /> {pageData.contentSectionTitle}
              </h3>

              <div className="cg-form-group">
                <label className="cg-label">{pageData.contentLabel}</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="cg-textarea"
                  placeholder={pageData.contentPlaceholder}
                  rows={4}
                />
                <div className="cg-char-count">{formData.content.length} characters</div>
              </div>

              <div className="cg-form-group">
                <label className="cg-label">{pageData.contentTypeLabel}</label>
                <div className="cg-content-type-grid">
                  {(pageData.contentTypes || []).map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setFormData({ ...formData, contentType: type.value })}
                      className={`cg-content-type-btn ${formData.contentType === type.value ? 'active' : ''}`}
                    >
                      <div className="cg-content-type-icon">
                        {contentTypeIcons[type.icon] || contentTypeIcons[type.value]}
                      </div>
                      <div className="cg-content-type-label">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="cg-card">
              <h3 className="cg-card-title">{pageData.toneSectionTitle}</h3>

              <div className="cg-tone-grid">
                {(pageData.tones || []).map((tone) => (
                  <button
                    key={tone.value}
                    onClick={() => setFormData({ ...formData, tone: tone.value })}
                    className={`cg-tone-btn ${formData.tone === tone.value ? 'active' : ''}`}
                  >
                    <div className="cg-tone-icon">
                      {toneIcons[tone.icon] || toneIcons[tone.value]}
                    </div>
                    <div className="cg-tone-content">
                      <div className="cg-tone-label">{tone.label}</div>
                      <div className="cg-tone-desc">{tone.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="cg-form-group">
                <label className="cg-label">{pageData.captionLengthLabel}</label>
                <div className="cg-length-options">
                  {(pageData.lengthOptions || []).map((length) => (
                    <button
                      key={length.value}
                      onClick={() => setFormData({ ...formData, captionLength: length.value })}
                      className={`cg-length-btn ${formData.captionLength === length.value ? 'active' : ''}`}
                    >
                      <div className="cg-length-label">{length.label}</div>
                      <div className="cg-length-desc">{length.desc}</div>
                    </button>
                  ))}
                </div>
              </div>

              <div className="cg-form-group">
                <label className="cg-label">{pageData.ctaLabel}</label>
                <div className="cg-cta-options">
                  <label className={`cg-cta-option ${formData.cta === 'true' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="cta"
                      value="true"
                      checked={formData.cta === 'true'}
                      onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    />
                    <span className="cg-cta-text">{pageData.includeCtaText}</span>
                  </label>

                  <label className={`cg-cta-option ${formData.cta === 'false' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="cta"
                      value="false"
                      checked={formData.cta === 'false'}
                      onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    />
                    <span className="cg-cta-text">{pageData.excludeCtaText}</span>
                  </label>
                </div>
              </div>
            </div>

            <button
              onClick={handleGenerate}
              disabled={!canGenerate}
              className={`cg-generate-btn ${!canGenerate ? 'disabled' : ''}`}
            >
              {isGenerating ? (
                <>
                  <div className="cg-spinner"></div>
                  {pageData.generatingButtonText}
                </>
              ) : (
                <>
                  {pageData.generateButtonText} ({pageData.generateButtonCostText})
                </>
              )}
            </button>

            {user && user.credits < 1 && (
              <div className="cg-credit-warning">
                <p className="cg-warning-text">⚠️ {pageData.warningTitle}</p>
                <a href={pageData.warningLinkHref} className="cg-upgrade-link">
                  {pageData.warningLinkText}
                </a>
              </div>
            )}
          </div>

          <div className="cg-results">
            <div className="cg-tabs">
              {(pageData.tabs || []).map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cg-tab ${activeTab === tab.id ? 'active' : ''}`}
                >
                  <span className="cg-tab-icon">
                    {tabIcons[tab.icon] || tabIcons[tab.id]}
                  </span>
                  <span className="cg-tab-label">{tab.label}</span>
                </button>
              ))}
            </div>

            <div className="cg-tab-content">
              {activeTab === 'captions' && (
                <div className="cg-captions-tab">
                  {generatedCaptions.length > 0 ? (
                    <div className="cg-captions-list">
                      {generatedCaptions.map((caption, index) => (
                        <div key={index} className="cg-caption-card">
                          <div className="cg-caption-header">
                            <div className="cg-caption-meta">
                              <h4 className="cg-caption-title">Caption {index + 1}</h4>
                              <div className="cg-caption-stats">
                                <span className="cg-stat">📊 {caption.engagement}% potential</span>
                                <span className="cg-stat">📝 {caption.length} chars</span>
                                <span
                                  className="cg-platform-badge"
                                  style={{ background: selectedPlatform?.color }}
                                >
                                  {selectedPlatform?.name}
                                </span>
                              </div>
                            </div>

                            <div className="cg-caption-actions">
                              <button
                                onClick={() => toggleSaveCaption(caption)}
                                className={`cg-action-btn save ${isSaved(caption) ? "saved" : ""}`}
                              >
                                {isSaved(caption) ? <BookmarkCheck size={20} /> : <Bookmark size={20} />}
                              </button>

                              <button
                                onClick={() => handleCopy(caption.text)}
                                className="cg-action-btn copy"
                              >
                                <Copy size={20} />
                              </button>
                            </div>
                          </div>

                          <div className="cg-caption-content">
                            <p className="cg-caption-text">{caption.text}</p>
                          </div>

                          <div className="cg-caption-tags">
                            {(Array.isArray(caption.tags) ? caption.tags : [caption.tags]).map((tag, i) => (
                              <span key={i} className="cg-tag">{tag}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="cg-empty-state">
                      <div className="cg-empty-icon">
                        <MessageCircle size={20} />
                      </div>
                      <h3 className="cg-empty-title">{pageData.emptyCaptionsTitle}</h3>
                      <p className="cg-empty-text">{pageData.emptyCaptionsText}</p>
                      <p className="cg-empty-subtext">{pageData.emptyCaptionsSubtext}</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'hashtags' && (
                <div className="cg-hashtags-tab">
                  {generatedHashtags.length > 0 ? (
                    <div>
                      <div className="cg-hashtags-header">
                        <h3 className="cg-hashtags-title">
                          {pageData.hashtagsTitle} ({generatedHashtags.length})
                        </h3>
                        <button onClick={copyHashtags} className="cg-copy-all-btn">
                          📋 {pageData.copyAllButtonText}
                        </button>
                      </div>

                      <div className="cg-hashtags-container">
                        <div className="cg-hashtags-list">
                          {generatedHashtags.map((tag, index) => (
                            <span
                              key={index}
                              onClick={() => handleCopy(tag)}
                              className="cg-hashtag"
                              style={{ '--platform-color': selectedPlatform?.color }}
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>

                      <div className="cg-hashtags-tips">
                        <h4 className="cg-tips-title">💡 {pageData.hashtagTipsTitle}</h4>
                        <ul className="cg-tips-list">
                          {(pageData.hashtagTips || []).map((tip, index) => (
                            <li key={index}>{tip}</li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="cg-empty-state">
                      <h3 className="cg-empty-title">{pageData.emptyHashtagsTitle}</h3>
                      <p className="cg-empty-text">{pageData.emptyHashtagsText}</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'saved' && (
                <div className="cg-saved-tab">
                  {savedCaptions.length > 0 ? (
                    <div>
                      <h3 className="cg-saved-title">
                        {pageData.savedTitle} ({savedCaptions.length})
                      </h3>
                      <div className="cg-saved-list">
                        {savedCaptions.map((caption) => (
                          <div key={caption.id} className="cg-saved-item">
                            <div className="cg-saved-header">
                              <div className="cg-saved-meta">
                                {caption.platform} • {caption.tone} • {caption.savedAt}
                              </div>
                              <button
                                onClick={() => handleCopy(caption.text)}
                                className="cg-saved-copy"
                              >
                                {pageData.copyButtonText}
                              </button>
                            </div>
                            <p className="cg-saved-text">
                              {caption.text.length > 200
                                ? caption.text.substring(0, 200) + '...'
                                : caption.text}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ) : (
                    <div className="cg-empty-state">
                      <h3 className="cg-empty-title">{pageData.emptySavedTitle}</h3>
                      <p className="cg-empty-text">{pageData.emptySavedText}</p>
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default CaptionGenerator;
