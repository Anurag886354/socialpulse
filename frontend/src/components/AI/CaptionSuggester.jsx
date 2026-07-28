import { useState } from 'react';
import { aiAPI } from '../../services/api';
import { useToast } from '../../context/ToastContext';
import { PLATFORMS } from '../../utils/platformConfig';
import { FiZap, FiChevronDown, FiChevronUp, FiCopy, FiArrowRight } from 'react-icons/fi';
import './AI.css';

const CaptionSuggester = ({ platforms, currentContent, onInsert }) => {
  const [expanded, setExpanded] = useState(false);
  const [topic, setTopic] = useState('');
  const [mood, setMood] = useState('professional');
  const [captions, setCaptions] = useState([]);
  const [loading, setLoading] = useState(false);
  const { error, success } = useToast();

  const moods = [
    { id: 'professional', label: '💼 Professional' },
    { id: 'casual', label: '😎 Casual' },
    { id: 'funny', label: '😄 Funny' },
    { id: 'inspirational', label: '✨ Inspirational' },
    { id: 'promotional', label: '📢 Promotional' },
  ];

  const handleGenerate = async () => {
    if (!topic && !currentContent) {
      error('Enter a topic or write some content first');
      return;
    }

    if (platforms.length === 0) {
      error('Select at least one platform');
      return;
    }

    setLoading(true);
    try {
      const res = await aiAPI.suggest({
        topic,
        mood,
        platforms,
        currentContent,
      });
      setCaptions(res.data.captions);
    } catch (err) {
      error('Failed to generate captions');
    } finally {
      setLoading(false);
    }
  };

  const handleInsert = (caption) => {
    onInsert(caption);
    success('Caption inserted!');
  };

  return (
    <div className="ai-suggester glass-card">
      <button
        className="ai-suggester-toggle"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="ai-suggester-toggle-left">
          <div className="ai-sparkle">
            <FiZap />
          </div>
          <span>AI Caption Suggester</span>
        </div>
        {expanded ? <FiChevronUp /> : <FiChevronDown />}
      </button>

      {expanded && (
        <div className="ai-suggester-body animate-fadeIn">
          <div className="ai-input-row">
            <div className="input-group" style={{ flex: 1 }}>
              <label htmlFor="ai-topic">Topic / Keywords</label>
              <input
                id="ai-topic"
                type="text"
                className="input"
                placeholder="e.g., product launch, fitness tips, team update..."
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
              />
            </div>
          </div>

          <div className="ai-mood-selector">
            <label>Mood / Tone</label>
            <div className="ai-mood-grid">
              {moods.map((m) => (
                <button
                  key={m.id}
                  className={`ai-mood-btn ${mood === m.id ? 'ai-mood-btn-active' : ''}`}
                  onClick={() => setMood(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          <button
            className="btn btn-primary ai-generate-btn"
            onClick={handleGenerate}
            disabled={loading}
          >
            {loading ? (
              <>
                <div className="spinner" />
                Generating...
              </>
            ) : (
              <>
                <FiZap /> Generate Captions
              </>
            )}
          </button>

          {/* Results */}
          {captions.length > 0 && (
            <div className="ai-results">
              {captions.map((item, index) => {
                const platform = PLATFORMS[item.platform];
                return (
                  <div key={index} className="ai-result-card">
                    <div className="ai-result-header">
                      <span className="ai-result-platform">
                        {platform?.icon} {platform?.name || item.platform}
                      </span>
                      <span className="ai-result-tone">{item.tone}</span>
                    </div>
                    <p className="ai-result-text">{item.caption}</p>
                    <div className="ai-result-actions">
                      <button
                        className="btn btn-ghost btn-sm"
                        onClick={() => navigator.clipboard.writeText(item.caption)}
                      >
                        <FiCopy /> Copy
                      </button>
                      <button
                        className="btn btn-primary btn-sm"
                        onClick={() => handleInsert(item.caption)}
                      >
                        <FiArrowRight /> Use This
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CaptionSuggester;
