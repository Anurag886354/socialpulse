import { useState, useEffect } from 'react';
import { postsAPI } from '../services/api';
import { useToast } from '../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { PLATFORMS } from '../utils/platformConfig';
import {
  FiEdit3, FiTrendingUp, FiClock, FiCheckCircle,
  FiFileText, FiXCircle, FiArrowRight
} from 'react-icons/fi';
import { format } from 'date-fns';
import './DashboardPage.css';

const DashboardPage = () => {
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const { error } = useToast();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await postsAPI.getStats();
        setStats(res.data);
      } catch (err) {
        error('Failed to load dashboard data');
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  if (loading) {
    return (
      <div className="page-container">
        <div className="dashboard-loading">
          <div className="spinner spinner-lg" />
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  const statCards = [
    { label: 'Total Posts', value: stats?.total || 0, icon: FiTrendingUp, color: 'var(--neon-cyan)' },
    { label: 'Published', value: stats?.published || 0, icon: FiCheckCircle, color: 'var(--neon-green)' },
    { label: 'Scheduled', value: stats?.scheduled || 0, icon: FiClock, color: 'var(--neon-amber)' },
    { label: 'Drafts', value: stats?.drafts || 0, icon: FiFileText, color: 'var(--neon-purple)' },
    { label: 'Failed', value: stats?.failed || 0, icon: FiXCircle, color: 'var(--neon-red)' },
  ];

  const platformData = stats?.platforms || {};
  const maxPlatformCount = Math.max(...Object.values(platformData), 1);

  return (
    <div className="page-container">
      <div className="page-header">
        <h1>Dashboard</h1>
        <p>Overview of your social media activity</p>
      </div>

      {/* Quick Actions */}
      <button className="dashboard-cta btn btn-primary btn-lg" onClick={() => navigate('/compose')}>
        <FiEdit3 /> Create New Post
      </button>

      {/* Stat Cards */}
      <div className="stat-grid">
        {statCards.map((stat, i) => (
          <div
            key={stat.label}
            className="stat-card glass-card"
            style={{ '--stat-color': stat.color, animationDelay: `${i * 0.08}s` }}
          >
            <div className="stat-icon">
              <stat.icon />
            </div>
            <div className="stat-info">
              <span className="stat-value">{stat.value}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Platform Distribution */}
      <div className="dashboard-section glass-card">
        <h2>Platform Distribution</h2>
        <div className="platform-bars">
          {Object.entries(PLATFORMS).map(([id, platform]) => {
            const count = platformData[id] || 0;
            const percentage = (count / maxPlatformCount) * 100;
            return (
              <div key={id} className="platform-bar-row">
                <span className="platform-bar-label">
                  {platform.icon} {platform.name}
                </span>
                <div className="platform-bar-track">
                  <div
                    className="platform-bar-fill"
                    style={{
                      width: `${percentage}%`,
                      background: platform.gradient,
                    }}
                  />
                </div>
                <span className="platform-bar-count">{count}</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Recent Posts */}
      <div className="dashboard-section glass-card">
        <div className="dashboard-section-header">
          <h2>Recent Activity</h2>
          <button className="btn btn-ghost btn-sm" onClick={() => navigate('/history')}>
            View All <FiArrowRight />
          </button>
        </div>

        {stats?.recentPosts && stats.recentPosts.length > 0 ? (
          <div className="recent-posts">
            {stats.recentPosts.map((post) => (
              <div key={post._id} className="recent-post-item">
                <div className="recent-post-info">
                  <span className={`badge badge-${post.status}`}>
                    {post.status}
                  </span>
                  <span className="recent-post-content">
                    {post.content?.slice(0, 60) || 'No content'}
                    {post.content?.length > 60 ? '...' : ''}
                  </span>
                </div>
                <span className="recent-post-date">
                  {format(new Date(post.updatedAt), 'MMM d, h:mm a')}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <p className="dashboard-empty">No posts yet. Start creating!</p>
        )}
      </div>
    </div>
  );
};

export default DashboardPage;
