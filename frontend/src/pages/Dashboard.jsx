import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import DashboardLayout from '../components/DashboardLayout';
import { useAuth } from '../context/AuthContext';
import "../styles/Dashboard.css";
import {
  Clapperboard,
  MessageCircle,
  Image,
  Zap,
  Battery,
  Crown,
  Check,
  Hourglass
} from "lucide-react";

const Dashboard = () => {
  const { user } = useAuth();
  const [showWelcomeBonus, setShowWelcomeBonus] = useState(false);

  // Check if user is new and show welcome message
  useEffect(() => {
    if (!user) return;

    const key = `welcome_seen_${user.id}`;
    const hasSeenWelcome = localStorage.getItem(key);

    if (
      user.isNewUser &&
      user.credits === 10 &&
      !hasSeenWelcome
    ) {
      setShowWelcomeBonus(true);
      localStorage.setItem(key, "true");

      setTimeout(() => {
        setShowWelcomeBonus(false);
      }, 2000);
    }
  }, [user]);



  // Get actual credits - never fallback to 10, only 0
  const actualCredits = user?.credits ?? 0;
  const totalCredits = user?.totalCredits ?? 10;
  const usedCredits = user?.usedCredits ?? 0;

  const tools = [
    {
      id: 'script-generator',
      name: 'Script Generator',
      description: 'Create viral scripts with AI-powered hooks and outlines',
      icon: <Clapperboard size={28} />,
      path: '/tools/script-generator',
      creditsUsed: 2
    },
    {
      id: 'caption-generator',
      name: 'Caption Generator',
      description: 'Generate SEO captions with trending hashtags',
      icon: <MessageCircle size={28} />,
      path: '/tools/caption-generator',
      creditsUsed: 1
    },
    {
      id: 'thumbnail-editor',
      name: 'Thumbnail Editor',
      description: 'Design CTR-optimized thumbnails with AI assistance',
      icon: <Image size={28} />,
      path: '/tools/thumbnail-editor',
      creditsUsed: 3
    }
  ];

  const recentActivity = [
    {
      type: 'script',
      title: 'How to Grow on Instagram 2024',
      createdAt: '2 hours ago',
      status: 'completed'
    },
    {
      type: 'caption',
      title: 'Motivation Monday Post',
      createdAt: '5 hours ago',
      status: 'completed'
    },
    {
      type: 'thumbnail',
      title: 'Tech Review Thumbnail',
      createdAt: '1 day ago',
      status: 'in-progress'
    }
  ];

  const quickStats = [
    { label: 'Projects Created', value: '24', trend: '+12%' },
    { label: 'This Month', value: '8', trend: '+25%' },
    { label: 'Success Rate', value: '94%', trend: '+2%' }
  ];


  return (
    <DashboardLayout>
      <div className="dashboard-container">

        {/* Welcome Bonus Notification for New Users */}
        {showWelcomeBonus && (
          <div style={{
            position: 'fixed',
            top: '20px',
            right: '20px',
            backgroundColor: '#4CAF50',
            color: 'white',
            padding: '15px 20px',
            borderRadius: '10px',
            boxShadow: '0 4px 15px rgba(0,0,0,0.2)',
            zIndex: 1000,
            animation: 'slideIn 0.5s ease-out'
          }}>
            🎉 Welcome! You got 10 free credits to get started!
          </div>
        )}

        {/* Welcome Section */}
        <div className="dash-header">
          <div className="welcome-content">
            <h1>Welcome back, {user?.name}!</h1>
            <p>Ready to create amazing content? Choose a tool to get started.</p>
            {user?.isNewUser && actualCredits === 10 && (
              <p style={{ color: '#4CAF50', fontWeight: 'bold' }}>

              </p>
            )}
            {actualCredits === 0 && (
              <p style={{ color: '#ff4444', fontWeight: 'bold' }}>
                😔 Credits finished! Upgrade your plan to continue creating.
              </p>
            )}
          </div>
          <div className="quick-stats-row">
            {quickStats.map((stat, index) => (
              <div key={index} className="quick-stat">
                <div className="stat-value">{stat.value}</div>
                <div className="stat-label">{stat.label}</div>
                <div className={`stat-trend ${stat.type}`}>
                  {stat.trend}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Main Stats Cards */}
        <div className="dash-stats">
          <div className="stat-card credits">
            <div className="stat-content">
              <div className="stat-head">
                <div>
                  <h3>Available Credits</h3>
                  <h2 style={{ color: actualCredits === 0 ? '#ff4444' : 'inherit' }}>
                    {actualCredits}
                  </h2>
                  {usedCredits > 0 && (
                    <small style={{ color: '#888', fontSize: '12px' }}>
                      Used: {usedCredits} | Total: {totalCredits}
                    </small>
                  )}
                  {actualCredits === 0 && (
                    <small style={{ color: '#ff4444', fontSize: '12px', display: 'block', marginTop: '5px' }}>
                      All credits used! Time to upgrade 🚀
                    </small>
                  )}
                </div>
                <div className="stat-icon credits-icon">
                  <Zap size={28} />
                </div>
              </div>
              <div className="stat-footer">
                <span className={`plan-badge ${actualCredits === 0 ? 'exhausted' : ''}`}>
                  {(user?.plan === "free" || !user?.plan) ? "Free Plan" : "Pro Plan"}
                  {actualCredits === 0 && " - Exhausted"}
                </span>
                <div className="credits-bar">
                  <div
                    className="credits-fill"
                    style={{
                      width: `${(actualCredits / totalCredits) * 100}%`,
                      backgroundColor: actualCredits === 0 ? '#ff4444' : '#4CAF50'
                    }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
          <div className="stat-card upgrade">
            <div className="stat-content">
              <div className="stat-head">
                <div>
                  <h3>{actualCredits === 0 ? "Credits Finished!" : "Upgrade Plan"}</h3>
                  <p>{actualCredits === 0 ? "Get more credits to continue creating" : "Get unlimited credits and advanced features"}</p>
                </div>
                <div className="stat-icon upgrade-icon">
                  {actualCredits === 0 ? <Battery size={28}/> : <Crown size={28}/>}
                </div>
              </div>
              <div className="stat-footer">
                <Link to="/pricing" className="upgrade-btn">
                  {actualCredits === 0 ? "Buy More Credits" : "View Plans"}
                  <span className="btn-arrow">→</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Creator Tools Section */}
        <div className="tools-section">
          <div className="section-header">
            <h2 className="section-title">Creator Tools</h2>
            <span className="tools-count">
              {tools.length} tools available
              {actualCredits === 0 && " (Credits required)"}
            </span>
          </div>

          <div className="tool-grid">
            {tools.map((tool, index) => {
              const canUse = actualCredits >= tool.creditsUsed;
              return (
                <Link
                  key={tool.id}
                  to={canUse ? tool.path : "#"}
                  className={`tool-card ${!canUse ? 'disabled' : ''}`}
                  style={{ '--delay': `${index * 0.1}s` }}
                  onClick={(e) => {
                    if (!canUse) {
                      e.preventDefault();
                      if (actualCredits === 0) {
                        alert(`No credits left! You need ${tool.creditsUsed} credits to use this tool. Please upgrade your plan.`);
                      } else {
                        alert(`You need ${tool.creditsUsed} credits to use this tool. You have ${actualCredits} credits left.`);
                      }
                    }
                  }}
                >
                  <div className="tool-header">
                    <div className="tool-icon" style={{ opacity: canUse ? 1 : 0.5 }}>
                      {tool.icon}
                    </div>
                    <div className={`credits-badge ${!canUse ? 'insufficient' : ''}`}>
                      {tool.creditsUsed} credits
                    </div>
                  </div>
                  <div className="tool-content">
                    <h3 style={{ opacity: canUse ? 1 : 0.7 }}>{tool.name}</h3>
                    <p style={{ opacity: canUse ? 1 : 0.7 }}>{tool.description}</p>
                  </div>
                  <div className="tool-footer">
                    <span className="use-tool-btn">
                      {actualCredits === 0
                        ? 'No Credits'
                        : !canUse
                          ? 'Not Enough Credits'
                          : 'Use Tool'
                      }
                    </span>
                    <div className="tool-arrow" style={{ opacity: canUse ? 1 : 0.5 }}>→</div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Recent Activity Section */}
        <div className="activity-section">
          <div className="section-header">
            <h2 className="section-title">Recent Activity</h2>
            {/* <Link to="/history" className="view-all-link">View All</Link> */}
          </div>

          <div className="activity-card">
            {actualCredits === 0 ? (
              <div style={{
                textAlign: 'center',
                padding: '40px 20px',
                color: '#888'
              }}>
                <div style={{ fontSize: '48px', marginBottom: '20px' }}>🔋</div>
                <h3 style={{ color: '#ff4444', marginBottom: '10px' }}>Credits Exhausted!</h3>
                <p>Upgrade your plan to continue creating amazing content and track your activity.</p>
                <Link to="/pricing" style={{
                  display: 'inline-block',
                  marginTop: '15px',
                  padding: '10px 20px',
                  backgroundColor: '#4CAF50',
                  color: 'white',
                  textDecoration: 'none',
                  borderRadius: '5px'
                }}>
                  Upgrade Now
                </Link>
              </div>
            ) : (
              recentActivity.map((item, index) => (
                <div key={index} className="activity-row" style={{ '--delay': `${index * 0.1}s` }}>
                  <div className="activity-icon">
                    {
  item.type === "script"
    ? <Clapperboard size={20}/>
    : item.type === "caption"
    ? <MessageCircle size={20}/>
    : <Image size={20}/>
}
                  </div>
                  <div className="activity-content">
                    <h4>{item.title}</h4>
                    <span className="activity-time">{item.createdAt}</span>
                  </div>
                  <div className={`activity-status ${item.status}`}>
                    {/* {item.status === 'completed' ? '✓' : '⏳'} */}
                    {item.status === 'completed' ? <Check size={18}/> : <Hourglass size={18}/>}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
};

export default Dashboard;