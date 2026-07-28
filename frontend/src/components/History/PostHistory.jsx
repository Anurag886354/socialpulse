import { useState, useEffect } from 'react';
import PostCard from './PostCard';
import { postsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { FiFilter, FiSearch, FiRefreshCw } from 'react-icons/fi';
import './History.css';

const PostHistory = ({ statusFilter = null, title = 'Post History', subtitle = 'View and manage all your posts' }) => {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState(statusFilter || '');
  const [search, setSearch] = useState('');
  const { error } = useToast();

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const params = {};
      if (filter) params.status = filter;
      const res = await postsAPI.getAll(params);
      setPosts(res.data.posts);
    } catch (err) {
      error('Failed to load posts');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchPosts();
  }, [filter]);

  const handleDelete = (id) => {
    setPosts(posts.filter(p => p._id !== id));
  };

  const filteredPosts = posts.filter(p =>
    !search || p.content?.toLowerCase().includes(search.toLowerCase())
  );

  const statusOptions = [
    { value: '', label: 'All' },
    { value: 'draft', label: '📝 Drafts' },
    { value: 'scheduled', label: '⏰ Scheduled' },
    { value: 'published', label: '✅ Published' },
    { value: 'failed', label: '❌ Failed' },
  ];

  return (
    <div>
      <div className="page-header">
        <h1>{title}</h1>
        <p>{subtitle}</p>
      </div>

      {/* Filters */}
      <div className="history-filters glass-card">
        <div className="history-search">
          <FiSearch className="history-search-icon" />
          <input
            type="text"
            className="input"
            placeholder="Search posts..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {!statusFilter && (
          <div className="history-status-filters">
            <FiFilter className="history-filter-icon" />
            {statusOptions.map((opt) => (
              <button
                key={opt.value}
                className={`history-filter-btn ${filter === opt.value ? 'history-filter-active' : ''}`}
                onClick={() => setFilter(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        )}

        <button className="btn btn-ghost btn-sm" onClick={fetchPosts}>
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {/* Post List */}
      {loading ? (
        <div className="history-loading">
          <div className="spinner spinner-lg" />
          <p>Loading posts...</p>
        </div>
      ) : filteredPosts.length === 0 ? (
        <div className="history-empty glass-card">
          <p>No posts found</p>
          <span>Create your first post to get started!</span>
        </div>
      ) : (
        <div className="history-grid">
          {filteredPosts.map((post) => (
            <PostCard
              key={post._id}
              post={post}
              onDelete={handleDelete}
              onRefresh={fetchPosts}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostHistory;
