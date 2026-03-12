import React, { useState } from 'react';
import DashboardLayout from '../../components/DashboardLayout';
import { useAuth } from '../../context/AuthContext';
import axios from 'axios';
import '../../styles/CaptionGenerator.css';
import { Instagram, Facebook, Linkedin, Twitter, Music } from "lucide-react";
import {
  Target,
  Briefcase,
  Smile,
  Sparkles,
  Laugh,
  GraduationCap,
  MessageCircle,
  Hash, Save,
  Copy,Bookmark,BookmarkCheck,NotebookPen,
} from "lucide-react";
import {
  FileText,
  Rocket,
  Clapperboard,
  Star,
  Lightbulb,
  Megaphone
} from "lucide-react";

const CaptionGenerator = () => {
  const { user, updateCredits } = useAuth();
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

  const platforms = [
  { id: 'instagram', name: 'Instagram', icon: Instagram, color: '#E4405F', maxLength: 2200 },
  { id: 'facebook', name: 'Facebook', icon: Facebook, color: '#1877F2', maxLength: 63206 },
  { id: 'linkedin', name: 'LinkedIn', icon: Linkedin, color: '#0A66C2', maxLength: 3000 },
  { id: 'twitter', name: 'Twitter', icon: Twitter, color: '#1DA1F2', maxLength: 280 },
  { id: 'tiktok', name: 'TikTok', icon: Music, color: '#FF0050', maxLength: 300 }
];

const tones = [
  { value: 'engaging', label: 'Engaging', icon: Target, desc: 'Hook your audience' },
  { value: 'professional', label: 'Professional', icon: Briefcase, desc: 'Business-focused' },
  { value: 'casual', label: 'Casual', icon: Smile, desc: 'Friendly & relaxed' },
  { value: 'inspirational', label: 'Inspirational', icon: Sparkles, desc: 'Motivate & inspire' },
  { value: 'funny', label: 'Funny', icon: Laugh, desc: 'Humor & entertainment' },
  { value: 'educational', label: 'Educational', icon: GraduationCap, desc: 'Teach & inform' }
];
 const contentTypes = [
  { value: 'general', label: 'General Post', icon: FileText },
  { value: 'product', label: 'Product Launch', icon: Rocket },
  { value: 'behind-scenes', label: 'Behind Scenes', icon: Clapperboard },
  { value: 'testimonial', label: 'Testimonial', icon: Star },
  { value: 'tips', label: 'Tips & Tricks', icon: Lightbulb },
  { value: 'announcement', label: 'Announcement', icon: Megaphone }
];

  const handleGenerate = async () => {
    if (user && user.credits < 1) {
      showToast('Insufficient credits. Please upgrade your plan!', 'error');
      return;
    }

    if (!formData.content.trim()) {
      showToast('Please enter content to generate captions.', 'error');
      return;
    }

    setIsGenerating(true);

    try {
      const response = await axios.post('/api/tools/generate-caption', formData);

      // defensive handling: API might return array of strings or objects
      const apiCaptions = Array.isArray(response?.data?.captions) ? response.data.captions : [];
      const normalized = apiCaptions.map((c, idx) => {
        if (typeof c === 'string') {
          return {
            text: c,
            engagement: Math.floor(Math.random() * 20) + 80,
            length: c.length,
            tags: pickTags(idx)
          };
        } else if (c && typeof c === 'object') {
          const text = c.text || c.content || JSON.stringify(c);
          return {
            text,
            engagement: c.engagement ?? Math.floor(Math.random() * 20) + 80,
            length: text.length,
            tags: Array.isArray(c.tags) ? c.tags : pickTags(idx)
          };
        } else {
          const fallback = `Check this out: ${formData.content}`;
          return {
            text: fallback,
            engagement: Math.floor(Math.random() * 20) + 70,
            length: fallback.length,
            tags: pickTags(idx)
          };
        }
      });

      setGeneratedCaptions(normalized);

      // normalize hashtags if returned
      const apiHashtags = Array.isArray(response?.data?.hashtags) ? response.data.hashtags : generateMockHashtags();
      setGeneratedHashtags(apiHashtags);

      if (user) {
        updateCredits(user.credits - 1);
      }

      showToast('Captions generated successfully! ', 'success');
    } catch (error) {
      // fallback mock data on error
      const mockCaptions = generateMockCaptions();
      const mockHashtags = generateMockHashtags();

      setGeneratedCaptions(mockCaptions);
      setGeneratedHashtags(mockHashtags);

      if (user) {
        updateCredits(user.credits - 1);
      }

      showToast('Using mock captions (API failed).', 'warning');
    } finally {
      setIsGenerating(false);
    }
  };

  // helper to pick consistent tag arrays
  const pickTags = (idx) => {
    const choices = [
      ['trending', 'high-engagement'],
      ['creative', 'viral-potential'],
      ['authentic', 'relatable']
    ];
    return choices[idx % choices.length];
  };

  const generateMockCaptions = () => {
    const captionTemplates = {
      instagram: {
        engaging: [
          `✨ ${formData.content} is about to change your game completely!\n\nHere's what I learned after trying this for 30 days:\n\n🔥 The results were INSANE\n💡 It's simpler than you think\n🚀 You can start TODAY\n\nWho's ready to level up? Drop a 🙌 below!\n\n${formData.cta === 'true' ? 'Save this post and follow for more tips! 📌' : ''}`,
          `POV: You discover ${formData.content} and everything changes 🌟\n\nThat moment when it all clicks...\n\n✅ Confidence unlocked\n✅ Results incoming\n✅ Game officially changed\n\nDrop a 💯 if you felt this!`,
          `Real talk about ${formData.content}...\n\nI was skeptical at first. But after these results? 🔥\n\nIt's not just hype. It's REAL.\n\nThe best part? You can start today.\n\nWho's with me? Comment below! 👇`
        ],
        professional: [
          `Introducing ${formData.content} - a strategic approach that delivers measurable results.\n\nKey benefits:\n• Proven methodology\n• Data-driven outcomes\n• Scalable implementation\n\nSwipe for case studies →\n\n${formData.cta === 'true' ? 'Follow for industry insights.' : ''}`,
          `${formData.content} represents the evolution of our industry.\n\nThree critical success factors:\n\n1. Strategic planning\n2. Data-driven decisions\n3. Continuous optimization\n\nReady to transform your approach?`,
          `Why ${formData.content} matters:\n\n📊 85% performance improvement\n⚡ 3x faster results\n💡 Innovation-driven solutions\n\nExplore our methodology in the link below.`
        ]
      },
      linkedin: {
        professional: [
          `Reflecting on ${formData.content} and its impact on professional growth.\n\nKey insights:\n\n→ Strategy over effort\n→ Data drives decisions\n→ Consistency compounds\n\nWhat's been your biggest learning?\n\n${formData.cta === 'true' ? 'Share your thoughts below.' : ''}`,
          `${formData.content} fundamentally changed my approach.\n\nCore principles:\n• Value-first mindset\n• Continuous learning\n• Meaningful connections\n\nHow are you evolving professionally?`,
          `The intersection of ${formData.content} and business strategy.\n\nObservations from 50+ companies:\n\n✓ 73% efficiency increase\n✓ Enhanced collaboration\n✓ Higher satisfaction rates\n\nLet's connect and discuss!`
        ]
      },
      twitter: {
        engaging: [
          `${formData.content} just hit different 🔥\n\nResults speaking for themselves:\n• 10x engagement\n• Real impact\n• Game changed\n\nWho else seeing this? 👀`,
          `Update: ${formData.content} is the move ✨\n\nIf you're not on this yet, you're missing out.\n\nTrust the process 💯`,
          `${formData.content} discourse going wild 🌪️\n\nEveryone talking about it for good reason.\n\nNumbers don't lie 📊`
        ]
      }
    };

    const platformTemplates = captionTemplates[formData.platform] || captionTemplates.instagram;
    const toneTemplates = platformTemplates[formData.tone] || platformTemplates.engaging || platformTemplates.professional || ['Check this out: ' + formData.content];

    return toneTemplates.map((template, index) => ({
      text: template,
      engagement: Math.floor(Math.random() * 20) + 70,
      length: template.length,
      tags: pickTags(index)
    }));
  };

  const generateMockHashtags = () => {
    const baseHashtags = {
      instagram: ['#instagram', '#insta', '#photooftheday', '#instagood', '#follow', '#reels', '#explore', '#trending'],
      facebook: ['#facebook', '#social', '#community', '#share', '#connect', '#engage', '#viral', '#trending'],
      linkedin: ['#linkedin', '#professional', '#networking', '#career', '#business', '#leadership', '#growth', '#success'],
      twitter: ['#twitter', '#trending', '#viral', '#engagement', '#social', '#news', '#discussion', '#community'],
      tiktok: ['#tiktok', '#fyp', '#viral', '#trending', '#foryou', '#explore', '#discover', '#entertainment']
    };

    const trendingTags = ['#2024trends', '#viral', '#motivation', '#success', '#growth', '#inspiration'];
    const contentTags = ['#content', '#creator', '#creative', '#authentic', '#storytelling', '#brand'];

    const platformTags = baseHashtags[formData.platform] || baseHashtags.instagram;
    return [...platformTags.slice(0, 6), ...trendingTags.slice(0, 6), ...contentTags.slice(0, 6)];
  };

  const handleCopy = (text) => {
    if (!text) return;
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(() => {
        showToast('Copied to clipboard! 📋', 'success');
      }).catch(() => {
        fallbackCopy(text);
      });
    } else {
      fallbackCopy(text);
    }
  };

  const fallbackCopy = (text) => {
    const ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'absolute';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      showToast('Copied to clipboard! 📋', 'success');
    } catch {
      showToast('Copy failed. Please copy manually.', 'error');
    } finally {
      document.body.removeChild(ta);
    }
  };

  const copyHashtags = () => {
    if (!generatedHashtags || generatedHashtags.length === 0) {
      showToast('No hashtags to copy.', 'error');
      return;
    }
    handleCopy(generatedHashtags.join(' '));
  };

  const toggleSaveCaption = (caption) => {
    const exists = savedCaptions.find(c => c.text === caption.text);

    if (exists) {
      // Unsave
      setSavedCaptions(prev =>
        prev.filter(c => c.text !== caption.text)
      );
      showToast("Caption removed ❌", "info");
    } else {
      // Save
      const saved = {
        id: Date.now() + Math.floor(Math.random() * 10000),
        text: caption.text,
        platform: formData.platform,
        tone: formData.tone,
        savedAt: new Date().toLocaleDateString()
      };

      setSavedCaptions(prev => [saved, ...prev]);
      showToast("Caption saved 💾", "success");
    }
  };

  const isSaved = (caption) => {
    return savedCaptions.some(c => c.text === caption.text);
  };

  // simple toast (adds a DOM element with CSS classes in your CSS file)
  const showToast = (message, type = 'success') => {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.textContent = message;
    document.body.appendChild(toast);

    // show / hide
    setTimeout(() => toast.classList.add('show'), 50);
    setTimeout(() => {
      toast.classList.remove('show');
      setTimeout(() => document.body.contains(toast) && document.body.removeChild(toast), 300);
    }, 3000);
  };

  const selectedPlatform = platforms.find(p => p.id === formData.platform);

  return (
    <DashboardLayout>
      <div className="caption-generator">
        {/* Header Section */}
        <div className="cg-header">
          <div className="cg-header-content">
            <div className="cg-icon-container">
              <div className="cg-icon"><MessageCircle size={40}/></div>
            </div>
            <div className="cg-header-text">
              <h1 className="cg-title">AI Caption Generator</h1>
              <p className="cg-subtitle">
                Create viral-worthy captions with AI-powered insights for maximum engagement
              </p>
            </div>
          </div>

          {/* Analytics Cards */}
          <div className="cg-analytics">
            <div className="cg-stat-card">
              <div className="cg-stat-number">{user ? user.credits : 0}</div>
              <div className="cg-stat-label">Credits Left</div>
            </div>
            <div className="cg-stat-card">
              <div className="cg-stat-number">{generatedCaptions.length}</div>
              <div className="cg-stat-label">Generated</div>
            </div>
            <div className="cg-stat-card">
              <div className="cg-stat-number">{savedCaptions.length}</div>
              <div className="cg-stat-label">Saved</div>
            </div>
            <div className="cg-stat-card">
              <div className="cg-stat-number">95%</div>
              <div className="cg-stat-label">Success Rate</div>
            </div>
          </div>
        </div>

        <div className="cg-main-grid">
          {/* Left Panel - Controls */}
          <div className="cg-controls">
            {/* Platform Selection */}
            <div className="cg-card">
              <h3 className="cg-card-title"><Rocket size={20}/> Choose Platform</h3>
              <div className="cg-platform-grid">
                {platforms.map((platform) => (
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
  <platform.icon size={20} color={platform.color} />
</div>
                    <div className="cg-platform-name">{platform.name}</div>
                    <div className="cg-platform-limit">
                      {platform.maxLength > 1000 ? `${Math.floor(platform.maxLength / 1000)}k` : platform.maxLength} chars
                    </div>
                  </button>
                ))}
              </div>

              {selectedPlatform && (
                <div className="cg-platform-info" style={{ borderColor: selectedPlatform.color + '40' }}>
                  <div className="cg-platform-info-text">
                    Selected: <span style={{ color: selectedPlatform.color }}>{selectedPlatform.name}</span>
                  </div>
                </div>
              )}
            </div>

            {/* Content Input */}
            <div className="cg-card">
              <h3 className="cg-card-title"> <NotebookPen size={20}/> Content Details</h3>

              <div className="cg-form-group">
                <label className="cg-label">What's your content about? *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  className="cg-textarea"
                  placeholder="Describe your post, product, or message in detail..."
                  rows={4}
                />
                <div className="cg-char-count">{formData.content.length} characters</div>
              </div>

              <div className="cg-form-group">
                <label className="cg-label">Content Type</label>
                <div className="cg-content-type-grid">
                  {contentTypes.map((type) => (
                    <button
                      key={type.value}
                      onClick={() => setFormData({ ...formData, contentType: type.value })}
                      className={`cg-content-type-btn ${formData.contentType === type.value ? 'active' : ''}`}
                    >
                      <div className="cg-content-type-icon">
  <type.icon size={18} strokeWidth={2} />
</div>
                      <div className="cg-content-type-label">{type.label}</div>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Tone Selection */}
            <div className="cg-card">
              <h3 className="cg-card-title">🎭 Tone & Style</h3>

              <div className="cg-tone-grid">
                {tones.map((tone) => (
                  <button
                    key={tone.value}
                    onClick={() => setFormData({ ...formData, tone: tone.value })}
                    className={`cg-tone-btn ${formData.tone === tone.value ? 'active' : ''}`}
                  >
                    <div className="cg-tone-icon">
  <tone.icon size={18} strokeWidth={2} />
</div>
                    <div className="cg-tone-content">
                      <div className="cg-tone-label">{tone.label}</div>
                      <div className="cg-tone-desc">{tone.desc}</div>
                    </div>
                  </button>
                ))}
              </div>

              <div className="cg-form-group">
                <label className="cg-label">Caption Length</label>
                <div className="cg-length-options">
                  {[
                    { value: 'short', label: 'Short', desc: '50-100 words' },
                    { value: 'medium', label: 'Medium', desc: '100-200 words' },
                    { value: 'long', label: 'Long', desc: '200+ words' }
                  ].map((length) => (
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
                <label className="cg-label">Call-to-Action</label>
                <div className="cg-cta-options">
                  <label className={`cg-cta-option ${formData.cta === 'true' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="cta"
                      value="true"
                      checked={formData.cta === 'true'}
                      onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    />
                    <span className="cg-cta-icon"></span>
                    <span className="cg-cta-text">Include CTA</span>
                  </label>
                  <label className={`cg-cta-option ${formData.cta === 'false' ? 'active' : ''}`}>
                    <input
                      type="radio"
                      name="cta"
                      value="false"
                      checked={formData.cta === 'false'}
                      onChange={(e) => setFormData({ ...formData, cta: e.target.value })}
                    />
                    <span className="cg-cta-icon"></span>
                    <span className="cg-cta-text">No CTA</span>
                  </label>
                </div>
              </div>
            </div>

            {/* Generate Button */}
            <button
              onClick={handleGenerate}
              disabled={!formData.content || isGenerating || (user && user.credits < 1)}
              className="cg-generate-btn"
            >
              {isGenerating ? (
                <>
                  <div className="cg-spinner"></div>
                  Generating Magic...
                </>
              ) : (
                <>Generate Viral Captions (1 credit)</>
              )}
            </button>

            {user && user.credits < 1 && (
              <div className="cg-credit-warning">
                <p className="cg-warning-text">⚠️ Insufficient Credits</p>
                <a href="/pricing" className="cg-upgrade-link">Upgrade your plan to continue</a>
              </div>
            )}
          </div>

          {/* Right Panel - Results */}
          <div className="cg-results">
            {/* Tab Navigation */}
            <div className="cg-tabs">
              {[
                { id: 'captions', label: 'Generated Captions', icon: <MessageCircle size={20} /> },
  { id: 'hashtags', label: 'Hashtags', icon: <Hash size={20} /> },
  { id: 'saved', label: 'Saved', icon: <Save size={20} /> }
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`cg-tab ${activeTab === tab.id ? 'active' : ''}`}
                >
                  <span className="cg-tab-icon">{tab.icon}</span>
                  <span className="cg-tab-label">{tab.label}</span>
                </button>
              ))}
            </div>

            {/* Tab Content */}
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
                                {isSaved(caption) ? <BookmarkCheck size={20}/> : <Bookmark size={20}/> }
                              </button>

                              <button
                                onClick={() => handleCopy(caption.text)}
                                className="cg-action-btn copy"
                              >
                                <Copy size={20}/>
                              </button>
                            </div>
                          </div>

                          <div className="cg-caption-content">
                            <p className="cg-caption-text">{caption.text}</p>
                          </div>

                          <div className="cg-caption-tags">
                            {(Array.isArray(caption.tags) ? caption.tags : [caption.tags]).map((t, ti) => (
                              <span key={ti} className="cg-tag">{t}</span>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="cg-empty-state">
                      <div className="cg-empty-icon"><MessageCircle size={20}/></div>
                      <h3 className="cg-empty-title">Ready to Create Viral Content?</h3>
                      <p className="cg-empty-text">Your AI-generated captions will appear here</p>
                      <p className="cg-empty-subtext">Fill in your content details and click generate</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'hashtags' && (
                <div className="cg-hashtags-tab">
                  {generatedHashtags.length > 0 ? (
                    <div>
                      <div className="cg-hashtags-header">
                        <h3 className="cg-hashtags-title">Trending Hashtags ({generatedHashtags.length})</h3>
                        <button onClick={copyHashtags} className="cg-copy-all-btn">
                          📋 Copy All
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
                        <h4 className="cg-tips-title">💡 Pro Tips:</h4>
                        <ul className="cg-tips-list">
                          <li>Use 8-15 hashtags for optimal reach</li>
                          <li>Mix popular and niche hashtags</li>
                          <li>Avoid banned or overused tags</li>
                          <li>Check performance regularly</li>
                        </ul>
                      </div>
                    </div>
                  ) : (
                    <div className="cg-empty-state">
                      <div className="cg-empty-icon"></div>
                      <h3 className="cg-empty-title">Hashtag Collection Coming Up!</h3>
                      <p className="cg-empty-text">Generate captions first to get trending hashtags</p>
                    </div>
                  )}
                </div>
              )}

              {activeTab === 'saved' && (
                <div className="cg-saved-tab">
                  {savedCaptions.length > 0 ? (
                    <div>
                      <h3 className="cg-saved-title">Saved Captions ({savedCaptions.length})</h3>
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
                                Copy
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
                      <div className="cg-empty-icon"></div>
                      <h3 className="cg-empty-title">No Saved Captions Yet</h3>
                      <p className="cg-empty-text">Save your favorite generated captions here</p>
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
