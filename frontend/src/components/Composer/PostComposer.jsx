import { useState } from 'react';
import PlatformSelector from './PlatformSelector';
import CharacterCounter from './CharacterCounter';
import MediaUploader from './MediaUploader';
import ValidationPanel from './ValidationPanel';
import CaptionSuggester from '../AI/CaptionSuggester';
import ScheduleModal from '../Scheduler/ScheduleModal';
import PreviewPanel from '../Preview/PreviewPanel';
import { postsAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { FiSend, FiSave, FiClock, FiEye, FiEyeOff } from 'react-icons/fi';
import './Composer.css';

const PostComposer = ({ editPost = null }) => {
  const [content, setContent] = useState(editPost?.content || '');
  const [platforms, setPlatforms] = useState(editPost?.platforms || []);
  const [media, setMedia] = useState([]); // pending files
  const [uploadedMedia, setUploadedMedia] = useState(editPost?.media || []); // uploaded
  const [showSchedule, setShowSchedule] = useState(false);
  const [showPreview, setShowPreview] = useState(true);
  const [publishing, setPublishing] = useState(false);
  const [saving, setSaving] = useState(false);

  const { success, error } = useToast();
  const { user } = useAuth();
  const navigate = useNavigate();

  const canPublish = content.trim().length > 0 && platforms.length > 0 && media.length === 0;

  const savePost = async (status = 'draft') => {
    setSaving(true);
    try {
      const postData = {
        content,
        platforms,
        media: uploadedMedia,
        status,
      };

      let post;
      if (editPost?._id) {
        const res = await postsAPI.update(editPost._id, postData);
        post = res.data;
      } else {
        const res = await postsAPI.create(postData);
        post = res.data;
      }

      success(status === 'draft' ? 'Draft saved!' : 'Post saved!');
      return post;
    } catch (err) {
      error(err.response?.data?.message || 'Failed to save post');
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handlePublish = async () => {
    setPublishing(true);
    try {
      // Save first
      const post = await savePost('draft');
      if (!post) return;

      // Then publish
      const res = await postsAPI.publish(post._id);
      success('Post published successfully! 🎉');
      navigate('/history');
    } catch (err) {
      error(err.response?.data?.message || 'Publishing failed');
    } finally {
      setPublishing(false);
    }
  };

  const handleSchedule = async (scheduledAt) => {
    try {
      const post = await savePost('draft');
      if (!post) return;

      await postsAPI.schedule(post._id, { scheduledAt });
      success('Post scheduled successfully! ⏰');
      setShowSchedule(false);
      navigate('/scheduled');
    } catch (err) {
      error(err.response?.data?.message || 'Scheduling failed');
    }
  };

  const handleSaveDraft = () => savePost('draft');

  const handleCaptionInsert = (caption) => {
    setContent(caption);
  };

  return (
    <div className="composer-layout">
      <div className="composer-main">
        {/* Platform Selector */}
        <PlatformSelector selected={platforms} onChange={setPlatforms} />

        {/* Content Area */}
        <div className="composer-content-area glass-card">
          <textarea
            className="composer-textarea"
            placeholder="What's on your mind? Start typing your post..."
            value={content}
            onChange={(e) => setContent(e.target.value)}
            rows={6}
          />
          <CharacterCounter content={content} selectedPlatforms={platforms} />
        </div>

        {/* AI Caption Suggester */}
        <CaptionSuggester
          platforms={platforms}
          currentContent={content}
          onInsert={handleCaptionInsert}
        />

        {/* Media Upload */}
        <MediaUploader
          media={media}
          onMediaChange={setMedia}
          uploadedMedia={uploadedMedia}
          onUploadedChange={setUploadedMedia}
        />

        {/* Action Bar */}
        <div className="composer-actions">
          <div className="composer-actions-left">
            <button className="btn btn-secondary" onClick={handleSaveDraft} disabled={saving}>
              <FiSave /> {saving ? 'Saving...' : 'Save Draft'}
            </button>
            <button className="btn btn-secondary" onClick={() => setShowSchedule(true)}>
              <FiClock /> Schedule
            </button>
          </div>
          <div className="composer-actions-right">
            <button
              className="btn btn-ghost"
              onClick={() => setShowPreview(!showPreview)}
            >
              {showPreview ? <FiEyeOff /> : <FiEye />}
              {showPreview ? 'Hide Preview' : 'Show Preview'}
            </button>
            <button
              className="btn btn-success btn-lg"
              onClick={handlePublish}
              disabled={!canPublish || publishing}
            >
              {publishing ? <div className="spinner" /> : <><FiSend /> Publish Now</>}
            </button>
          </div>
        </div>
      </div>

      {/* Right Panel: Preview + Validation */}
      {showPreview && (
        <div className="composer-sidebar animate-slideInRight">
          <PreviewPanel
            content={content}
            platforms={platforms}
            media={uploadedMedia}
            user={user}
          />
          <ValidationPanel
            content={content}
            selectedPlatforms={platforms}
            media={media}
          />
        </div>
      )}

      {/* Schedule Modal */}
      {showSchedule && (
        <ScheduleModal
          onSchedule={handleSchedule}
          onClose={() => setShowSchedule(false)}
        />
      )}
    </div>
  );
};

export default PostComposer;
