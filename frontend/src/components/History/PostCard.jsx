import { PLATFORMS, STATUS_CONFIG } from '../../utils/platformConfig';
import { postsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useNavigate } from 'react-router-dom';
import { format } from 'date-fns';
import { FiTrash2, FiEdit2, FiSend, FiClock } from 'react-icons/fi';
import './History.css';

const PostCard = ({ post, onDelete, onRefresh }) => {
  const { success, error } = useToast();
  const navigate = useNavigate();
  const statusConfig = STATUS_CONFIG[post.status] || STATUS_CONFIG.draft;

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this post?')) return;
    try {
      await postsAPI.delete(post._id);
      success('Post deleted');
      onDelete?.(post._id);
    } catch (err) {
      error('Failed to delete post');
    }
  };

  const handlePublish = async () => {
    try {
      await postsAPI.publish(post._id);
      success('Post published! 🎉');
      onRefresh?.();
    } catch (err) {
      error(err.response?.data?.message || 'Publishing failed');
    }
  };

  const contentPreview = post.content
    ? post.content.length > 150
      ? post.content.slice(0, 150) + '...'
      : post.content
    : 'No content';

  return (
    <div className="post-card glass-card animate-fadeIn">
      <div className="post-card-header">
        <span className={`badge badge-${post.status}`}>
          {statusConfig.icon} {statusConfig.label}
        </span>
        <span className="post-card-date">
          {format(new Date(post.createdAt), 'MMM d, yyyy · h:mm a')}
        </span>
      </div>

      <div className="post-card-content">{contentPreview}</div>

      <div className="post-card-platforms">
        {post.platforms.map((pId) => {
          const p = PLATFORMS[pId];
          return p ? (
            <span key={pId} className={`platform-badge ${pId}`}>
              {p.icon} {p.name}
            </span>
          ) : null;
        })}
      </div>

      {post.media && post.media.length > 0 && (
        <div className="post-card-media">
          📎 {post.media.length} media file(s)
        </div>
      )}

      {post.scheduledAt && (
        <div className="post-card-schedule">
          <FiClock /> Scheduled: {format(new Date(post.scheduledAt), 'MMM d, yyyy · h:mm a')}
        </div>
      )}

      {/* Publish History */}
      {post.publishHistory && post.publishHistory.length > 0 && (
        <div className="post-card-history">
          {post.publishHistory.map((record, i) => (
            <div key={i} className={`publish-record publish-${record.status}`}>
              <span>{PLATFORMS[record.platform]?.icon} {record.platform}</span>
              <span className={`badge badge-${record.status}`}>
                {record.status}
              </span>
              {record.publishedAt && (
                <span className="publish-time">
                  {format(new Date(record.publishedAt), 'h:mm a')}
                </span>
              )}
            </div>
          ))}
        </div>
      )}

      <div className="post-card-actions">
        {(post.status === 'draft' || post.status === 'failed') && (
          <>
            <button className="btn btn-ghost btn-sm" onClick={() => navigate(`/compose?edit=${post._id}`)}>
              <FiEdit2 /> Edit
            </button>
            <button className="btn btn-success btn-sm" onClick={handlePublish}>
              <FiSend /> Publish
            </button>
          </>
        )}
        <button className="btn btn-danger btn-sm" onClick={handleDelete}>
          <FiTrash2 /> Delete
        </button>
      </div>
    </div>
  );
};

export default PostCard;
