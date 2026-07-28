import { useState } from 'react';
import { PLATFORMS } from '../../utils/platformConfig';
import { mediaAPI } from '../../services/api';
import './Preview.css';

const PreviewPanel = ({ content, platforms, media, user }) => {
  const [activeTab, setActiveTab] = useState(platforms[0] || 'instagram');

  if (platforms.length === 0) {
    return (
      <div className="preview-panel glass-card">
        <div className="preview-header">
          <h3>Live Preview</h3>
        </div>
        <div className="preview-empty">
          <p>Select platforms to see preview</p>
        </div>
      </div>
    );
  }

  // Ensure active tab is valid
  if (!platforms.includes(activeTab)) {
    setActiveTab(platforms[0]);
  }

  const platform = PLATFORMS[activeTab];
  const displayContent = content || 'Your post content will appear here...';
  const username = user?.username || 'username';
  const timestamp = 'Just now';
  const firstImage = media.find(m => m.type === 'image');
  const imageUrl = firstImage ? mediaAPI.getUrl(firstImage.url) : null;

  return (
    <div className="preview-panel glass-card">
      <div className="preview-header">
        <h3>Live Preview</h3>
      </div>

      {/* Platform Tabs */}
      <div className="preview-tabs">
        {platforms.map((pId) => {
          const p = PLATFORMS[pId];
          return (
            <button
              key={pId}
              className={`preview-tab ${activeTab === pId ? 'preview-tab-active' : ''}`}
              onClick={() => setActiveTab(pId)}
              style={{ '--tab-color': p.color }}
            >
              {p.icon} {p.name}
            </button>
          );
        })}
      </div>

      {/* Preview Content */}
      <div className="preview-content">
        {activeTab === 'instagram' && (
          <div className="preview-instagram">
            <div className="preview-ig-header">
              <div className="preview-ig-avatar">{username[0]?.toUpperCase()}</div>
              <div className="preview-ig-user">
                <span className="preview-ig-username">{username}</span>
                <span className="preview-ig-location">📍 Location</span>
              </div>
              <span className="preview-ig-more">•••</span>
            </div>
            {imageUrl && (
              <div className="preview-ig-image">
                <img src={imageUrl} alt="Preview" />
              </div>
            )}
            <div className="preview-ig-actions">
              <div className="preview-ig-actions-left">
                <span>❤️</span><span>💬</span><span>📤</span>
              </div>
              <span>🔖</span>
            </div>
            <div className="preview-ig-likes">42 likes</div>
            <div className="preview-ig-caption">
              <span className="preview-ig-username">{username}</span>{' '}
              <span>{displayContent}</span>
            </div>
            <div className="preview-ig-time">{timestamp}</div>
          </div>
        )}

        {activeTab === 'facebook' && (
          <div className="preview-facebook">
            <div className="preview-fb-header">
              <div className="preview-fb-avatar">{username[0]?.toUpperCase()}</div>
              <div className="preview-fb-user">
                <span className="preview-fb-username">{username}</span>
                <span className="preview-fb-time">{timestamp} · 🌐</span>
              </div>
              <span className="preview-fb-more">•••</span>
            </div>
            <div className="preview-fb-content">{displayContent}</div>
            {imageUrl && (
              <div className="preview-fb-image">
                <img src={imageUrl} alt="Preview" />
              </div>
            )}
            <div className="preview-fb-stats">
              <span>👍❤️ 24</span>
              <span>5 comments · 2 shares</span>
            </div>
            <div className="preview-fb-actions">
              <button>👍 Like</button>
              <button>💬 Comment</button>
              <button>↗️ Share</button>
            </div>
          </div>
        )}

        {activeTab === 'twitter' && (
          <div className="preview-twitter">
            <div className="preview-tw-header">
              <div className="preview-tw-avatar">{username[0]?.toUpperCase()}</div>
              <div className="preview-tw-user">
                <span className="preview-tw-name">{username}</span>
                <span className="preview-tw-handle">@{username.toLowerCase()}</span>
                <span className="preview-tw-time">· 2h</span>
              </div>
              <span className="preview-tw-more">•••</span>
            </div>
            <div className="preview-tw-content">{displayContent}</div>
            {imageUrl && (
              <div className="preview-tw-image">
                <img src={imageUrl} alt="Preview" />
              </div>
            )}
            <div className="preview-tw-actions">
              <span>💬 12</span>
              <span>🔄 4</span>
              <span>❤️ 48</span>
              <span>📊 1.2k</span>
              <span>📤</span>
            </div>
          </div>
        )}

        {activeTab === 'linkedin' && (
          <div className="preview-linkedin">
            <div className="preview-li-header">
              <div className="preview-li-avatar">{username[0]?.toUpperCase()}</div>
              <div className="preview-li-user">
                <span className="preview-li-username">{username}</span>
                <span className="preview-li-title">Social Media Manager</span>
                <span className="preview-li-time">{timestamp} · 🌐</span>
              </div>
              <span className="preview-li-more">•••</span>
            </div>
            <div className="preview-li-content">{displayContent}</div>
            {imageUrl && (
              <div className="preview-li-image">
                <img src={imageUrl} alt="Preview" />
              </div>
            )}
            <div className="preview-li-stats">
              <span>👍 💡 18</span>
              <span>3 comments</span>
            </div>
            <div className="preview-li-actions">
              <button>👍 Like</button>
              <button>💬 Comment</button>
              <button>🔄 Repost</button>
              <button>📤 Send</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default PreviewPanel;
